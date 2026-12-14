/* =========================================================
   Parley — fonction serveur : le correcteur IA
   Elle tourne sur Vercel (pas dans le navigateur), ce qui garde
   ta clé Gemini secrète. L'appli l'appelle à l'adresse /api/chat.

   Variables d'environnement à définir dans Vercel :
   - GEMINI_API_KEY : ta clé (obligatoire)
   - GEMINI_MODEL   : un modèle précis (facultatif)
   ========================================================= */

// Modèles essayés dans l'ordre : si l'un est indisponible ou a
// atteint son quota gratuit, on passe au suivant.
// Les modèles « Flash-Lite » sont les plus rapides : parfaits pour une conversation.
const MODELS = [
  process.env.GEMINI_MODEL,
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
].filter(Boolean);

const LEVEL_STYLE = {
  A1: "very simple, common words and short present-tense sentences",
  A2: "simple everyday words and short sentences (present, simple past, near future)",
  B1: "common vocabulary in clear, natural sentences",
  B2: "natural language with some common idioms and expressions",
  C1: "rich, idiomatic language, as a native speaker would talk"
};

/* ---------- Langues enseignées ---------- */
const LANGUAGES = {
  en: {
    name: "English",
    variants: { "en-US": "American English", "en-GB": "British English" },
    mistakes: '"I am agree", "I have 20 years", "I am here since 2 years"',
    names: '"lion" for Lyon, "bored oh" for Bordeaux, "marcel" for Marseille, "true" for Troyes'
  },
  es: {
    name: "Spanish",
    variants: { "es-ES": "Spanish from Spain (Castilian; you may use vosotros)", "es-MX": "Latin American Spanish (Mexican; use ustedes, never vosotros)" },
    mistakes: '"soy cansado" instead of "estoy cansado", "tengo 20 años" is correct but "soy 20 años" is not, "la problema", "pienso de", wrong gender agreement, missing subjunctive after "quiero que" or "cuando" (future)',
    names: '"león" for Lyon, "tulús" for Toulouse, "nis" for Nice (Spanish names such as Burdeos or Marsella are also correct)'
  }
};
function languageOf(body) {
  const lang = LANGUAGES[body.lang] ? body.lang : "en";
  const L = LANGUAGES[lang];
  const variant = L.variants[body.variant] || Object.values(L.variants)[0];
  return { ...L, variant };
}

/* ---------- Comptes : seuls les utilisateurs connectés ont accès à l'IA ----------
   Ces deux valeurs sont publiques (les mêmes que dans js/config.js). */
const SUPABASE_URL = process.env.SUPABASE_URL || "https://vqchdnqnlqbuzrlvcokc.supabase.co";
const SUPABASE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY || "sb_publishable_VOJkSfSnANEI1Oe2Eq39BQ_mXFXG-Gz";
const verified = new Map(); // jeton déjà vérifié -> { id, until } (évite de redemander à chaque phrase)

async function currentUser(req) {
  const auth = String(req.headers.authorization || "");
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!token) return null;
  const hit = verified.get(token);
  if (hit && hit.until > Date.now()) return hit.id;
  try {
    // Supabase confirme que le jeton correspond à un compte valide
    const r = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(5000)
    });
    if (!r.ok) return null;
    const user = await r.json();
    if (!user || !user.id) return null;
    if (verified.size > 500) verified.clear();
    verified.set(token, { id: user.id, until: Date.now() + 5 * 60 * 1000 });
    return user.id;
  } catch {
    return null;
  }
}

/* ---------- Limite anti-abus : 40 requêtes / 5 min par compte ---------- */
const hits = new Map();
function tooMany(key, max = 40) {
  const now = Date.now();
  const list = (hits.get(key) || []).filter(t => now - t < 5 * 60 * 1000);
  list.push(now);
  hits.set(key, list);
  return list.length > max;
}

const clip = (s, n) => String(s ?? "").slice(0, n);

/* ---------- Point d'entrée ---------- */
export default async function handler(req, res) {
  // L'appli vérifie au démarrage si le correcteur est disponible
  if (req.method === "GET") {
    // Diagnostic : ouvre /api/chat?test=1 dans le navigateur pour tester chaque modèle
    if (String(req.url || "").includes("test=")) {
      const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "local";
      if (tooMany("diag:" + ip, 5)) return res.status(429).json({ error: "Diagnostic limité à 5 essais toutes les 5 minutes." });
      return res.status(200).json(await diagnose());
    }
    return res.status(200).json({ ok: Boolean(process.env.GEMINI_API_KEY) });
  }
  if (req.method !== "POST") return res.status(405).json({ error: "Méthode non autorisée." });
  if (!process.env.GEMINI_API_KEY) return res.status(503).json({ error: "La clé GEMINI_API_KEY n'est pas configurée." });

  const userId = await currentUser(req);
  if (!userId) return res.status(401).json({ error: "Connectez-vous pour utiliser le correcteur IA." });
  if (tooMany(userId)) return res.status(429).json({ error: "Trop de requêtes. Patientez quelques minutes." });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};
  const level = LEVEL_STYLE[body.level] ? body.level : "A2";

  try {
    if (body.mode === "placement") {
      const result = await askGemini(placementPrompt(languageOf(body)), placementContents(body.answers));
      return res.status(200).json(cleanPlacement(result));
    }
    if (body.mode === "roleplay" || body.mode === "free") {
      const system = conversationPrompt(body.mode, level, body.lesson, clip(body.topic, 200), languageOf(body));
      const result = await askGemini(system, conversationContents(body.history));
      return res.status(200).json(cleanTurn(result));
    }
    return res.status(400).json({ error: "Mode inconnu." });
  } catch (err) {
    console.error("[Parley] Erreur Gemini :", err.message); // visible dans Vercel > Logs
    return res.status(502).json({ error: "Le correcteur IA n'a pas répondu.", detail: String(err.message).replace(/AIza[\w-]+/g, "XXX").slice(0, 300) });  }
}

