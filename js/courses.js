/* =========================================================
   Parley — les langues proposées
   Chaque langue regroupe son contenu (data.js, data-es.js…)
   et ce qui lui est propre : voix, accents, exemple d'accueil.
   Pour ajouter une langue : créer data-xx.js sur le modèle de
   data-es.js, puis ajouter un bloc ici.
   ========================================================= */

const COURSES = {
  en: {
    name: "Anglais",
    inLang: "en anglais",
    flag: "🇬🇧",
    lessons: LESSONS,
    placement: PLACEMENT,
    topics: FREE_TOPICS,
    variants: [{ code: "en-US", label: "Américain" }, { code: "en-GB", label: "Britannique" }],
    voiceTest: "Hello! This is how I sound. Let's practise together.",
    endLine: { text: "Great job! That's the end of our conversation.", fr: "Bravo ! C'est la fin de notre conversation." },
    // Mots qui montrent des phrases construites (pour estimer le niveau sans IA)
    linkers: ["because", "but", "although", "however", "which", "would", "if", "when", "so", "while", "actually", "think", "since", "though", "whereas", "moreover", "instead", "unless"],
    specimen: {
      ai: "So, what do you think about working from home?",
      me: "I am agree, it's more easy for me.",
      fix: "I <mark>agree</mark>, it's <mark>easier</mark> for me.",
      why: "« Agree » est un verbe : pas de « am ». Et « easy » devient « easier » au comparatif."
    }
  },
  es: {
    name: "Espagnol",
    inLang: "en espagnol",
    flag: "🇪🇸",
    lessons: LESSONS_ES,
    placement: PLACEMENT_ES,
    topics: FREE_TOPICS_ES,
    variants: [{ code: "es-ES", label: "Espagne" }, { code: "es-MX", label: "Amérique latine" }],
    voiceTest: "¡Hola! Así suena mi voz. ¡Vamos a practicar juntos!",
    endLine: { text: "¡Muy bien! Aquí termina nuestra conversación.", fr: "Très bien ! Notre conversation s'arrête ici." },
    linkers: ["porque", "pero", "aunque", "embargo", "cuando", "si", "entonces", "mientras", "creo", "pienso", "cual", "ademas", "tambien", "sino", "ojala", "hubiera", "seria", "quizas"],
    specimen: {
      ai: "¿Qué tal tu fin de semana?",
      me: "Fue genial, pero yo soy muy cansado.",
      fix: "Fue genial, pero <mark>estoy</mark> muy cansado.",
      why: "Pour un état passager (fatigue, humeur), on utilise « estar » : estoy cansado."
    }
  }
};
