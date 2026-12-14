/* =========================================================
   Parley — connexion au correcteur IA
   L'appli appelle /api/chat (la fonction serveur dans /api).
   Si elle n'est pas disponible (site ouvert en local, clé absente,
   quota atteint), l'appli passe en mode hors ligne : dialogues
   guidés et correction par comparaison.
   ========================================================= */

const AI = (() => {
  let available = null; // null = pas encore testé

  async function check() {
    if (location.protocol === "file:") return (available = false);
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 4000);
      const r = await fetch("/api/chat", { signal: ctrl.signal });
      clearTimeout(t);
      const data = await r.json();
      available = !!data.ok;
    } catch (e) {
      available = false;
    }
    return available;
  }

  async function call(payload) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 25000);
    try {
      const token = await Sync.token(); // prouve au serveur qu'on est connecté
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + (token || "") },
        body: JSON.stringify(payload),
        signal: ctrl.signal
      });
      const data = await r.json().catch(() => ({}));
            if (!r.ok) {
        console.warn("[Parley] Le correcteur IA a renvoyé une erreur :", r.status, data);
        throw new Error(data.error || "Erreur " + r.status);
      }
      return data;
    } finally {
      clearTimeout(t);
    }
  }

  /* Tour de jeu de rôle ou de conversation libre.
     history : [{ role: "user" | "assistant", text }] */
  function chat({ mode, level, lesson, topic, history, lang = "en", variant }) {
    const ctx = lesson ? {
      title: lesson.title, scenario: lesson.scenario, ai: lesson.role.ai, user: lesson.role.user,
      goal: lesson.role.goal, words: lesson.words.map(w => w[0])
    } : null;
    return call({ mode, level, lesson: ctx, topic, history: history.slice(-16), lang, variant });
  }

  /* Évaluation orale du test de niveau */
  function evaluate({ answers, lang = "en", variant }) {
    return call({ mode: "placement", answers, lang, variant });
  }

  return {
    check, chat, evaluate,
    // Le correcteur est utilisable : serveur prêt ET utilisateur connecté
    get available() { return !!available && Sync.signedIn; },
    // Le serveur est prêt (même si l'utilisateur n'est pas connecté)
    get serverOk() { return !!available; }
  };
})();