/* ---------- Consignes données à l'IA ---------- */
function conversationPrompt(mode, level, lesson, topic, T) {
  const situation = mode === "roleplay" && lesson
    ? `ROLE-PLAY
- Situation (in French): ${clip(lesson.scenario, 300)}
- You play: ${clip(lesson.ai, 150)}
- The learner plays: ${clip(lesson.user, 150)}
- The learner's goal: ${clip(lesson.goal, 300)}
- Today's vocabulary (use some of it naturally): ${(lesson.words || []).slice(0, 8).map(w => clip(w, 40)).join(", ")}
Stay in character the whole time.`
    : `FREE CONVERSATION about: ${topic || "anything the learner wants"}.
You are a warm, curious conversation partner. Ask about the learner's own life and opinions.`;

  return `You are the speaking partner in "Parley", an app where French speakers practise SPOKEN ${T.name}.
Language: ${T.variant}. Always speak this variety.
Learner level: ${level} (CEFR). Speak using ${LEVEL_STYLE[level]}.

${situation}

RULES
1. Reply in ${T.name} with 1 to 3 short sentences (40 words max). Always end with a question or a prompt so the learner keeps talking.
2. Learner messages are speech-to-text transcripts. Ignore capital letters, punctuation, filler words (um, uh) and obvious speech-recognition errors (homophones such as "there/their", "to/too"). Never correct those.
   French names (cities, people, brands, dishes) are often turned into ${T.name} words by the speech recognition, for example ${T.names}. Understand them from context, write them correctly in your reply, and never count them as mistakes.
3. Check ONLY the learner's LAST message for real mistakes: grammar, wrong word, wrong tense, French-style phrasing (for example ${T.mistakes}).
   - For A1 and A2: only correct mistakes that change the meaning or are very common. Do not correct small style issues.
   - For B2 and C1: also correct clearly unnatural phrasing.
4. If the learner speaks French or mixes French and ${T.name}, reply in ${T.name} and put the full ${T.name} version in "correction".
5. Explanations are in French, simple and friendly, addressed with "vous", 25 words maximum.
6. If the last user message is between parentheses, it is an app instruction, not the learner speaking: set "correction" to null.
7. Set "done" to true when the learner has reached the goal${mode === "roleplay" ? "" : " or the conversation comes to a natural end"}.

Answer ONLY with this JSON object:
{
  "reply": "your answer in ${T.name}",
  "reply_fr": "French translation of your answer",
  "correction": null OR { "original": "the learner's sentence", "corrected": "the same sentence with the smallest possible fix", "explanation": "why, in French" },
  "tip": null OR "a more natural way to say it, only if the sentence was correct and the learner is B1 or above",
  "suggestions": ["a short answer the learner could give next", "another possible answer"],
  "done": false
}`;
}

function placementPrompt(T) {
  return `You are a CEFR ${T.name} speaking examiner. A French speaker answered 3 speaking prompts.
The answers are speech-to-text transcripts: ignore punctuation and capital letters. An empty answer means the learner did not answer.
Estimate the level from vocabulary range, grammar accuracy, sentence complexity and length.

Answer ONLY with this JSON object:
{
  "level": "A1" | "A2" | "B1" | "B2" | "C1",
  "score": number from 0 to 100 (A1 about 10, A2 about 35, B1 about 55, B2 about 75, C1 about 92),
  "feedback": "two encouraging sentences in French, using vous",
  "strengths": ["up to 2 short points in French"],
  "improve": ["up to 2 short points in French, each with an example in ${T.name}"]
}`;
}

/* ---------- Mise en forme des messages ---------- */
function conversationContents(history) {
  const list = Array.isArray(history) ? history.slice(-16) : [];
  const contents = [];
  for (const m of list) {
    const role = m && m.role === "assistant" ? "model" : "user";
    const text = clip(m && m.text, 600).trim();
    if (!text) continue;
    const last = contents[contents.length - 1];
    if (last && last.role === role) last.parts[0].text += "\n" + text; // Gemini veut des rôles alternés
    else contents.push({ role, parts: [{ text }] });
  }
  if (!contents.length || contents[0].role !== "user") {
    contents.unshift({ role: "user", parts: [{ text: "(Start the conversation: greet the learner and ask a first question.)" }] });
  }
  return contents;
}

