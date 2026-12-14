/* =========================================================
   Parley — application (écrans, progression, sessions)
   ========================================================= */

/* ---------- Outils ---------- */
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addDays = (n, d = new Date()) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const fmtTime = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

/* ---------- Icônes ---------- */
const svg = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I = {
  mic: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
  play: svg('<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>'),
  close: svg('<path d="M18 6 6 18M6 6l12 12"/>'),
  check: svg('<path d="m5 12 5 5 9-10"/>'),
  flame: svg('<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>'),
  home: svg('<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>'),
  book: svg('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>'),
  chat: svg('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>'),
  user: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  keyboard: svg('<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>'),
  bulb: svg('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>'),
  clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  translate: svg('<path d="M4 5h8M8 3v2M6 5c0 4 3 7 6 8M10 5c0 3-2 6-6 8"/><path d="m13 21 4-9 4 9M14.5 18h5"/>')
};

/* ---------- Données sauvegardées (dans le navigateur) ---------- */
const STORE_KEY = "parley:v1";
// Le format des données (defaults, migrateState) est défini dans sync.js
let S = (() => {
  try { return migrateState(JSON.parse(localStorage.getItem(STORE_KEY))); }
  catch (e) { return defaults(); }
})();
function saveLocal() { try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { /* stockage plein ou bloqué */ } }
// Enregistre sur l'appareil, puis envoie au compte (si connecté)
function save() { saveLocal(); Sync.schedule(); }

/* ---------- Petits composants ---------- */
const view = $("#view");
let disposers = [];
const onCleanup = fn => disposers.push(fn);
function cleanup() { disposers.forEach(fn => { try { fn(); } catch (e) {} }); disposers = []; Speech.stopSpeaking(); }

function render(html, { focus = false } = {}) {
  document.body.classList.toggle("focus", focus);
  view.innerHTML = html;
  window.scrollTo(0, 0);
  view.focus({ preventScroll: true });
}

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 4200);
}

const say = text => Speech.speak(text, { lang: voiceLang(), rate: S.settings.rate });
// Tout bouton avec data-say="texte" lit le texte à voix haute
document.addEventListener("click", e => {
  const b = e.target.closest("[data-say]");
  if (b) { e.preventDefault(); say(b.dataset.say); }
});

const playBtn = (text, label = "Écouter") =>
  `<button class="icon-btn" data-say="${esc(text)}" aria-label="${label}" title="${label}">${I.play}</button>`;

/* Zone de réponse : bouton micro + saisie au clavier en secours */
function answerHTML(label = "Appuyez et parlez") {
  return `
    <div class="answer">
      <button class="mic" type="button" aria-pressed="false" aria-label="Parler">${I.mic}</button>
      <p class="mic-label" aria-live="polite">${Speech.canListen ? label : "Micro indisponible dans ce navigateur : écrivez votre réponse."}</p>
      <p class="live" aria-live="polite"></p>
      <button class="link-btn type-toggle" type="button">${I.keyboard}<span>Écrire plutôt</span></button>
      <form class="type-form" ${Speech.canListen ? "hidden" : ""}>
        <input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Tapez votre réponse ${course().inLang}" aria-label="Votre réponse">
        <button class="btn primary sm" type="submit">Valider</button>
      </form>
    </div>`;
}

function bindAnswer(root, { onResult, maxSeconds = 45, label = "Appuyez et parlez" }) {
  const box = $(".answer", root);
  const mic = $(".mic", box), lab = $(".mic-label", box), live = $(".live", box);
  const form = $(".type-form", box), toggle = $(".type-toggle", box);
  let ctl = null;
  if (!Speech.canListen) { mic.disabled = true; toggle.hidden = true; }

  toggle.onclick = () => { form.hidden = !form.hidden; if (!form.hidden) $("input", form).focus(); };
  form.onsubmit = e => {
    e.preventDefault();
    const v = $("input", form).value.trim();
    if (!v) return;
    $("input", form).value = "";
    onResult({ transcript: v, alternatives: [v], typed: true });
  };

  mic.onclick = async () => {
    if (ctl) { ctl.stop(); return; }
    const t0 = Date.now();
    mic.classList.add("live"); mic.setAttribute("aria-pressed", "true");
    lab.textContent = "Je vous écoute… appuyez à nouveau quand vous avez fini";
    live.textContent = "";
    ctl = Speech.listen({ lang: voiceLang(), maxSeconds, onInterim: t => (live.textContent = t) });
    let res = null;
    try { res = await ctl.result; }
    catch (err) {
      const m = err.message;
      lab.textContent = m === "not-allowed" || m === "service-not-allowed"
        ? "Accès au micro refusé. Autorisez-le dans la barre d'adresse du navigateur."
        : m === "network" ? "La reconnaissance vocale demande une connexion Internet."
        : "Le micro n'a pas fonctionné. Réessayez ou écrivez votre réponse.";
    }
    ctl = null;
    mic.classList.remove("live"); mic.setAttribute("aria-pressed", "false");
    S.spokenSeconds += Math.round((Date.now() - t0) / 1000); save();
    if (!res) return;
    if (!res.transcript) { lab.textContent = "Je n'ai rien entendu. Rapprochez-vous du micro et réessayez."; live.textContent = ""; return; }
    lab.textContent = label;
    live.textContent = "";
    onResult(res);
  };
  onCleanup(() => ctl && ctl.abort());
  return { setLabel: t => (lab.textContent = t), disable: d => { mic.disabled = d || !Speech.canListen; $("button", form).disabled = d; } };
}

