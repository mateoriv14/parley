/* =========================================================
   Format des données (partagé par l'appli et la synchronisation)
   Une progression par langue ; la série de jours est commune.
   ========================================================= */
const LANG_CODES = ["en", "es"];
const langDefaults = () => ({
  profile: null,                                        // { level, score, feedback, testedAt, updatedAt }
  progress: { beginner: 0, intermediate: 0, advanced: 0 },
  today: null,                                          // { date, lessonId, done }
  words: {}                                             // vocabulaire appris
});
const defaults = () => ({
  version: 2,
  lang: "en",                                           // langue affichée sur cet appareil
  langs: Object.fromEntries(LANG_CODES.map(k => [k, langDefaults()])),
  settings: { accent: "en-US", accentEs: "es-ES", rate: 0.95, showFr: false },
  days: {},                                             // "2026-12-10": { minutes, sessions } (toutes langues)
  sessions: [],                                         // historique, chaque session a sa langue
  spokenSeconds: 0
});

// Convertit une ancienne progression (anglais seul) au format multilingue
function migrateState(raw) {
  raw = raw || {};
  const s = Object.assign(defaults(), raw);
  if (!raw.langs) {
    s.langs = Object.fromEntries(LANG_CODES.map(k => [k, langDefaults()]));
    s.langs.en = Object.assign(langDefaults(), {
      profile: raw.profile || null,
      progress: Object.assign(langDefaults().progress, raw.progress || {}),
      today: raw.today || null,
      words: raw.words || {}
    });
  }
  for (const k of LANG_CODES) s.langs[k] = Object.assign(langDefaults(), s.langs[k] || {});
  delete s.profile; delete s.progress; delete s.today; delete s.words;
  s.settings = Object.assign(defaults().settings, raw.settings || {});
  if (!LANG_CODES.includes(s.lang)) s.lang = "en";
  s.sessions = (s.sessions || []).map(x => (x.lang ? x : Object.assign({ lang: "en" }, x)));
  s.version = 2;
  return s;
}

/* =========================================================
   Parley — compte et synchronisation (Supabase)
   - Connexion sans mot de passe : un code à 6 chiffres par e-mail
   - La progression est enregistrée dans la table "progress"
   - Sans connexion Internet ou sans compte, l'appli marche en local
   ========================================================= */