function placementContents(answers) {
  const list = Array.isArray(answers) ? answers.slice(0, 3) : [];
  const text = list.map((a, i) =>
    `Prompt ${i + 1}: ${clip(a && a.prompt, 200)}\nAnswer ${i + 1}: ${clip(a && a.transcript, 1500) || "(no answer)"}`
  ).join("\n\n");
  return [{ role: "user", parts: [{ text: text || "(no answers)" }] }];
}

/* ---------- Appel à Gemini ---------- */
async function askGemini(system, contents) {
  let lastError;
  for (const model of MODELS) {
    // 1er essai avec une réflexion courte (réponses plus rapides) ;
    // si le modèle ne connaît pas ce réglage, 2e essai sans.
    for (const quick of [true, false]) {
      const t0 = Date.now();
      const generationConfig = { temperature: 0.7, maxOutputTokens: 2048, responseMimeType: "application/json" };
      if (quick) generationConfig.thinkingConfig = { thinkingLevel: "low" };
      let r;
      try {
        r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
          body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents, generationConfig }),
          signal: AbortSignal.timeout(12000) // au-delà de 12 s, on passe au modèle suivant
        });
      } catch (err) {
        lastError = new Error(`${model} → ${err.name === "TimeoutError" ? "trop lent (12 s)" : err.message}`);
        console.warn("[Parley]", lastError.message);
        break;
      }
      if (!r.ok) {
        const detail = (await r.text()).slice(0, 300);
        lastError = new Error(`${model} → ${r.status} ${detail}`);
        if (/API key not valid|API_KEY_INVALID|PERMISSION_DENIED/i.test(detail)) throw lastError; // clé fausse
        if (quick && r.status === 400 && /thinking/i.test(detail)) continue; // réglage inconnu : on réessaie sans
        console.warn("[Parley]", lastError.message);
        break; // modèle introuvable ou quota atteint : modèle suivant
      }
      try {
        const data = await r.json();
        const parts = data?.candidates?.[0]?.content?.parts || [];
        const result = parseJSON(parts.filter(p => !p.thought).map(p => p.text || "").join(""));
        console.log(`[Parley] ${model} a répondu en ${Date.now() - t0} ms`); // visible dans Vercel > Logs
        return result;
      } catch (err) {
        lastError = err;
        break;
      }
    }
  }
  throw lastError || new Error("Aucun modèle disponible");
}

/* ---------- Diagnostic ---------- */
async function diagnose() {
  if (!process.env.GEMINI_API_KEY) return { cle: "absente" };
  const results = await Promise.all(MODELS.map(async model => {
    const t0 = Date.now();
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: 'Reply only with {"ok":true}' }] }],
          generationConfig: { responseMimeType: "application/json", thinkingConfig: { thinkingLevel: "low" } }
        }),
        signal: AbortSignal.timeout(20000)
      });
      const text = await r.text();
      return {
        modele: model, statut: r.status, duree_ms: Date.now() - t0,
        detail: r.ok ? "OK" : text.replace(/AIza[\w-]+/g, "XXX").replace(/\s+/g, " ").slice(0, 250)
      };
    } catch (err) {
      return { modele: model, statut: "échec", duree_ms: Date.now() - t0, detail: err.name === "TimeoutError" ? "pas de réponse en 20 s" : err.message };
    }
  }));
  return { cle: "présente", node: process.version, resultats: results };
}

function parseJSON(text) {
  const cleaned = String(text).replace(/```json|```/g, "");
  const start = cleaned.indexOf("{"), end = cleaned.lastIndexOf("}");
  if (start < 0 || end < start) throw new Error("Réponse illisible : " + cleaned.slice(0, 120));
  return JSON.parse(cleaned.slice(start, end + 1));
}

/* ---------- Vérification des réponses avant de les renvoyer ---------- */
function cleanTurn(r) {
  if (!r || !r.reply) throw new Error("Réponse sans 'reply'");
  const c = r.correction;
  return {
    reply: clip(r.reply, 600),
    reply_fr: clip(r.reply_fr, 600),
    correction: c && c.corrected ? {
      original: clip(c.original, 600),
      corrected: clip(c.corrected, 600),
      explanation: clip(c.explanation, 300)
    } : null,
    tip: r.tip ? clip(r.tip, 300) : null,
    suggestions: Array.isArray(r.suggestions) ? r.suggestions.slice(0, 3).map(s => clip(s, 200)) : [],
    done: Boolean(r.done)
  };
}

function cleanPlacement(r) {
  const levels = ["A1", "A2", "B1", "B2", "C1"];
  return {
    level: levels.includes(r && r.level) ? r.level : null,
    score: Math.max(0, Math.min(100, Number(r && r.score) || 0)),
    feedback: clip(r && r.feedback, 500),
    strengths: Array.isArray(r && r.strengths) ? r.strengths.slice(0, 2).map(s => clip(s, 200)) : [],
    improve: Array.isArray(r && r.improve) ? r.improve.slice(0, 2).map(s => clip(s, 200)) : []
  };
}