/* Surligne les mots ajoutés ou modifiés dans la phrase corrigée */
function diffHTML(original, corrected) {
  const a = Speech.normalize(original), bWords = corrected.split(/\s+/);
  const b = bWords.map(w => Speech.normalize(w).join(" "));
  const n = a.length, m = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--)
    dp[i][j] = b[i] && b[i] === a[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const keep = new Array(m).fill(false);
  let i = 0, j = 0;
  while (i < m && j < n) {
    if (b[i] && b[i] === a[j]) { keep[i] = true; i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
  }
  return bWords.map((w, k) => keep[k] ? esc(w) : `<mark>${esc(w)}</mark>`).join(" ");
}

/* ---------- Niveau, leçons, série ---------- */
const L = () => S.langs[S.lang];                 // progression de la langue choisie
const course = () => COURSES[S.lang];            // contenu de la langue choisie
const voiceLang = () => (S.lang === "es" ? S.settings.accentEs : S.settings.accent);
const level = () => L().profile?.level || "A2";
const band = () => LEVELS[level()].band;
const lessonsOf = b => course().lessons[b];
const findLesson = id => Object.values(course().lessons).flat().find(l => l.id === id);

function todaysLesson() {
  const t = dayKey();
  const inBand = L().today && lessonsOf(band()).some(l => l.id === L().today.lessonId);
  if (!L().today || L().today.date !== t || !findLesson(L().today.lessonId) || (!inBand && !L().today.done)) {
    const list = lessonsOf(band());
    L().today = { date: t, lessonId: list[L().progress[band()] % list.length].id, done: false };
    save();
  }
  return findLesson(L().today.lessonId);
}

function streak() {
  let n = 0, d = new Date();
  if (!S.days[dayKey(d)]?.sessions) d = addDays(-1, d);
  while (S.days[dayKey(d)]?.sessions) { n++; d = addDays(-1, d); }
  return n;
}

function addPractice(minutes, sessions = 0) {
  const k = dayKey();
  const day = S.days[k] || (S.days[k] = { minutes: 0, sessions: 0 });
  day.minutes = Math.round((day.minutes + minutes) * 10) / 10;
  day.sessions += sessions;
  save();
}

/* ---------- Choix de la langue ---------- */
function langButtons() {
  return Object.entries(COURSES).map(([code, c]) =>
    `<button type="button" class="lang-btn" data-lang="${code}" aria-pressed="${code === S.lang}"><span class="flag" aria-hidden="true">${c.flag}</span><span>${c.name}</span></button>`
  ).join("");
}
function bindLangButtons(root) {
  $$("[data-lang]", root).forEach(b => b.onclick = () => setLang(b.dataset.lang));
}
function setLang(code) {
  if (!COURSES[code] || code === S.lang) return;
  S.lang = code;
  save();
  // On reste sur l'écran en cours s'il existe dans les deux langues
  const page = location.hash.replace(/^#\/?/, "").split("/")[0];
  const leave = ["session", "test", "login"].includes(page) || location.hash.includes("/talk/");
  if (leave && location.hash !== "#/home") return go("home"); // le changement d'adresse relance l'affichage
  router();
}
// Sélecteur affiché dans le menu (ordinateur) et en haut de l'écran (téléphone)
function renderLangSwitch() {
  $$(".lang-switch").forEach(el => { el.innerHTML = langButtons(); bindLangButtons(el); });
}

/* ---------- Navigation ---------- */
const routes = { home: screenHome, test: screenTest, session: screenSession, review: screenReview, talk: screenTalk, profile: screenProfile, login: screenLogin };
function go(path) { location.hash = "#/" + path; }
function router() {
  cleanup();
  renderLangSwitch();
  const [path = "", arg] = location.hash.replace(/^#\/?/, "").split("/");
  if (!L().profile && path !== "test" && path !== "login") return screenWelcome();
  (routes[path] || screenHome)(arg);
  $$(".nav a").forEach(a => a.classList.toggle("active", a.dataset.route === (routes[path] ? path : "home")));
}
window.addEventListener("hashchange", router);

/* =========================================================
   ÉCRAN : Accueil (première visite)
   ========================================================= */
function screenWelcome() {
  render(`
    <section class="welcome">
      <div class="welcome-text">
        <div class="lang-pick" role="group" aria-label="Langue à apprendre">
          <span>Je veux apprendre</span>${langButtons()}
        </div>
        <h1 class="display">Parlez ${course().name.toLowerCase()} dix minutes par jour.</h1>
        <p class="lead">Des conversations sur des situations réelles, une correction après chaque phrase et un parcours qui s'adapte à votre niveau.</p>
        <div class="welcome-cta">
          <button class="btn primary lg" id="start">Évaluer mon niveau</button>
          <p class="hint">5 minutes : 12 questions, puis 3 réponses à l'oral.</p>
          ${Sync.enabled && !Sync.signedIn ? `<button class="link-btn" id="login">J'ai déjà un compte : retrouver ma progression</button>` : ""}
        </div>
        ${Speech.canListen ? "" : `<p class="notice">Votre navigateur ne gère pas la reconnaissance vocale. Pour parler à Parley, ouvrez le site dans Chrome, Edge ou Safari. Vous pouvez aussi écrire vos réponses.</p>`}
      </div>
      <figure class="specimen" aria-label="Exemple de correction">
        <div class="msg ai"><div class="bubble"><p>${esc(course().specimen.ai)}</p></div></div>
        <div class="msg me"><div class="bubble"><p>${esc(course().specimen.me)}</p></div>
          <div class="fix">
            <p class="fix-ok">${course().specimen.fix}</p>
            <p class="fix-why">${esc(course().specimen.why)}</p>
          </div>
        </div>
        <figcaption>Chaque phrase que vous dites est corrigée et expliquée en français.</figcaption>
      </figure>
    </section>`, { focus: true });
  $("#start").onclick = () => go("test");
  if ($("#login")) $("#login").onclick = () => go("login");
  bindLangButtons(view);
}

/* =========================================================
   ÉCRAN : Test de niveau
   ========================================================= */
function screenTest() {
  const Q = course().placement.questions, P = course().placement.speaking;
  const st = { q: 0, correct: [], spoken: [] };

  const shell = (step, total, body, label) => `
    <section class="flow">
      <header class="flow-top">
        <button class="icon-btn" id="quit" aria-label="Quitter">${I.close}</button>
        <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${step}"><span style="width:${step / total * 100}%"></span></div>
        <span class="flow-count">${label}</span>
      </header>
      ${body}
    </section>`;
  const bindQuit = () => $("#quit").onclick = () => { if (L().profile) go("home"); else screenWelcome(); };
  const total = Q.length + P.length;

  function question() {
    const item = Q[st.q];
    render(shell(st.q, total, `
      <div class="flow-body">
        <p class="flow-kicker">Compréhension</p>
        <h2 class="question">${esc(item.q)}</h2>
        ${item.audio ? `<button class="btn ghost" data-say="${esc(item.audio)}">${I.play}<span>Écouter l'enregistrement</span></button>` : ""}
        <div class="options">
          ${item.options.map((o, i) => `<button class="option" data-i="${i}">${esc(o)}</button>`).join("")}
        </div>
        <button class="link-btn" id="idk">Je ne sais pas</button>
      </div>`, `Question ${st.q + 1} sur ${Q.length}`), { focus: true });
    bindQuit();
    if (item.audio) setTimeout(() => say(item.audio), 400);
    const answer = i => {
      st.correct.push(i === item.a);
      $$(".option").forEach(b => { b.disabled = true; if (+b.dataset.i === item.a && i === item.a) b.classList.add("right"); else if (+b.dataset.i === i) b.classList.add("chosen"); });
      setTimeout(() => { st.q++; st.q < Q.length ? question() : speakingIntro(); }, 450);
    };
    $$(".option").forEach(b => b.onclick = () => answer(+b.dataset.i));
    $("#idk").onclick = () => answer(-1);
  }

  function speakingIntro() {
    render(shell(Q.length, total, `
      <div class="flow-body">
        <p class="flow-kicker">Expression orale</p>
        <h2 class="question">Maintenant, parlez.</h2>
        <p class="lead">Trois questions, de plus en plus ouvertes. Répondez comme vous pouvez, même avec des erreurs : c'est ce qui permet de trouver votre vrai niveau.</p>
        <button class="btn primary lg" id="go">Commencer</button>
      </div>`, "Partie 2 sur 2"), { focus: true });
    bindQuit();
    $("#go").onclick = () => speaking(0);
  }

  function speaking(k) {
    const p = P[k];
    render(shell(Q.length + k, total, `
      <div class="flow-body">
        <p class="flow-kicker">Question orale ${k + 1} sur ${P.length}</p>
        <h2 class="question en">${esc(p.prompt)} ${playBtn(p.prompt)}</h2>
        <p class="tr">${esc(p.fr)}</p>
        <p class="hint">Visez ${p.seconds} secondes environ.</p>
        ${answerHTML("Appuyez, répondez, puis appuyez pour terminer")}
        <div class="said" hidden></div>
        <div class="flow-actions">
          <button class="link-btn" id="skip">Passer cette question</button>
          <button class="btn primary" id="next" disabled>Continuer</button>
        </div>
      </div>`, `Oral ${k + 1} sur ${P.length}`), { focus: true });
    bindQuit();
    setTimeout(() => say(p.prompt), 400);
    let last = "";
    bindAnswer(view, {
      maxSeconds: p.seconds + 30,
      onResult: r => {
        last = r.transcript;
        const box = $(".said"); box.hidden = false;
        box.innerHTML = `<p class="said-label">Ce que j'ai compris</p><p class="said-text">« ${esc(last)} »</p><p class="hint">Pas satisfait ? Appuyez de nouveau sur le micro pour recommencer.</p>`;
        $("#next").disabled = false;
      }
    });
    const next = () => { st.spoken[k] = { prompt: p.prompt, transcript: last }; k + 1 < P.length ? speaking(k + 1) : finish(); };
    $("#next").onclick = next;
    $("#skip").onclick = () => { last = ""; next(); };
  }

  async function finish() {
    render(`<section class="flow"><div class="flow-body center"><div class="spinner" aria-hidden="true"></div><h2 class="question">Analyse de vos réponses…</h2></div></section>`, { focus: true });

    // QCM : chaque niveau pèse plus lourd que le précédent
    const weight = { A1: 1, A2: 1.5, B1: 2, B2: 2.5, C1: 3 };
    let got = 0, max = 0;
    Q.forEach((q, i) => { max += weight[q.lvl]; if (st.correct[i]) got += weight[q.lvl]; });
    const mcq = got / max * 100;

    const answered = st.spoken.filter(a => a.transcript);
    let speakScore = null, feedback = null, aiLevel = null;
    if (answered.length) {
      if (AI.available) {
        try {
          const r = await AI.evaluate({ answers: st.spoken, lang: S.lang, variant: voiceLang() });
          speakScore = clamp(+r.score || 0, 0, 100);
          aiLevel = LEVELS[r.level] ? r.level : null;
          feedback = r;
        } catch (e) { /* on passe à l'estimation locale */ }
      }
      if (speakScore === null) speakScore = estimateSpeaking(st.spoken);
    }
    const total = speakScore === null ? mcq : mcq * 0.45 + speakScore * 0.55;
    let lvl = total < 25 ? "A1" : total < 45 ? "A2" : total < 65 ? "B1" : total < 82 ? "B2" : "C1";
    // Si l'IA a donné un niveau, on fait la moyenne avec le calcul
    if (aiLevel) { const order = Object.keys(LEVELS); lvl = order[Math.round((order.indexOf(lvl) + order.indexOf(aiLevel)) / 2)]; }

    const isRetake = !!L().profile;
    L().profile = { level: lvl, score: Math.round(total), testedAt: Date.now(), updatedAt: Date.now(), feedback };
    L().today = null;
    save();
    result(lvl, feedback, isRetake);
  }

  function result(lvl, fb, isRetake) {
    const LV = LEVELS[lvl];
    render(`
      <section class="flow">
        <div class="flow-body result">
          <p class="flow-kicker">Votre niveau</p>
          <div class="level-mark">${lvl}</div>
          <h2 class="question">${esc(LV.name)}</h2>
          <p class="lead">${esc(LV.desc)}</p>
          ${fb && fb.feedback ? `
            <div class="panel feedback">
              <p>${esc(fb.feedback)}</p>
              ${fb.strengths?.length ? `<h3>Vos points forts</h3><ul>${fb.strengths.map(s => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
              ${fb.improve?.length ? `<h3>À travailler</h3><ul>${fb.improve.map(s => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
            </div>` : ""}
          <p class="hint">Votre parcours commence par « ${esc(BANDS[LV.band])} ». Vous pourrez changer de niveau à tout moment dans votre profil.</p>
          <button class="btn primary lg" id="go">${isRetake ? "Retour à l'accueil" : "Découvrir mon parcours"}</button>
        </div>
      </section>`, { focus: true });
    $("#go").onclick = () => go("home");
  }

  question();
}

/* Estimation locale de l'oral (sans IA) : longueur, variété, mots de liaison */
function estimateSpeaking(answers) {
  const linkers = course().linkers;
  const scores = answers.map(a => {
    const w = Speech.normalize(a.transcript);
    if (!w.length) return 0;
    const uniq = new Set(w).size;
    const links = new Set(w.filter(x => linkers.includes(x))).size;
    const longWords = w.filter(x => x.length >= 7).length;
    return Math.min(40, w.length) / 40 * 45 + Math.min(1, uniq / 35) * 25 + Math.min(1, links / 4) * 20 + Math.min(1, longWords / 6) * 10;
  });
  return scores.reduce((a, b) => a + b, 0) / answers.length;
}

/* =========================================================
   ÉCRAN : Tableau de bord
   ========================================================= */
function screenHome() {
  const lesson = todaysLesson();
  const done = L().today.done;
  const b = band(), list = lessonsOf(b), pos = L().progress[b];
  const h = new Date().getHours();
  const totalMin = Math.round(Object.values(S.days).reduce((a, d) => a + d.minutes, 0));
  const nWords = Object.keys(L().words).length;
  const due = Object.values(L().words).filter(w => w.due <= dayKey()).length;
  const st = streak();

  // 7 derniers jours
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = addDays(i - 6);
    const k = dayKey(d);
    return { label: d.toLocaleDateString("fr-FR", { weekday: "narrow" }), on: !!S.days[k]?.sessions, today: i === 6, min: S.days[k]?.minutes || 0 };
  });

  render(`
    <section class="home">
      <header class="page-head">
        <div>
          <h1 class="title">${h < 18 ? "Bonjour" : "Bonsoir"}</h1>
          <p class="sub">${new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}</p>
        </div>
        <div class="streak ${st ? "on" : ""}" title="Jours d'affilée">${I.flame}<strong>${st}</strong><span>${st > 1 ? "jours d'affilée" : "jour d'affilée"}</span></div>
      </header>

      <article class="today ${done ? "is-done" : ""}">
        <div class="today-icon" aria-hidden="true">${lesson.icon}</div>
        <div class="today-main">
          <p class="today-label">${done ? "Session du jour terminée" : "Session du jour"}</p>
          <h2 class="today-title">${esc(lesson.title)}</h2>
          <p class="today-fr">${esc(lesson.fr)} : ${esc(lesson.scenario)}</p>
          <ol class="steps-inline">
            <li>Vocabulaire</li><li>Expressions</li><li>Conversation</li><li>Bilan</li>
          </ol>
        </div>
        <div class="today-cta">
          ${done
            ? `<span class="done-badge">${I.check} Fait</span><button class="btn ghost" id="bonus">Session bonus</button>`
            : `<button class="btn primary lg" id="startSession">${I.mic}<span>Commencer</span></button><p class="hint">Environ 10 minutes</p>`}
        </div>
      </article>

      <div class="stats">
        <div class="stat"><strong>${totalMin}</strong><span>minutes de pratique</span></div>
        <div class="stat"><strong>${S.sessions.filter(x => x.lang === S.lang).length}</strong><span>sessions ${course().inLang}</span></div>
        <div class="stat"><strong>${nWords}</strong><span>mots appris</span></div>
        <div class="stat week" aria-label="Activité des 7 derniers jours">
          <div class="week-row">${week.map(d => `<span class="day ${d.on ? "on" : ""} ${d.today ? "is-now" : ""}" title="${d.min} min"><i></i>${d.label}</span>`).join("")}</div>
          <span>cette semaine</span>
        </div>
      </div>

      ${due ? `<a class="banner" href="#/review">${I.book}<span><strong>${due} mot${due > 1 ? "s" : ""} à réviser</strong> aujourd'hui pour ne pas les oublier.</span><span class="btn sm primary">Réviser</span></a>` : ""}

      <section class="path">
        <div class="section-head">
          <h2 class="h2">Votre parcours</h2>
          <span class="chip">Niveau ${level()} : ${esc(BANDS[b])}</span>
        </div>
        <ol class="lessons">
          ${list.map((l, i) => {
            const isToday = l.id === lesson.id;
            const status = i < pos % list.length || (pos >= list.length) ? "done" : isToday ? "current" : "next";
            return `<li><a class="lesson ${status} ${isToday ? "is-today" : ""}" href="#/session/${l.id}">
              <span class="lesson-num">${status === "done" ? I.check : i + 1}</span>
              <span class="lesson-icon" aria-hidden="true">${l.icon}</span>
              <span class="lesson-text"><strong>${esc(l.title)}</strong><span>${esc(l.fr)}</span></span>
              ${isToday ? `<span class="chip accent">Aujourd'hui</span>` : ""}
            </a></li>`;
          }).join("")}
        </ol>
      </section>
    </section>`);

  const start = $("#startSession");
  if (start) start.onclick = () => go("session");
  const bonus = $("#bonus");
  if (bonus) bonus.onclick = () => go("session/" + list[(pos) % list.length].id);
}

/* =========================================================
   ÉCRAN : Session quotidienne (4 étapes)
   ========================================================= */
function screenSession(id) {
  const lesson = id ? findLesson(id) : todaysLesson();
  if (!lesson) return go("home");
  const PHASES = ["Vocabulaire", "Expressions", "Conversation", "Bilan"];
  const ses = { phase: 0, t0: Date.now(), drill: [], corrections: [], turns: 0, errors: 0 };

  render(`
    <section class="session">
      <header class="session-top">
        <button class="icon-btn" id="quit" aria-label="Quitter la session">${I.close}</button>
        <ol class="phases">${PHASES.map((p, i) => `<li data-i="${i}"><span>${p}</span></li>`).join("")}</ol>
        <span class="timer" title="Durée de la session">${I.clock}<span id="clock">0:00</span></span>
      </header>
      <div id="stage"></div>
    </section>`, { focus: true });

  const tick = setInterval(() => { const el = $("#clock"); if (el) el.textContent = fmtTime((Date.now() - ses.t0) / 1000); }, 1000);
  onCleanup(() => clearInterval(tick));
  $("#quit").onclick = () => { if (ses.phase === 3 || confirm("Quitter la session ? Votre progression de cette session sera perdue.")) go("home"); };

  const stage = () => $("#stage");
  function setPhase(i) {
    ses.phase = i;
    $$(".phases li").forEach(li => { const k = +li.dataset.i; li.classList.toggle("done", k < i); li.classList.toggle("current", k === i); });
    [phaseWords, phasePhrases, phaseTalk, phaseRecap][i]();
  }

  function phaseWords() {
    drill(stage(), {
      items: lesson.words.map(([en, fr, ex]) => ({ en, fr, ex })),
      noun: "Mot",
      intro: `<h2 class="h2">Les mots du jour</h2><p class="sub">Écoutez, puis répétez chaque mot à voix haute.</p>`,
      onDone: r => { ses.drill.push(...r); setPhase(1); }
    });
  }
  function phasePhrases() {
    drill(stage(), {
      items: lesson.phrases.map(([en, fr]) => ({ en, fr })),
      noun: "Expression",
      intro: `<h2 class="h2">Expressions utiles</h2><p class="sub">Répétez chaque phrase en imitant l'intonation.</p>`,
      onDone: r => { ses.drill.push(...r); setPhase(2); }
    });
  }
  function phaseTalk() {
    conversation(stage(), {
      mode: "roleplay", lesson, maxTurns: 7,
      onFinish: r => { ses.corrections = r.corrections; ses.turns = r.turns; ses.errors = r.errors; setPhase(3); }
    });
  }
  function phaseRecap() {
    const minutes = (Date.now() - ses.t0) / 60000;
    const tried = ses.drill.filter(d => d.score !== null);
    const pron = tried.length ? tried.reduce((a, d) => a + d.score, 0) / tried.length : null;
    const talk = ses.turns ? (1 - ses.errors / ses.turns) * 100 : null;
    const parts = [pron, talk].filter(x => x !== null);
    const score = parts.length ? Math.round(parts.reduce((a, b) => a + b, 0) / parts.length) : 0;

    // Enregistrement
    const isToday = L().today && L().today.lessonId === lesson.id && L().today.date === dayKey();
    if (isToday && !L().today.done) { L().today.done = true; L().progress[band()]++; }
    lesson.words.forEach(([en, fr, ex]) => { if (!L().words[en]) L().words[en] = { fr, ex, box: 0, due: dayKey(addDays(1)), added: dayKey(), seen: Date.now() }; });
    S.sessions.push({ at: Date.now(), lang: S.lang, date: dayKey(), lessonId: lesson.id, score, minutes: Math.round(minutes * 10) / 10, turns: ses.turns, errors: ses.errors });
    addPractice(minutes, 1);

    const verdict = score >= 85 ? "Excellent travail." : score >= 65 ? "Belle session." : score >= 40 ? "Bon entraînement." : "Chaque session compte.";
    stage().innerHTML = `
      <div class="recap">
        <div class="recap-score">
          <div class="ring" style="--p:${score}"><strong>${score}</strong><span>/100</span></div>
          <div>
            <h2 class="h2">${verdict}</h2>
            <p class="sub">${esc(lesson.title)} : ${Math.max(1, Math.round(minutes))} min, ${ses.turns} réplique${ses.turns > 1 ? "s" : ""} en conversation.</p>
            <p class="streak-line">${I.flame} Série : ${streak()} jour${streak() > 1 ? "s" : ""}</p>
          </div>
        </div>
        <div class="recap-grid">
          <div class="stat"><strong>${pron === null ? "—" : Math.round(pron) + " %"}</strong><span>prononciation</span></div>
          <div class="stat"><strong>${ses.turns - ses.errors}/${ses.turns}</strong><span>phrases sans erreur</span></div>
          <div class="stat"><strong>${lesson.words.length}</strong><span>mots ajoutés à vos révisions</span></div>
        </div>
        ${ses.corrections.length ? `
          <section class="panel">
            <h3 class="h3">À retenir</h3>
            <ul class="fix-list">
              ${ses.corrections.map(c => `<li>
                <p class="fix-bad"><del>${esc(c.original)}</del></p>
                <p class="fix-ok">${diffHTML(c.original, c.corrected)} ${playBtn(c.corrected)}</p>
                ${c.explanation ? `<p class="fix-why">${esc(c.explanation)}</p>` : ""}
              </li>`).join("")}
            </ul>
          </section>` : `<section class="panel"><p>Aucune erreur relevée pendant la conversation. Demain, essayez des phrases plus longues.</p></section>`}
        <div class="flow-actions end"><button class="btn primary lg" id="home">Retour à l'accueil</button></div>
      </div>`;
    $("#home").onclick = () => go("home");
  }

  setPhase(0);
}

/* Exercice "écouter et répéter" */
function drill(root, { items, noun, intro, onDone }) {
  const results = items.map(() => ({ score: null }));
  let i = 0;

  function show() {
    const it = items[i];
    root.innerHTML = `
      <div class="drill">
        <div class="drill-head"><div>${intro}</div><span class="flow-count">${noun} ${i + 1} sur ${items.length}</span></div>
        <div class="drill-card">
          <div class="drill-word-row">
            <h3 class="drill-word">${esc(it.en)}</h3>
            ${playBtn(it.en)}
          </div>
          <p class="drill-fr">${esc(it.fr)}</p>
          ${it.ex ? `<p class="drill-ex">${playBtn(it.ex, "Écouter l'exemple")}<span>${esc(it.ex)}</span></p>` : ""}
        </div>
        ${answerHTML("Appuyez et répétez")}
        <div class="drill-result" aria-live="polite"></div>
        <div class="flow-actions">
          <button class="link-btn" id="skip">Passer</button>
          <button class="btn primary" id="next">${i + 1 < items.length ? "Suivant" : "Continuer"}</button>
        </div>
      </div>`;
    setTimeout(() => say(it.en), 300);
    bindAnswer(root, {
      maxSeconds: 12, label: "Appuyez pour réessayer",
      onResult: r => {
        const s = Speech.score(it.en, r.alternatives);
        results[i].score = Math.max(results[i].score ?? 0, s.score);
        const msg = s.score >= 85 ? "Parfait." : s.score >= 60 ? "Presque : réécoutez et réessayez pour la perfection." : "Écoutez encore une fois, puis réessayez.";
        $(".drill-result", root).innerHTML = `
          <div class="score-row ${s.score >= 85 ? "good" : s.score >= 60 ? "mid" : "low"}">
            <span class="score-pill">${s.score} %</span>
            <p class="score-words">${s.words.map(w => `<span class="${w.ok ? "ok" : "miss"}">${esc(w.w)}</span>`).join(" ")}</p>
          </div>
          <p class="hint">${msg} ${r.typed ? "" : `J'ai compris : « ${esc(r.transcript)} »`}</p>`;
      }
    });
    $("#next").onclick = () => { i + 1 < items.length ? (i++, show()) : onDone(results); };
    $("#skip").onclick = $("#next").onclick;
  }
  show();
}

/* Conversation : jeu de rôle (leçon) ou discussion libre */
function conversation(root, { mode, lesson, topic, maxTurns = 99, onFinish }) {
  const history = [];
  const corrections = [];
  let turns = 0, errors = 0, scriptIdx = 0, busy = false, ended = false;
  let useAI = !!AI.available;
  let hints = lesson ? lesson.script[0].replies : [];

  root.innerHTML = `
    <div class="convo">
      ${lesson ? `
        <div class="brief">
          <p><strong>La situation :</strong> ${esc(lesson.scenario)}</p>
          <p><strong>Votre objectif :</strong> <span class="en">${esc(lesson.role.goal)}</span></p>
        </div>` : `<div class="brief"><p><strong>Sujet :</strong> ${esc(topic.title)}. Parlez librement : chaque phrase sera corrigée.</p></div>`}
      ${useAI ? "" : `<p class="notice small">Mode guidé : vous suivez un dialogue préparé. Utilisez « Aide » pour voir des réponses possibles.${AI.serverOk ? ` Pour être corrigé par l'IA, <a href="#/profile">connectez-vous dans votre profil</a>.` : ""}</p>`}
      <ol class="thread" aria-live="polite"></ol>
      <div class="dock">
        <div class="hints" hidden></div>
        <div class="dock-row">
          <button class="pill-btn" id="hint" type="button">${I.bulb}<span>Aide</span></button>
          ${answerHTML("Appuyez et répondez")}
          <button class="pill-btn" id="end" type="button">Terminer</button>
        </div>
      </div>
    </div>`;
  const thread = $(".thread", root);
  const hintsBox = $(".hints", root);
  const scrollDown = () => { const last = thread.lastElementChild; if (last) last.scrollIntoView({ behavior: "smooth", block: "nearest" }); };

  function addAI(text, fr) {
    const li = document.createElement("li");
    li.className = "msg ai";
    li.innerHTML = `<div class="bubble"><p>${esc(text)}</p>${fr ? `<p class="tr" ${S.settings.showFr ? "" : "hidden"}>${esc(fr)}</p>` : ""}</div>
      <div class="msg-tools">${playBtn(text, "Réécouter")}${fr ? `<button class="icon-btn" data-tr aria-label="Traduire" title="Traduire">${I.translate}</button>` : ""}</div>`;
    const trb = $("[data-tr]", li);
    if (trb) trb.onclick = () => { const p = $(".tr", li); p.hidden = !p.hidden; };
    thread.appendChild(li);
    history.push({ role: "assistant", text });
    scrollDown();
    say(text);
  }
  function addMe(text) {
    const li = document.createElement("li");
    li.className = "msg me";
    li.innerHTML = `<div class="bubble"><p>${esc(text)}</p></div><div class="fix pending"><span class="dots" aria-label="Correction en cours"><i></i><i></i><i></i></span></div>`;
    thread.appendChild(li);
    history.push({ role: "user", text });
    scrollDown();
    return $(".fix", li);
  }
  function showFix(el, { correction, tip, offlineModel }) {
    el.classList.remove("pending");
    if (correction && correction.corrected && correction.corrected.trim().toLowerCase() !== (correction.original || "").trim().toLowerCase()) {
      errors++;
      corrections.push(correction);
      el.classList.add("has-error");
      el.innerHTML = `<p class="fix-ok">${diffHTML(correction.original, correction.corrected)} ${playBtn(correction.corrected)}</p>
        ${correction.explanation ? `<p class="fix-why">${esc(correction.explanation)}</p>` : ""}`;
    } else if (offlineModel) {
      el.classList.add("model");
      el.innerHTML = `<p class="fix-label">Une réponse possible</p><p class="fix-ok">${esc(offlineModel)} ${playBtn(offlineModel)}</p>`;
    } else {
      el.classList.add("good");
      el.innerHTML = `<p class="fix-good">${I.check}<span>Correct</span></p>${tip ? `<p class="fix-why">Plus naturel : <span class="en">${esc(tip)}</span> ${playBtn(tip)}</p>` : ""}`;
    }
    scrollDown();
  }
  function renderHints() {
    hintsBox.innerHTML = hints.length
      ? `<p class="hints-label">Vous pourriez dire :</p>${hints.map(h => `<button class="hint-chip" data-say="${esc(h)}">${I.play}<span>${esc(h)}</span></button>`).join("")}`
      : `<p class="hints-label">Pas de suggestion pour l'instant. Répondez simplement, même avec quelques mots.</p>`;
  }
  $("#hint", root).onclick = () => { renderHints(); hintsBox.hidden = !hintsBox.hidden; };

  function finish() {
    if (ended) return;
    ended = true;
    Speech.stopSpeaking();
    onFinish({ corrections, turns, errors });
  }
  $("#end", root).onclick = () => {
    if (turns === 0 && !confirm("Terminer sans avoir répondu ?")) return;
    finish();
  };
  function offerEnd() {
    const btn = $("#end", root);
    btn.classList.add("primary-pill");
    btn.innerHTML = `<span>${mode === "roleplay" ? "Voir le bilan" : "Terminer"}</span>`;
  }

  const answer = bindAnswer(root, {
    maxSeconds: 60,
    onResult: async r => {
      if (busy || ended) return;
      busy = true; answer.disable(true);
      hintsBox.hidden = true;
      const text = r.transcript;
      const fixEl = addMe(text);
      turns++;

      if (useAI) {
        try {
          const res = await AI.chat({ mode, level: level(), lesson, topic: topic?.prompt, history, lang: S.lang, variant: voiceLang() });
          showFix(fixEl, { correction: res.correction ? { ...res.correction, original: res.correction.original || text } : null, tip: res.tip });
          addAI(res.reply, res.reply_fr);
          hints = Array.isArray(res.suggestions) ? res.suggestions.slice(0, 3) : [];
          if (res.done || turns >= maxTurns) offerEnd();
        } catch (e) {
          if (lesson) {
            useAI = false;
            toast("Le correcteur IA ne répond pas (quota ou connexion). La suite se fait en mode guidé.");
            offline(text, fixEl);
          } else {
            fixEl.classList.remove("pending"); fixEl.innerHTML = `<p class="fix-why">Le correcteur IA ne répond pas pour le moment (quota quotidien atteint ou connexion). Réessayez dans quelques minutes.</p>`;
            turns--;
          }
        }
      } else {
        offline(text, fixEl);
      }
      busy = false; answer.disable(ended);
    }
  });

  // Mode guidé : compare la réponse aux réponses attendues du dialogue
  function offline(text, fixEl) {
    const step = lesson.script[Math.min(scriptIdx, lesson.script.length - 1)];
    const best = step.replies.map(rep => ({ rep, s: Speech.score(rep, [text]).score })).sort((a, b) => b.s - a.s)[0];
    const words = Speech.normalize(text).length;
    if (best.s >= 60 || words >= 4) showFix(fixEl, {});
    else { errors++; showFix(fixEl, { offlineModel: best.rep }); }
    scriptIdx++;
    if (scriptIdx < lesson.script.length) {
      const nxt = lesson.script[scriptIdx];
      hints = nxt.replies;
      setTimeout(() => addAI(nxt.ai, nxt.fr), 500);
    } else {
      hints = [];
      setTimeout(() => { addAI(course().endLine.text, course().endLine.fr); offerEnd(); }, 500);
    }
  }

  // Première réplique
  if (lesson) {
    const first = useAI ? lesson.role.opening : lesson.script[0].ai;
    const fr = lesson.script[0].ai === first ? lesson.script[0].fr : null;
    setTimeout(() => addAI(first, fr), 400);
  } else {
        // Première phrase écrite à l'avance : elle s'affiche tout de suite
    setTimeout(() => addAI(topic.opening, topic.openingFr), 300);
  }
  }

/* =========================================================
   ÉCRAN : Révision du vocabulaire
   ========================================================= */
const BOX_DAYS = [1, 2, 4, 7, 15, 30];
function screenReview(arg) {
  const all = Object.entries(L().words).map(([en, w]) => ({ en, ...w }));
  const due = all.filter(w => w.due <= dayKey());
  if (arg === "go" && due.length) return reviewRun(due.sort(() => Math.random() - 0.5).slice(0, 15));

  render(`
    <section>
      <header class="page-head">
        <div><h1 class="title">Vocabulaire</h1><p class="sub">${all.length} mot${all.length > 1 ? "s" : ""} appris, ${due.length} à réviser aujourd'hui</p></div>
        ${due.length ? `<a class="btn primary" href="#/review/go">Réviser ${due.length} mot${due.length > 1 ? "s" : ""}</a>` : ""}
      </header>
      ${!all.length ? `
        <div class="empty">
          <h2 class="h2">Votre carnet est vide</h2>
          <p class="sub">Les mots de chaque session arrivent ici. Vous les reverrez au bon moment : le lendemain, puis de plus en plus espacés.</p>
          <a class="btn primary" href="#/session">Faire la session du jour</a>
        </div>` : `
        ${!due.length ? `<p class="notice ok">Tout est à jour. Revenez demain pour la prochaine révision.</p>` : ""}
        <ul class="wordlist">
          ${all.sort((a, b) => a.en.localeCompare(b.en)).map(w => `
            <li>
              ${playBtn(w.en)}
              <span class="w-en">${esc(w.en)}</span>
              <span class="w-fr">${esc(w.fr)}</span>
              <span class="w-strength" title="Mémorisation : ${w.box}/${BOX_DAYS.length}">${BOX_DAYS.map((_, i) => `<i class="${i < w.box ? "on" : ""}"></i>`).join("")}</span>
            </li>`).join("")}
        </ul>`}
    </section>`);
}

function reviewRun(queue) {
  let i = 0, good = 0;
  render(`<section class="flow"><header class="flow-top">
      <button class="icon-btn" id="quit" aria-label="Quitter">${I.close}</button>
      <div class="bar"><span id="bar" style="width:0"></span></div>
      <span class="flow-count" id="count"></span>
    </header><div id="card" class="flow-body"></div></section>`, { focus: true });
  $("#quit").onclick = () => go("review");

  function show() {
    const w = queue[i];
    $("#bar").style.width = (i / queue.length * 100) + "%";
    $("#count").textContent = `${i + 1} sur ${queue.length}`;
    $("#card").innerHTML = `
      <p class="flow-kicker">Comment dit-on ${course().inLang}…</p>
      <h2 class="question big">${esc(w.fr)}</h2>
      ${answerHTML(`Appuyez et dites le mot ${course().inLang}`)}
      <div class="reveal" aria-live="polite"></div>
      <div class="flow-actions">
        <button class="link-btn" id="show">Afficher la réponse</button>
        <button class="btn primary" id="next" hidden>${i + 1 < queue.length ? "Suivant" : "Terminer"}</button>
      </div>`;
    let answered = false;
    const judge = ok => {
      if (answered) return;
      answered = true;
      const word = L().words[w.en];
      if (ok) { good++; word.box = Math.min(word.box + 1, BOX_DAYS.length); }
      else word.box = 0;
      word.due = dayKey(addDays(BOX_DAYS[Math.min(word.box, BOX_DAYS.length - 1)]));
      word.seen = Date.now();
      save();
      $(".reveal").innerHTML = `<div class="reveal-card ${ok ? "good" : "low"}">
        <p class="reveal-word">${esc(w.en)} ${playBtn(w.en)}</p>
        <p class="hint">${esc(w.ex || "")}</p>
        <p class="reveal-verdict">${ok ? "Bien joué." : "À revoir : ce mot reviendra demain."}</p></div>`;
      say(w.en);
      $(".answer").hidden = true; $("#show").hidden = true; $("#next").hidden = false; $("#next").focus();
    };
    bindAnswer($("#card"), { maxSeconds: 10, onResult: r => judge(Speech.score(w.en, r.alternatives).score >= 75) });
    $("#show").onclick = () => judge(false);
    $("#next").onclick = () => { i + 1 < queue.length ? (i++, show()) : done(); };
  }
  function done() {
    addPractice(queue.length * 0.3);
    $("#bar").style.width = "100%";
    $("#count").textContent = "Terminé";
    $("#card").innerHTML = `<div class="center">
      <div class="ring" style="--p:${Math.round(good / queue.length * 100)}"><strong>${good}</strong><span>/${queue.length}</span></div>
      <h2 class="question">Révision terminée</h2>
      <p class="lead">Les mots réussis reviendront plus tard, les autres dès demain.</p>
      <button class="btn primary lg" id="back">Retour au vocabulaire</button></div>`;
    $("#back").onclick = () => go("review");
  }
  show();
}

/* =========================================================
   ÉCRAN : Conversation libre
   ========================================================= */
function screenTalk(topicId) {
  const topic = course().topics.find(t => t.id === topicId);
  if (topic && AI.available) {
    const t0 = Date.now();
    render(`<section class="session">
      <header class="session-top">
        <button class="icon-btn" id="quit" aria-label="Quitter">${I.close}</button>
        <p class="session-title">${topic.icon} ${esc(topic.title)}</p>
        <span class="timer">${I.clock}<span id="clock">0:00</span></span>
      </header><div id="stage"></div></section>`, { focus: true });
    const tick = setInterval(() => { const el = $("#clock"); if (el) el.textContent = fmtTime((Date.now() - t0) / 1000); }, 1000);
    onCleanup(() => clearInterval(tick));
    let logged = false;
    const log = () => { if (!logged) { logged = true; addPractice((Date.now() - t0) / 60000); } };
    onCleanup(log);
    $("#quit").onclick = () => go("talk");
    conversation($("#stage"), {
      mode: "free", topic,
      onFinish: r => {
        log();
        $("#stage").innerHTML = `<div class="recap">
          <h2 class="h2">Conversation terminée</h2>
          <p class="sub">${r.turns} réplique${r.turns > 1 ? "s" : ""}, ${r.turns - r.errors} sans erreur.</p>
          ${r.corrections.length ? `<section class="panel"><h3 class="h3">À retenir</h3><ul class="fix-list">${r.corrections.map(c => `<li>
            <p class="fix-bad"><del>${esc(c.original)}</del></p>
            <p class="fix-ok">${diffHTML(c.original, c.corrected)} ${playBtn(c.corrected)}</p>
            ${c.explanation ? `<p class="fix-why">${esc(c.explanation)}</p>` : ""}</li>`).join("")}</ul></section>` : ""}
          <div class="flow-actions end"><button class="btn primary lg" id="back">Choisir un autre sujet</button></div></div>`;
        $("#back").onclick = () => go("talk");
      }
    });
    return;
  }

  render(`
    <section>
      <header class="page-head"><div><h1 class="title">Conversation libre</h1><p class="sub">Choisissez un sujet et discutez aussi longtemps que vous voulez.</p></div></header>
      ${AI.available ? "" : AI.serverOk
        ? `<div class="notice">La conversation libre utilise le correcteur IA, réservé aux personnes connectées. <a href="#/profile">Connectez-vous ou créez un compte dans votre profil.</a></div>`
        : `<div class="notice">La conversation libre a besoin du correcteur IA, qui n'est pas disponible pour le moment. Les sessions du jour fonctionnent en mode guidé.</div>`}
      <div class="topics">
        ${course().topics.map(t => `<a class="topic ${AI.available ? "" : "disabled"}" ${AI.available ? `href="#/talk/${t.id}"` : `aria-disabled="true"`}><span class="topic-icon" aria-hidden="true">${t.icon}</span><span>${esc(t.title)}</span></a>`).join("")}
      </div>
    </section>`);
}

/* =========================================================
   ÉCRAN : Profil et réglages
   ========================================================= */
function screenProfile() {
  const LV = LEVELS[level()];
  render(`
    <section>
      <header class="page-head"><div><h1 class="title">Profil</h1><p class="sub">Niveau, voix et données</p></div></header>

      <section class="panel row">
        <div class="level-mark sm">${level()}</div>
        <div class="grow"><h2 class="h3">${esc(LV.name)}</h2><p class="sub">${esc(LV.desc)}</p></div>
        <a class="btn ghost" href="#/test">Repasser le test ${course().inLang}</a>
      </section>

      <section class="panel form">
        <h2 class="h3">Réglages</h2>
        <label class="field"><span>Niveau ${course().inLang}</span>
          <select id="lvl">${Object.entries(LEVELS).map(([k, v]) => `<option value="${k}" ${k === level() ? "selected" : ""}>${k} : ${v.name}</option>`).join("")}</select>
        </label>
        <fieldset class="field"><legend>Accent</legend>
          <div class="seg">
            ${course().variants.map(v => `<label><input type="radio" name="acc" value="${v.code}" ${voiceLang() === v.code ? "checked" : ""}><span>${v.label}</span></label>`).join("")}
          </div>
        </fieldset>
        <label class="field"><span>Vitesse de la voix : <strong id="rateVal">${S.settings.rate.toFixed(2)}</strong></span>
          <input type="range" id="rate" min="0.6" max="1.2" step="0.05" value="${S.settings.rate}">
        </label>
        <button class="btn ghost sm" data-say="${esc(course().voiceTest)}">${I.play}<span>Tester la voix</span></button>
        <label class="check"><input type="checkbox" id="showFr" ${S.settings.showFr ? "checked" : ""}><span>Afficher automatiquement la traduction des répliques</span></label>
      </section>

      <section class="panel">
        <h2 class="h3">Correcteur IA</h2>
        <p class="status ${AI.available ? "on" : ""}"><i></i>${AI.available ? "Connecté : corrections détaillées et conversation libre actives."
          : AI.serverOk ? "Réservé aux personnes connectées : connectez-vous ci-dessous pour l'activer."
          : "Indisponible pour le moment : l'appli fonctionne en mode guidé."}</p>
        <p class="status ${Speech.canListen ? "on" : ""}"><i></i>${Speech.canListen ? "Reconnaissance vocale disponible." : "Reconnaissance vocale indisponible : utilisez Chrome, Edge ou Safari."}</p>
      </section>

      ${Sync.enabled ? `<section class="panel" id="account"></section>` : ""}

      <section class="panel">
        <h2 class="h3">Vos données</h2>
        <p class="sub">${Sync.signedIn
          ? "Votre progression est enregistrée sur cet appareil et synchronisée avec votre compte."
          : "Votre progression est enregistrée dans ce navigateur, sur cet appareil uniquement."}</p>
        <button class="btn danger sm" id="reset">Effacer ma progression</button>
      </section>
    </section>`);

  $("#lvl").onchange = e => { L().profile.level = e.target.value; L().profile.updatedAt = Date.now(); L().today = null; save(); toast(`Niveau ${e.target.value} enregistré. Votre parcours a été mis à jour.`); };
  $$("input[name=acc]").forEach(r => r.onchange = () => { S.settings[S.lang === "es" ? "accentEs" : "accent"] = r.value; save(); });
  $("#rate").oninput = e => { S.settings.rate = +e.target.value; $("#rateVal").textContent = S.settings.rate.toFixed(2); save(); };
  $("#showFr").onchange = e => { S.settings.showFr = e.target.checked; save(); };
  if ($("#account")) bindAccount($("#account"), { onSignedIn: () => screenProfile() });
  $("#reset").onclick = () => {
    const where = Sync.signedIn ? " sur tous vos appareils connectés" : "";
    if (!confirm(`Effacer toute votre progression (niveau, série, vocabulaire)${where} ? Cette action est définitive.`)) return;
    const lang = S.lang;
    S = defaults();
    S.lang = lang;
    saveLocal();
    Sync.overwrite();
    go("");
    router();
  };
}

/* =========================================================
   Compte et synchronisation
   ========================================================= */
function syncText() {
  if (Sync.status === "syncing") return "Synchronisation en cours…";
  if (Sync.status === "offline") return "Hors ligne : la synchronisation reprendra automatiquement.";
  if (Sync.status === "error") return "La synchronisation a échoué. Elle sera retentée au prochain changement.";
  if (Sync.status === "ok" && Sync.lastSync) return "Synchronisé à " + new Date(Sync.lastSync).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  return "Synchronisé";
}
// Met à jour l'indicateur de synchronisation s'il est affiché
Sync.onChange(() => {
  const el = $("#syncStatus");
  if (!el) return;
  el.classList.toggle("on", Sync.status === "ok");
  el.classList.toggle("wait", Sync.status === "syncing");
  $("span", el).textContent = syncText();
});

/* Bloc de connexion : e-mail et mot de passe */
function bindAccount(el, { onSignedIn } = {}) {
  let email = "";

  function signedIn() {
    el.innerHTML = `
      <h2 class="h3">Compte</h2>
      <p>Connecté avec <strong>${esc(Sync.email)}</strong></p>
      <p class="status ${Sync.status === "ok" ? "on" : ""}" id="syncStatus"><i></i><span>${syncText()}</span></p>
      <div class="row-actions">
        <button class="btn ghost sm" id="syncNow">Synchroniser maintenant</button>
        <button class="btn ghost sm" id="signOut">Se déconnecter</button>
      </div>`;
    $("#syncNow", el).onclick = async () => { const changed = await Sync.pull(); if (changed) router(); };
    $("#signOut", el).onclick = async () => {
      if (!confirm("Se déconnecter ? Votre progression reste sur cet appareil, mais ne sera plus synchronisée.")) return;
      await Sync.signOut();
      toast("Déconnecté.");
      router();
    };
  }

  function form(msg = "", ok = false) {
    el.innerHTML = `
      <h2 class="h3">Compte</h2>
      <p class="sub">Connectez-vous pour retrouver votre progression sur tous vos appareils.</p>
      <form class="account-form" id="authForm" novalidate>
        <label class="field"><span>E-mail</span>
          <input type="email" name="email" autocomplete="email" required placeholder="votre@email.com" value="${esc(email)}">
        </label>
        <label class="field"><span>Mot de passe</span>
          <input type="password" name="password" autocomplete="current-password" required minlength="6" placeholder="6 caractères minimum">
        </label>
        <p class="form-msg ${ok ? "ok" : ""}" aria-live="polite">${esc(msg)}</p>
        <div class="row-actions">
          <button class="btn primary sm" type="submit" value="in">Se connecter</button>
          <button class="btn ghost sm" type="submit" value="up">Créer un compte</button>
        </div>
      </form>`;
    const f = $("#authForm", el);
    f.onsubmit = async e => {
      e.preventDefault();
      const mode = e.submitter ? e.submitter.value : "in";
      email = f.email.value.trim().toLowerCase();
      const password = f.password.value;
      if (!/^\S+@\S+\.\S+$/.test(email)) return form("Entrez une adresse e-mail valide.");
      if (password.length < 6) return form("Le mot de passe doit faire au moins 6 caractères.");
      $$("button", f).forEach(b => (b.disabled = true));
      try {
        if (mode === "up") {
          const ready = await Sync.signUp(email, password);
          if (!ready) return form("Compte créé. Ouvrez l'e-mail de confirmation et cliquez sur le lien, puis revenez ici pour vous connecter.", true);
          toast("Compte créé : votre progression est synchronisée.");
        } else {
          await Sync.signIn(email, password);
          toast("Connecté : votre progression est synchronisée.");
        }
        onSignedIn ? onSignedIn() : signedIn();
      } catch (err) {
        const m = String(err.message || "");
        form(/invalid login credentials/i.test(m) ? "E-mail ou mot de passe incorrect."
          : /not confirmed/i.test(m) ? "Votre adresse n'est pas encore confirmée : cliquez sur le lien reçu par e-mail."
          : /already registered|already exists/i.test(m) ? "Un compte existe déjà avec cet e-mail : utilisez « Se connecter »."
          : /signups? not allowed|disabled/i.test(m) ? "Les inscriptions sont fermées sur cette application."
          : /rate limit|too many/i.test(m) ? "Trop de tentatives : patientez quelques minutes."
          : "Connexion impossible. Vérifiez votre connexion Internet et réessayez.");
      }
    };
  }

  Sync.signedIn ? signedIn() : form();
}

/* ÉCRAN : connexion depuis l'accueil (nouvel appareil) */
function screenLogin() {
  if (!Sync.enabled) return go("home");
  if (Sync.signedIn) return go("home");
  render(`
    <section class="flow">
      <header class="flow-top"><button class="icon-btn" id="quit" aria-label="Retour">${I.close}</button></header>
      <div class="flow-body">
        <h2 class="question">Retrouver ma progression</h2>
        <section class="panel" id="account"></section>
      </div>
    </section>`, { focus: true });
  $("#quit").onclick = () => go("home");
  bindAccount($("#account"), {
    onSignedIn: () => {
      if (L().profile) return go("home");
      toast("Aucune progression sur ce compte pour l'instant : commençons par le test de niveau.");
      go("test");
    }
  });
}

/* ---------- Démarrage ---------- */
(async function boot() {
  Sync.init({ get: () => S, set: v => { S = migrateState(v); saveLocal(); } });
  // Quand une progression arrive d'un autre appareil, on rafraîchit les écrans « calmes »
  Sync.onRemoteChange = () => {
    const page = location.hash.replace(/^#\/?/, "").split("/")[0];
    if (["", "home", "review", "profile"].includes(page)) router();
  };
  const syncing = Sync.start();
  const [, quick] = await Promise.all([
    AI.check(),
    Promise.race([syncing.then(() => "done"), new Promise(r => setTimeout(() => r("slow"), 3500))])
  ]);
  router();
  // Connexion lente : on n'attend pas, on rafraîchit quand les données arrivent
  if (quick === "slow") syncing.then(changed => { if (changed) Sync.onRemoteChange(); });
})();
