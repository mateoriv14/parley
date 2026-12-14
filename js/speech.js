/* =========================================================
   Parley — voix : synthèse (l'appli parle) et reconnaissance
   (l'appli vous écoute), plus la note de prononciation.
   Utilise les API vocales intégrées au navigateur : gratuites,
   rien à installer. Meilleur support : Chrome, Edge, Safari.
   ========================================================= */

const Speech = (() => {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canListen = !!Recognition;
  const canSpeak = "speechSynthesis" in window;
  const isAndroid = /Android/i.test(navigator.userAgent);

  let voices = [];
  function loadVoices() { if (canSpeak) voices = speechSynthesis.getVoices(); }
  if (canSpeak) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }

  function pickVoice(lang) {
    const list = voices.filter(v => v.lang && v.lang.replace("_", "-").toLowerCase().startsWith(lang.toLowerCase()));
    const prefs = ["Natural", "Neural", "Google", "Samantha", "Daniel", "Serena", "Aria", "Jenny", "Libby", "Sonia",
                   "Mónica", "Monica", "Jorge", "Paulina", "Juan", "Elvira", "Dalia", "Marisol"];
    for (const p of prefs) { const v = list.find(v => v.name.includes(p)); if (v) return v; }
    // Sinon : n'importe quelle voix de la même langue (ex. espagnol du Mexique si celui d'Espagne manque)
    const base = lang.slice(0, 2).toLowerCase();
    return list[0] || voices.find(v => v.lang && v.lang.toLowerCase().startsWith(base)) || null;
  }

  /* Faire parler l'appli. Renvoie une promesse résolue à la fin. */
  function speak(text, { lang = "en-US", rate = 1 } = {}) {
    return new Promise(resolve => {
      if (!canSpeak || !text) return resolve();
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.rate = rate;
      const v = pickVoice(lang);
      if (v) u.voice = v;
      u.onend = u.onerror = () => resolve();
      speechSynthesis.speak(u);
      // Sécurité : certains navigateurs n'envoient jamais "onend"
      setTimeout(resolve, Math.max(4000, text.length * 120 / rate));
    });
  }
  function stopSpeaking() { if (canSpeak) speechSynthesis.cancel(); }

  /* Écouter l'utilisateur.
     listen({ onInterim }) renvoie un contrôleur { stop(), result: Promise }
     result -> { transcript, alternatives[] } */
  function listen({ lang = "en-US", onInterim, maxSeconds = 60 } = {}) {
    if (!canListen) return { stop() {}, result: Promise.reject(new Error("unsupported")) };
    stopSpeaking();
    const rec = new Recognition();
    rec.lang = lang;
    rec.interimResults = true;
    rec.maxAlternatives = 3;
    rec.continuous = !isAndroid; // Android répète les résultats en mode continu

    let finals = [];          // textes finalisés
    let alts = [];            // alternatives du dernier segment
    let interim = "";
    let stopped = false;
    let timer;

    const result = new Promise((resolve, reject) => {
      rec.onresult = e => {
        interim = "";
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const r = e.results[i];
          if (r.isFinal) {
            finals[i] = r[0].transcript.trim();
            alts = Array.from(r).map(a => a.transcript.trim());
          } else {
            interim += r[0].transcript;
          }
        }
        if (onInterim) onInterim((finals.filter(Boolean).join(" ") + " " + interim).trim());
      };
      rec.onerror = e => {
        clearTimeout(timer);
        if (e.error === "no-speech" || e.error === "aborted") return; // géré dans onend
        reject(new Error(e.error));
      };
      rec.onend = () => {
        clearTimeout(timer);
        const transcript = (finals.filter(Boolean).join(" ") + " " + interim).trim();
        const alternatives = alts.length && finals.filter(Boolean).length <= 1 ? alts : [transcript];
        resolve({ transcript, alternatives });
      };
    });

    try { rec.start(); } catch (e) { /* déjà démarré */ }
    timer = setTimeout(() => { try { rec.stop(); } catch (e) {} }, maxSeconds * 1000);

    return {
      stop() { stopped = true; try { rec.stop(); } catch (e) {} },
      abort() { try { rec.abort(); } catch (e) {} },
      result
    };
  }

  /* ---------- Note de prononciation ----------
     Compare ce qui a été reconnu à la phrase attendue, mot à mot. */
  const CONTRACTIONS = {
    "i'm": "i am", "you're": "you are", "he's": "he is", "she's": "she is", "it's": "it is", "we're": "we are", "they're": "they are",
    "i've": "i have", "you've": "you have", "we've": "we have", "they've": "they have", "i'd": "i would", "you'd": "you would",
    "i'll": "i will", "you'll": "you will", "we'll": "we will", "that's": "that is", "what's": "what is", "there's": "there is",
    "let's": "let us", "don't": "do not", "doesn't": "does not", "didn't": "did not", "can't": "cannot", "won't": "will not",
    "isn't": "is not", "aren't": "are not", "wasn't": "was not", "haven't": "have not", "hasn't": "has not", "couldn't": "could not",
    "wouldn't": "would not", "shouldn't": "should not", "how's": "how is", "where's": "where is", "who's": "who is"
  };
  function normalize(text) {
    return (text || "")
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // accents ignorés : « está » = « esta »
      .replace(/[’‘]/g, "'")
      .replace(/[^a-z0-9'\s-]/g, " ")
      .replace(/-/g, " ")
      .split(/\s+/)
      .filter(Boolean)
      .flatMap(w => (CONTRACTIONS[w] || w).split(" "));
  }

  // Alignement par plus longue sous-séquence commune (tolère les mots en plus)
  function align(target, said) {
    const n = target.length, m = said.length;
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--)
      for (let j = m - 1; j >= 0; j--)
        dp[i][j] = close(target[i], said[j]) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const matched = new Array(n).fill(false);
    let i = 0, j = 0;
    while (i < n && j < m) {
      if (close(target[i], said[j])) { matched[i] = true; i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
      else j++;
    }
    return matched;
  }
  // Mots "proches" : identiques, ou une seule lettre de différence pour les mots longs
  function close(a, b) {
    if (a === b) return true;
    if (a.length < 5 || Math.abs(a.length - b.length) > 1) return false;
    // distance d'édition <= 1
    let i = 0, j = 0, diff = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++diff > 1) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else { i++; j++; }
    }
    return diff + (a.length - i) + (b.length - j) <= 1;
  }

  /* score(target, alternatives) -> { score 0..100, words: [{w, ok}] } */
  function score(target, alternatives) {
    const displayWords = target.split(/\s+/).filter(Boolean);
    let best = { score: 0, words: displayWords.map(w => ({ w, ok: false })) };
    for (const said of alternatives || []) {
      const s = normalize(said);
      // On évalue chaque mot affiché via sa forme normalisée
      const parts = displayWords.map(w => normalize(w));
      const flat = parts.flat();
      const matched = align(flat, s);
      let k = 0;
      const words = displayWords.map((w, idx) => {
        const len = parts[idx].length || 1;
        const ok = parts[idx].length === 0 ? true : matched.slice(k, k + len).every(Boolean);
        k += parts[idx].length;
        return { w, ok };
      });
      const sc = flat.length ? Math.round(matched.filter(Boolean).length / flat.length * 100) : 0;
      if (sc > best.score) best = { score: sc, words };
    }
    return best;
  }

  return { canListen, canSpeak, speak, stopSpeaking, listen, score, normalize };
})();