const Sync = (() => {
  let client = null;
  let user = null;
  let status = "off";        // off | syncing | ok | offline | error
  let lastSync = null;
  let pushTimer = null;
  let dirty = false;         // des changements attendent d'être envoyés
  let lastPull = 0;
  let store = null;          // { get(), set(state) } fourni par app.js
  const listeners = [];

  const enabled = () => !!client;
  const signedIn = () => !!user;
  function setStatus(s) { status = s; listeners.forEach(fn => { try { fn(s); } catch (e) {} }); }

  /* ---------- Démarrage ---------- */
  function init(storeApi) {
    store = storeApi;
    const cfg = window.CONFIG || {};
    if (!window.supabase || !cfg.SUPABASE_URL || !cfg.SUPABASE_KEY) return; // synchronisation non configurée
    try {
      client = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: "parley:auth" }
      });
    } catch (e) {
      console.warn("[Parley] Supabase indisponible :", e);
      client = null;
    }
  }

  // Récupère la session enregistrée et télécharge la progression.
  // Renvoie true si des données venues d'un autre appareil ont changé l'état local.
  async function start() {
    if (!client) return false;
    try {
      const { data } = await client.auth.getSession();
      user = data.session ? data.session.user : null;
    } catch (e) { user = null; }
    // Après le lien de confirmation, l'adresse contient des jetons : on la nettoie
    if (/access_token|error_code/.test(location.hash)) history.replaceState(null, "", location.pathname + "#/home");
    if (!user) return false;
    return pull();
  }

  /* ---------- Connexion (e-mail + mot de passe) ---------- */
  async function signIn(email, password) {
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    user = data.user;
    await pull();
  }

  // Renvoie true si le compte est utilisable tout de suite,
  // false s'il faut d'abord cliquer sur le lien de confirmation reçu par e-mail
  async function signUp(email, password) {
    const { data, error } = await client.auth.signUp({
      email, password, options: { emailRedirectTo: location.origin + "/" }
    });
    if (error) throw error;
    if (data.session) { user = data.user; await pull(); return true; }
    return false;
  }

  async function signOut() {
    if (dirty) await push();
    try { await client.auth.signOut(); } catch (e) {}
    user = null;
    setStatus("off");
  }

  /* ---------- Échanges avec la base ---------- */
  async function pull() {
    if (!client || !user) return false;
    lastPull = Date.now();
    setStatus("syncing");
    try {
      const { data, error } = await client.from("progress").select("data").eq("user_id", user.id).maybeSingle();
      if (error) throw error;
      const local = store.get();
      let changed = false;
      if (data && data.data && Object.keys(data.data).length) {
        const merged = merge(local, data.data);
        changed = JSON.stringify(merged) !== JSON.stringify(local);
        store.set(merged);
      }
      await push();
      return changed;
    } catch (e) {
      console.warn("[Parley] Synchronisation impossible :", e.message || e);
      setStatus(navigator.onLine === false ? "offline" : "error");
      return false;
    }
  }

  async function push() {
    if (!client || !user) return;
    clearTimeout(pushTimer);
    setStatus("syncing");
    try {
      const { error } = await client.from("progress").upsert({
        user_id: user.id, data: store.get(), updated_at: new Date().toISOString()
      });
      if (error) throw error;
      dirty = false;
      lastSync = Date.now();
      setStatus("ok");
    } catch (e) {
      console.warn("[Parley] Envoi impossible :", e.message || e);
      setStatus(navigator.onLine === false ? "offline" : "error");
    }
  }

  // Appelée à chaque sauvegarde locale : on regroupe les envois
  function schedule() {
    if (!client || !user) return;
    dirty = true;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(push, 2000);
  }

  // Envoi immédiat quand on quitte l'appli, récupération quand on y revient
  document.addEventListener("visibilitychange", () => {
    if (!client || !user) return;
    if (document.visibilityState === "hidden" && dirty) push();
    if (document.visibilityState === "visible" && Date.now() - lastPull > 30000) {
      pull().then(changed => { if (changed && Sync.onRemoteChange) Sync.onRemoteChange(); });
    }
  });
  window.addEventListener("online", () => { if (user && (dirty || status !== "ok")) pull(); });

  /* ---------- Fusion de deux progressions ----------
     Rien ne s'écrase : on garde le meilleur des deux appareils. */
  function merge(a, b) {
    a = migrateState(a); b = migrateState(b);
    const out = Object.assign({}, a);
    out.lang = a.lang;            // langue affichée : propre à chaque appareil
    out.settings = a.settings;    // réglages : propres à chaque appareil
    out.langs = {};
    for (const k of new Set([...Object.keys(a.langs), ...Object.keys(b.langs)]))
      out.langs[k] = mergeLang(a.langs[k] || langDefaults(), b.langs[k] || langDefaults());

    // Jours de pratique (toutes langues) : le maximum pour chaque jour
    out.days = {};
    for (const k of new Set([...Object.keys(a.days || {}), ...Object.keys(b.days || {})])) {
      const x = (a.days || {})[k] || {}, y = (b.days || {})[k] || {};
      out.days[k] = { minutes: Math.max(x.minutes || 0, y.minutes || 0), sessions: Math.max(x.sessions || 0, y.sessions || 0) };
    }

    // Historique des sessions : réunion des deux, sans doublons
    const key = s => s.at ? "at" + s.at : [s.lang, s.date, s.lessonId, s.score, s.minutes].join("|");
    const seen = new Map();
    [...(a.sessions || []), ...(b.sessions || [])].forEach(s => { if (s && !seen.has(key(s))) seen.set(key(s), s); });
    out.sessions = [...seen.values()].sort((x, y) => (x.at || 0) - (y.at || 0) || String(x.date).localeCompare(String(y.date)));

    out.spokenSeconds = Math.max(a.spokenSeconds || 0, b.spokenSeconds || 0);
    return out;
  }

  // Fusion de la progression d'une langue
  function mergeLang(a, b) {
    const out = {};
    // Niveau : le plus récent (test passé ou niveau changé à la main)
    const stamp = p => (p && (p.updatedAt || p.testedAt)) || 0;
    out.profile = stamp(b.profile) > stamp(a.profile) ? b.profile : (a.profile || b.profile || null);

    // Avancement dans le parcours : le plus loin
    out.progress = {};
    for (const k of new Set([...Object.keys(a.progress || {}), ...Object.keys(b.progress || {})]))
      out.progress[k] = Math.max((a.progress || {})[k] || 0, (b.progress || {})[k] || 0);

    // Session du jour
    const ta = a.today, tb = b.today;
    if (!ta || !tb) out.today = ta || tb || null;
    else if (ta.date !== tb.date) out.today = ta.date > tb.date ? ta : tb;
    else out.today = tb.done && !ta.done ? tb : ta;

    // Vocabulaire : réunion ; pour un même mot, la révision la plus récente
    out.words = Object.assign({}, b.words || {});
    for (const [w, x] of Object.entries(a.words || {})) {
      const y = out.words[w];
      if (!y) { out.words[w] = x; continue; }
      const sx = x.seen || 0, sy = y.seen || 0;
      out.words[w] = sx !== sy ? (sx > sy ? x : y) : (String(x.due) >= String(y.due) ? x : y);
    }
    return out;
  }

  // Jeton de connexion à joindre aux appels du correcteur IA
  async function token() {
    if (!client || !user) return null;
    try { const { data } = await client.auth.getSession(); return data.session ? data.session.access_token : null; }
    catch (e) { return null; }
  }

  // Remplace la progression en ligne (après « Effacer ma progression »)
  async function overwrite() { if (client && user) await push(); }

  return {
    init, start, signIn, signUp, signOut, pull, push, schedule, overwrite, merge, token,
    onChange: fn => listeners.push(fn),
    onRemoteChange: null,
    get enabled() { return enabled(); },
    get signedIn() { return signedIn(); },
    get email() { return user ? user.email : null; },
    get status() { return status; },
    get lastSync() { return lastSync; }
  };
})();
