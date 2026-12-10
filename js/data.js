/* =========================================================
   Parley — contenu pédagogique
   - LEVELS : niveaux CECRL
   - PLACEMENT : test de niveau (QCM + oral)
   - LESSONS : 24 leçons de conversation, 3 paliers
   Pour ajouter une leçon : copie un bloc { ... } et modifie-le.
   ========================================================= */

const LEVELS = {
  A1: { name: "Débutant", band: "beginner", desc: "Vous comprenez des mots et des phrases très simples." },
  A2: { name: "Élémentaire", band: "beginner", desc: "Vous gérez les échanges courants : vous présenter, commander, demander votre chemin." },
  B1: { name: "Intermédiaire", band: "intermediate", desc: "Vous vous débrouillez en voyage et pouvez raconter une expérience." },
  B2: { name: "Intermédiaire avancé", band: "advanced", desc: "Vous argumentez et suivez une conversation naturelle sans trop d'effort." },
  C1: { name: "Avancé", band: "advanced", desc: "Vous vous exprimez avec aisance, y compris dans un cadre professionnel." }
};

const BANDS = {
  beginner: "Les bases de la conversation",
  intermediate: "Se débrouiller partout",
  advanced: "Parler avec aisance"
};

/* ---------- Test de niveau ---------- */
const PLACEMENT = {
  questions: [
    { lvl: "A1", q: "« Hello! How are you? » — Que répondez-vous ?", options: ["I'm fine, thanks. And you?", "I'm 25 years old.", "My name is fine.", "Yes, I am."], a: 0 },
    { lvl: "A1", q: "Complétez : « I ___ from France. »", options: ["is", "am", "are", "be"], a: 1 },
    { lvl: "A2", q: "Au café, le serveur dit : « For here or to go? » Il vous demande…", options: ["si vous voulez payer", "si vous mangez sur place ou à emporter", "où sont les toilettes", "si vous avez réservé"], a: 1 },
    { lvl: "A2", audio: "Could you tell me where the train station is, please?", q: "Écoutez. Que veut la personne ?", options: ["Acheter un billet", "Savoir où est la gare", "Prendre un taxi", "Connaître l'heure du train"], a: 1 },
    { lvl: "A2", q: "Complétez : « Yesterday I ___ to the cinema with my sister. »", options: ["go", "goes", "went", "going"], a: 2 },
    { lvl: "B1", q: "« I'm looking forward to seeing you. » signifie :", options: ["Je vous cherche.", "J'ai hâte de vous voir.", "Je vous vois devant moi.", "Je regarde vers vous."], a: 1 },
    { lvl: "B1", q: "Un ami vous dit : « I've just lost my job. » La réponse la plus naturelle :", options: ["Congratulations!", "Oh no, I'm so sorry to hear that.", "That's a good idea.", "You're welcome."], a: 1 },
    { lvl: "B1", audio: "I'd love to come, but I've already made plans for Saturday. Maybe next time?", q: "Écoutez. La personne…", options: ["accepte l'invitation", "refuse poliment", "propose samedi", "demande l'adresse"], a: 1 },
    { lvl: "B2", q: "« Let's touch base next week. » veut dire :", options: ["Faisons du sport la semaine prochaine.", "Reprenons contact la semaine prochaine.", "Allons à la base la semaine prochaine.", "Annulons la semaine prochaine."], a: 1 },
    { lvl: "B2", q: "Complétez : « If I ___ about the traffic, I would have left earlier. »", options: ["knew", "had known", "would know", "have known"], a: 1 },
    { lvl: "C1", q: "« That's a tall order. » signifie :", options: ["C'est une grande commande.", "C'est beaucoup demander.", "C'est une personne grande.", "C'est un ordre officiel."], a: 1 },
    { lvl: "C1", q: "Le mot le plus juste : « Her argument was so ___ that nobody could disagree. »", options: ["compelling", "compulsive", "complacent", "complimentary"], a: 0 }
  ],
  speaking: [
    { prompt: "Introduce yourself: your name, where you live and what you do.", fr: "Présentez-vous : prénom, ville, activité.", seconds: 40 },
    { prompt: "Describe your last holiday or a trip you remember well.", fr: "Racontez vos dernières vacances ou un voyage marquant.", seconds: 50 },
    { prompt: "Is social media good or bad for people? Explain your opinion.", fr: "Les réseaux sociaux : bons ou mauvais ? Donnez votre avis.", seconds: 60 }
  ]
};

/* ---------- Leçons ----------
   words   : [anglais, français, exemple]
   phrases : [anglais, français]
   role    : jeu de rôle avec l'IA
   script  : dialogue de secours quand l'IA n'est pas disponible
*/
const LESSONS = {
  beginner: [
    {
      id: "b1", icon: "👋", title: "Introducing yourself", fr: "Se présenter",
      scenario: "Vous rencontrez quelqu'un lors d'une soirée et faites connaissance.",
      words: [["neighbour", "voisin", "My neighbour is very friendly."], ["job", "travail", "I like my job."], ["hometown", "ville natale", "My hometown is Lyon."], ["hobby", "loisir", "My hobby is cooking."], ["to live", "habiter", "I live in Paris."], ["nice to meet you", "enchanté", "Hi, I'm Tom. Nice to meet you!"]],
      phrases: [["Nice to meet you!", "Enchanté(e) !"], ["What do you do?", "Que faites-vous dans la vie ?"], ["Where are you from?", "D'où venez-vous ?"], ["I'm a student.", "Je suis étudiant(e)."]],
      role: { ai: "a friendly guest at a party", user: "another guest", goal: "Say your name, where you live and what you do, then ask one question back.", opening: "Hi! I don't think we've met. I'm Sam. What's your name?" },
      script: [
        { ai: "Hi! I don't think we've met. I'm Sam. What's your name?", fr: "Salut ! On ne s'est pas encore rencontrés. Je suis Sam. Comment tu t'appelles ?", replies: ["Hi Sam, my name is Julie. Nice to meet you!", "Hello, I'm Marc. Nice to meet you."] },
        { ai: "Nice to meet you too! Where are you from?", fr: "Enchanté aussi ! D'où viens-tu ?", replies: ["I'm from France. I live in Paris.", "I'm French. I live in Lyon."] },
        { ai: "Oh, cool! And what do you do?", fr: "Cool ! Et que fais-tu dans la vie ?", replies: ["I'm a student. I study business.", "I work in a bank."] },
        { ai: "Interesting! What do you like doing in your free time?", fr: "Intéressant ! Qu'aimes-tu faire pendant ton temps libre ?", replies: ["I like cooking and watching movies.", "I love sport. I play football."] }
      ]
    },
    {
      id: "b2", icon: "☕", title: "At the café", fr: "Commander au café",
      scenario: "Vous commandez une boisson et quelque chose à manger dans un café à Londres.",
      words: [["to order", "commander", "I'd like to order, please."], ["medium", "moyen", "A medium latte, please."], ["to go", "à emporter", "A coffee to go, please."], ["receipt", "ticket de caisse", "Can I have the receipt?"], ["muffin", "muffin", "A blueberry muffin, please."], ["card", "carte bancaire", "Can I pay by card?"]],
      phrases: [["Can I have a coffee, please?", "Je peux avoir un café, s'il vous plaît ?"], ["For here, please.", "Sur place, s'il vous plaît."], ["How much is it?", "C'est combien ?"], ["Can I pay by card?", "Je peux payer par carte ?"]],
      role: { ai: "a barista in a London coffee shop", user: "a customer", goal: "Order a drink and a snack, say if it's for here or to go, and pay.", opening: "Hi there! What can I get for you today?" },
      script: [
        { ai: "Hi there! What can I get for you today?", fr: "Bonjour ! Qu'est-ce que je vous sers aujourd'hui ?", replies: ["Can I have a medium latte, please?", "I'd like a cappuccino, please."] },
        { ai: "Sure! Anything to eat with that?", fr: "Bien sûr ! Quelque chose à manger avec ?", replies: ["Yes, a blueberry muffin, please.", "No, thank you."] },
        { ai: "Is that for here or to go?", fr: "C'est sur place ou à emporter ?", replies: ["For here, please.", "To go, please."] },
        { ai: "That's six pounds fifty. How would you like to pay?", fr: "Ça fait 6,50 £. Comment souhaitez-vous payer ?", replies: ["Can I pay by card?", "By card, please."] }
      ]
    },
    {
      id: "b3", icon: "🧭", title: "Asking for directions", fr: "Demander son chemin",
      scenario: "Vous êtes perdu dans une ville et cherchez la gare.",
      words: [["straight on", "tout droit", "Go straight on for two minutes."], ["turn left", "tourner à gauche", "Turn left at the bank."], ["corner", "coin", "It's on the corner."], ["next to", "à côté de", "It's next to the museum."], ["far", "loin", "Is it far from here?"], ["crossroads", "carrefour", "Turn right at the crossroads."]],
      phrases: [["Excuse me, where is the station?", "Excusez-moi, où est la gare ?"], ["Is it far from here?", "C'est loin d'ici ?"], ["Can you show me on the map?", "Pouvez-vous me montrer sur la carte ?"], ["Thank you for your help!", "Merci pour votre aide !"]],
      role: { ai: "a local person in the street", user: "a lost tourist", goal: "Ask how to get to the train station, check if it's far, and thank the person.", opening: "Hi, you look a bit lost. Can I help you?" },
      script: [
        { ai: "Hi, you look a bit lost. Can I help you?", fr: "Bonjour, vous avez l'air un peu perdu. Je peux vous aider ?", replies: ["Yes, please. Where is the train station?", "Excuse me, I'm looking for the station."] },
        { ai: "Go straight on, then turn left at the bank.", fr: "Allez tout droit, puis tournez à gauche à la banque.", replies: ["Is it far from here?", "Okay, straight on and left at the bank."] },
        { ai: "No, it's about five minutes on foot.", fr: "Non, c'est à environ cinq minutes à pied.", replies: ["Great. Is there a café near the station?", "Perfect, thank you."] },
        { ai: "Yes, there's a nice café next to it. Have a good day!", fr: "Oui, il y a un bon café juste à côté. Bonne journée !", replies: ["Thank you for your help! Have a good day.", "Thanks a lot, bye!"] }
      ]
    },
    {
      id: "b4", icon: "👕", title: "Shopping for clothes", fr: "Acheter des vêtements",
      scenario: "Vous cherchez un pull dans un magasin de vêtements.",
      words: [["size", "taille", "What size are you?"], ["to try on", "essayer", "Can I try it on?"], ["fitting room", "cabine d'essayage", "The fitting room is over there."], ["too small", "trop petit", "It's too small for me."], ["cheaper", "moins cher", "Do you have something cheaper?"], ["sale", "soldes", "This jumper is on sale."]],
      phrases: [["I'm looking for a jumper.", "Je cherche un pull."], ["Can I try it on?", "Je peux l'essayer ?"], ["Do you have it in medium?", "Vous l'avez en M ?"], ["I'll take it.", "Je le prends."]],
      role: { ai: "a shop assistant in a clothes shop", user: "a customer", goal: "Ask for a jumper in your size and colour, try it on, and decide to buy it or not.", opening: "Hello! Are you looking for anything in particular?" },
      script: [
        { ai: "Hello! Are you looking for anything in particular?", fr: "Bonjour ! Vous cherchez quelque chose en particulier ?", replies: ["Yes, I'm looking for a jumper.", "I'm looking for a blue jumper."] },
        { ai: "We have these ones. What size are you?", fr: "Nous avons ceux-ci. Quelle est votre taille ?", replies: ["I'm a medium.", "Do you have it in medium?"] },
        { ai: "Here you are. Would you like to try it on?", fr: "Voilà. Voulez-vous l'essayer ?", replies: ["Yes, please. Where is the fitting room?", "Yes, can I try it on?"] },
        { ai: "How is it? Does it fit?", fr: "Alors ? Il vous va ?", replies: ["It's perfect. I'll take it.", "It's too small. Do you have a large?"] }
      ]
    },
    {
      id: "b5", icon: "⏰", title: "Your daily routine", fr: "Votre routine",
      scenario: "Un collègue anglais vous pose des questions sur votre journée type.",
      words: [["to wake up", "se réveiller", "I wake up at seven."], ["breakfast", "petit-déjeuner", "I have breakfast at home."], ["to commute", "faire le trajet", "I commute by train."], ["usually", "d'habitude", "I usually work until six."], ["lunch break", "pause déjeuner", "My lunch break is at one."], ["to go to bed", "se coucher", "I go to bed at eleven."]],
      phrases: [["I usually wake up at seven.", "Je me réveille d'habitude à sept heures."], ["I go to work by bus.", "Je vais au travail en bus."], ["In the evening, I relax.", "Le soir, je me détends."], ["What about you?", "Et toi ?"]],
      role: { ai: "a new colleague from England", user: "yourself", goal: "Describe your typical day (morning, work, evening) using 'usually' and 'then'.", opening: "So, tell me, what does a normal day look like for you?" },
      script: [
        { ai: "So, tell me, what does a normal day look like for you?", fr: "Alors, dis-moi, à quoi ressemble une journée normale pour toi ?", replies: ["I usually wake up at seven and have breakfast.", "I wake up early, at six thirty."] },
        { ai: "And how do you get to work?", fr: "Et comment vas-tu au travail ?", replies: ["I go to work by bus. It takes thirty minutes.", "I commute by train."] },
        { ai: "What do you do for lunch?", fr: "Que fais-tu pour le déjeuner ?", replies: ["I have lunch with my colleagues at one.", "I usually eat a sandwich at my desk."] },
        { ai: "And in the evening?", fr: "Et le soir ?", replies: ["In the evening, I cook and watch a series.", "I relax and go to bed at eleven. What about you?"] }
      ]
    },
    {
      id: "b6", icon: "🍽️", title: "At the restaurant", fr: "Au restaurant",
      scenario: "Vous dînez dans un restaurant et commandez un repas complet.",
      words: [["table for two", "table pour deux", "A table for two, please."], ["menu", "carte", "Can I see the menu?"], ["starter", "entrée", "I'll have the soup as a starter."], ["main course", "plat principal", "For the main course, the chicken."], ["dessert", "dessert", "No dessert, thank you."], ["the bill", "l'addition", "Can we have the bill, please?"]],
      phrases: [["A table for two, please.", "Une table pour deux, s'il vous plaît."], ["I'll have the chicken, please.", "Je vais prendre le poulet, s'il vous plaît."], ["Could I have some water?", "Pourrais-je avoir de l'eau ?"], ["Can we have the bill, please?", "L'addition, s'il vous plaît."]],
      role: { ai: "a waiter in a restaurant", user: "a customer", goal: "Ask for a table, order a main course and a drink, then ask for the bill.", opening: "Good evening! Welcome. Do you have a reservation?" },
      script: [
        { ai: "Good evening! Welcome. Do you have a reservation?", fr: "Bonsoir ! Bienvenue. Avez-vous réservé ?", replies: ["No, we don't. A table for two, please.", "Yes, a table for two under the name Martin."] },
        { ai: "Perfect, follow me. Are you ready to order?", fr: "Parfait, suivez-moi. Vous êtes prêts à commander ?", replies: ["Yes, I'll have the chicken, please.", "Yes, the fish for me, please."] },
        { ai: "Excellent choice. And to drink?", fr: "Excellent choix. Et comme boisson ?", replies: ["Could I have some water, please?", "A glass of red wine, please."] },
        { ai: "Did you enjoy your meal?", fr: "Votre repas vous a plu ?", replies: ["Yes, it was delicious. Can we have the bill, please?", "It was very good, thank you."] }
      ]
    },
    {
      id: "b7", icon: "👨‍👩‍👧", title: "Family and friends", fr: "Famille et amis",
      scenario: "Vous montrez des photos et parlez de vos proches.",
      words: [["brother", "frère", "My brother is older than me."], ["cousin", "cousin(e)", "My cousin lives in Canada."], ["best friend", "meilleur(e) ami(e)", "This is my best friend, Léa."], ["married", "marié(e)", "My sister is married."], ["funny", "drôle", "He's really funny."], ["to look like", "ressembler à", "You look like your mum."]],
      phrases: [["This is my sister.", "Voici ma sœur."], ["She's two years older than me.", "Elle a deux ans de plus que moi."], ["We see each other every weekend.", "On se voit tous les week-ends."], ["Do you have any brothers or sisters?", "As-tu des frères et sœurs ?"]],
      role: { ai: "a friend looking at your photos", user: "yourself", goal: "Describe two people close to you: who they are, their age, what they are like.", opening: "Oh, nice photo! Who's this?" },
      script: [
        { ai: "Oh, nice photo! Who's this?", fr: "Oh, jolie photo ! C'est qui ?", replies: ["This is my sister. Her name is Emma.", "That's my best friend, Léa."] },
        { ai: "How old is she?", fr: "Quel âge a-t-elle ?", replies: ["She's two years older than me.", "She's twenty-eight."] },
        { ai: "What is she like?", fr: "Comment est-elle ?", replies: ["She's really funny and very kind.", "She's calm and very smart."] },
        { ai: "Do you see her often?", fr: "Tu la vois souvent ?", replies: ["Yes, we see each other every weekend.", "Not really, she lives in another city."] }
      ]
    },
    {
      id: "b8", icon: "🎟️", title: "Weekend plans", fr: "Projets du week-end",
      scenario: "Vous parlez de vos projets pour le week-end avec un ami.",
      words: [["to be going to", "aller faire (futur proche)", "I'm going to visit my parents."], ["to relax", "se détendre", "I want to relax this weekend."], ["concert", "concert", "We're going to a concert."], ["hiking", "randonnée", "I love hiking in the mountains."], ["free", "libre", "Are you free on Sunday?"], ["maybe", "peut-être", "Maybe we can have lunch."]],
      phrases: [["What are you doing this weekend?", "Que fais-tu ce week-end ?"], ["I'm going to see a film.", "Je vais voir un film."], ["Are you free on Saturday?", "Tu es libre samedi ?"], ["Sounds great!", "Ça a l'air génial !"]],
      role: { ai: "a friend chatting on Friday afternoon", user: "yourself", goal: "Explain your weekend plans with 'I'm going to…' and invite your friend to join one activity.", opening: "Finally Friday! Any plans for the weekend?" },
      script: [
        { ai: "Finally Friday! Any plans for the weekend?", fr: "Enfin vendredi ! Des projets pour le week-end ?", replies: ["Yes, I'm going to visit my parents on Saturday.", "Not really, I want to relax."] },
        { ai: "Nice! And what about Sunday?", fr: "Sympa ! Et dimanche ?", replies: ["I'm going to go hiking. Do you want to come?", "Maybe I'm going to see a film."] },
        { ai: "Oh, I'd love to! What time?", fr: "Avec plaisir ! À quelle heure ?", replies: ["Let's meet at nine in the morning.", "Are you free at ten?"] },
        { ai: "Perfect. See you on Sunday then!", fr: "Parfait. À dimanche alors !", replies: ["Sounds great! See you on Sunday.", "Great, have a nice Saturday!"] }
      ]
    }
  ],

  intermediate: [
    {
      id: "i1", icon: "🏨", title: "Checking in at a hotel", fr: "Arriver à l'hôtel",
      scenario: "Vous arrivez à votre hôtel et faites votre enregistrement.",
      words: [["booking", "réservation", "I have a booking under Dupont."], ["to check in", "s'enregistrer", "What time can I check in?"], ["double room", "chambre double", "I booked a double room."], ["breakfast included", "petit-déjeuner compris", "Is breakfast included?"], ["Wi-Fi password", "mot de passe Wi-Fi", "Could I get the Wi-Fi password?"], ["checkout", "départ", "Checkout is at eleven."]],
      phrases: [["I have a reservation under the name…", "J'ai une réservation au nom de…"], ["Is breakfast included?", "Le petit-déjeuner est-il compris ?"], ["What time is checkout?", "À quelle heure faut-il libérer la chambre ?"], ["Could I have a quiet room?", "Pourrais-je avoir une chambre calme ?"]],
      role: { ai: "a hotel receptionist", user: "a guest arriving", goal: "Check in, ask about breakfast, Wi-Fi and checkout time, and make one special request.", opening: "Good afternoon and welcome to the Riverside Hotel. How can I help you?" },
      script: [
        { ai: "Good afternoon and welcome to the Riverside Hotel. How can I help you?", fr: "Bonjour et bienvenue au Riverside Hotel. Que puis-je faire pour vous ?", replies: ["Hi, I have a reservation under the name Dupont.", "Hello, I'd like to check in, please."] },
        { ai: "Yes, a double room for three nights. Can I see your passport?", fr: "Oui, une chambre double pour trois nuits. Puis-je voir votre passeport ?", replies: ["Sure, here you are. Is breakfast included?", "Of course. Here it is."] },
        { ai: "Breakfast is included, from seven to ten. Anything else?", fr: "Le petit-déjeuner est compris, de 7 h à 10 h. Autre chose ?", replies: ["Could I have a quiet room, please?", "What time is checkout?"] },
        { ai: "No problem. Checkout is at eleven. Here's your key card.", fr: "Pas de problème. Le départ est à 11 h. Voici votre carte.", replies: ["Thank you. Could I get the Wi-Fi password?", "Great, thanks a lot."] }
      ]
    },
    {
      id: "i2", icon: "🩺", title: "At the doctor's", fr: "Chez le médecin",
      scenario: "Vous êtes malade en voyage et consultez un médecin.",
      words: [["symptom", "symptôme", "What are your symptoms?"], ["sore throat", "mal de gorge", "I've got a sore throat."], ["fever", "fièvre", "I had a fever last night."], ["to feel dizzy", "avoir la tête qui tourne", "I feel dizzy when I stand up."], ["prescription", "ordonnance", "Here's your prescription."], ["allergic to", "allergique à", "I'm allergic to penicillin."]],
      phrases: [["I haven't been feeling well since Monday.", "Je ne me sens pas bien depuis lundi."], ["It hurts here.", "J'ai mal ici."], ["I'm allergic to…", "Je suis allergique à…"], ["How often should I take it?", "À quelle fréquence dois-je le prendre ?"]],
      role: { ai: "a general doctor", user: "a patient", goal: "Describe your symptoms, say since when, mention an allergy and ask how to take the medicine.", opening: "Hello, please have a seat. What seems to be the problem?" },
      script: [
        { ai: "Hello, please have a seat. What seems to be the problem?", fr: "Bonjour, asseyez-vous. Quel est le problème ?", replies: ["I haven't been feeling well since Monday.", "I've got a sore throat and a headache."] },
        { ai: "I see. Do you have a fever?", fr: "Je vois. Avez-vous de la fièvre ?", replies: ["Yes, I had a fever last night.", "No, but I feel dizzy sometimes."] },
        { ai: "Are you allergic to any medication?", fr: "Êtes-vous allergique à un médicament ?", replies: ["Yes, I'm allergic to penicillin.", "No, I'm not allergic to anything."] },
        { ai: "Okay, here's a prescription. Rest and drink a lot of water.", fr: "D'accord, voici une ordonnance. Reposez-vous et buvez beaucoup d'eau.", replies: ["How often should I take it?", "Thank you, doctor. Should I come back next week?"] }
      ]
    },
    {
      id: "i3", icon: "💼", title: "Job interview basics", fr: "Entretien d'embauche",
      scenario: "Vous passez un premier entretien pour un poste dans une entreprise internationale.",
      words: [["experience", "expérience", "I have three years of experience."], ["strength", "point fort", "My main strength is organisation."], ["weakness", "point faible", "My weakness is that I'm a perfectionist."], ["team player", "esprit d'équipe", "I'm a real team player."], ["to be in charge of", "être responsable de", "I was in charge of social media."], ["skills", "compétences", "I want to develop my skills."]],
      phrases: [["I've been working in marketing for three years.", "Je travaille dans le marketing depuis trois ans."], ["I was in charge of…", "J'étais responsable de…"], ["I'm very interested in this position.", "Ce poste m'intéresse beaucoup."], ["Could you tell me more about the team?", "Pourriez-vous m'en dire plus sur l'équipe ?"]],
      role: { ai: "a friendly HR manager interviewing a candidate", user: "a job candidate", goal: "Present your experience, give one strength and one weakness, and ask a question about the job.", opening: "Thanks for coming in today. Could you start by telling me a little about yourself?" },
      script: [
        { ai: "Thanks for coming in today. Could you start by telling me a little about yourself?", fr: "Merci d'être venu. Pouvez-vous commencer par vous présenter ?", replies: ["Sure. I've been working in marketing for three years.", "Of course. I studied business and I work in sales."] },
        { ai: "What would you say is your main strength?", fr: "Quel est votre principal point fort ?", replies: ["I'm very organised and I'm a real team player.", "I learn quickly and I like challenges."] },
        { ai: "And a weakness?", fr: "Et un point faible ?", replies: ["Sometimes I'm a bit of a perfectionist.", "I find public speaking difficult, but I'm working on it."] },
        { ai: "Great. Do you have any questions for me?", fr: "Très bien. Avez-vous des questions ?", replies: ["Could you tell me more about the team?", "Yes, what does a typical day look like?"] }
      ]
    },
    {
      id: "i4", icon: "📞", title: "Making plans on the phone", fr: "S'organiser au téléphone",
      scenario: "Vous appelez un ami pour organiser une sortie.",
      words: [["to catch up", "prendre des nouvelles", "Let's catch up this week."], ["to suit", "convenir", "Does Thursday suit you?"], ["to be busy", "être occupé", "I'm busy on Wednesday."], ["instead", "à la place", "Let's go on Friday instead."], ["to book", "réserver", "I'll book a table."], ["to text", "envoyer un SMS", "I'll text you the address."]],
      phrases: [["Are you free on Thursday evening?", "Tu es libre jeudi soir ?"], ["That doesn't really work for me.", "Ça ne m'arrange pas vraiment."], ["How about Friday instead?", "Et vendredi plutôt ?"], ["I'll text you the details.", "Je t'envoie les détails par SMS."]],
      role: { ai: "an old friend you call on the phone", user: "yourself", goal: "Suggest meeting up, negotiate a day and time that suits you both, and agree on a place.", opening: "Hey! Long time no talk. How are you doing?" },
      script: [
        { ai: "Hey! Long time no talk. How are you doing?", fr: "Salut ! Ça fait longtemps. Comment tu vas ?", replies: ["I'm good, thanks! We should catch up. Are you free on Thursday?", "Great, thanks! Do you want to meet this week?"] },
        { ai: "Thursday doesn't really work for me, I'm busy.", fr: "Jeudi ne m'arrange pas, je suis occupé.", replies: ["How about Friday instead?", "No problem. What about Saturday?"] },
        { ai: "Friday is perfect. Where shall we go?", fr: "Vendredi c'est parfait. On va où ?", replies: ["Let's try that new Italian restaurant. I'll book a table.", "How about the café near the station?"] },
        { ai: "Sounds good! What time?", fr: "Ça me va ! À quelle heure ?", replies: ["Around seven? I'll text you the details.", "Let's say eight o'clock."] }
      ]
    },
    {
      id: "i5", icon: "🧳", title: "Lost luggage", fr: "Bagage perdu",
      scenario: "Votre valise n'est pas arrivée à l'aéroport. Vous faites une réclamation.",
      words: [["suitcase", "valise", "My suitcase didn't arrive."], ["luggage tag", "étiquette de bagage", "Here's my luggage tag."], ["to describe", "décrire", "Can you describe your bag?"], ["delayed", "retardé", "My flight was delayed."], ["to deliver", "livrer", "Can you deliver it to my hotel?"], ["compensation", "indemnisation", "Can I get compensation?"]],
      phrases: [["My suitcase hasn't arrived.", "Ma valise n'est pas arrivée."], ["It's a large black suitcase with a red ribbon.", "C'est une grande valise noire avec un ruban rouge."], ["Could you deliver it to my hotel?", "Pourriez-vous la livrer à mon hôtel ?"], ["How long will it take?", "Combien de temps cela prendra-t-il ?"]],
      role: { ai: "an airline baggage service agent", user: "a passenger whose suitcase is missing", goal: "Explain the problem, describe your suitcase, give your hotel address and ask when you will get it.", opening: "Hello, baggage services. How can I help you?" },
      script: [
        { ai: "Hello, baggage services. How can I help you?", fr: "Bonjour, service bagages. Que puis-je faire pour vous ?", replies: ["Hi, my suitcase hasn't arrived.", "Hello, I think my luggage is lost."] },
        { ai: "I'm sorry about that. Can you describe your suitcase?", fr: "Désolé. Pouvez-vous décrire votre valise ?", replies: ["It's a large black suitcase with a red ribbon.", "It's a small blue bag with wheels."] },
        { ai: "Thank you. Where are you staying?", fr: "Merci. Où logez-vous ?", replies: ["At the Riverside Hotel. Could you deliver it there?", "I'm staying at a friend's flat in Camden."] },
        { ai: "We'll deliver it as soon as we find it.", fr: "Nous la livrerons dès que nous la retrouverons.", replies: ["How long will it take?", "Thank you. Can I get compensation for the delay?"] }
      ]
    },
    {
      id: "i6", icon: "🎬", title: "Films and series", fr: "Films et séries",
      scenario: "Vous discutez de vos films et séries préférés.",
      words: [["plot", "intrigue", "The plot is really clever."], ["to recommend", "recommander", "I'd recommend this series."], ["boring", "ennuyeux", "The ending was a bit boring."], ["to binge-watch", "regarder d'une traite", "I binge-watched the whole season."], ["actor", "acteur", "The main actor is brilliant."], ["spoiler", "spoiler", "No spoilers, please!"]],
      phrases: [["Have you seen…?", "As-tu vu… ?"], ["It's about a family who…", "Ça parle d'une famille qui…"], ["I'd definitely recommend it.", "Je le recommande vivement."], ["No spoilers, please!", "Pas de spoilers, s'il te plaît !"]],
      role: { ai: "a colleague who loves films", user: "yourself", goal: "Recommend a film or series: say what it's about, why you like it, and ask for a recommendation back.", opening: "I need something new to watch tonight. Any recommendations?" },
      script: [
        { ai: "I need something new to watch tonight. Any recommendations?", fr: "J'ai besoin de quelque chose à regarder ce soir. Des idées ?", replies: ["Have you seen The Crown? It's really good.", "Yes! You should watch a Korean series I love."] },
        { ai: "No, I haven't. What's it about?", fr: "Non. Ça parle de quoi ?", replies: ["It's about a family who runs a restaurant.", "It's about a detective in London."] },
        { ai: "Sounds interesting. Why do you like it?", fr: "Ça a l'air intéressant. Pourquoi tu aimes ?", replies: ["The plot is clever and the actors are brilliant.", "It's funny and the characters are great."] },
        { ai: "Great, I'll try it! Anything else?", fr: "Super, je vais essayer ! Autre chose ?", replies: ["What about you? What have you watched recently?", "I'd definitely recommend it. No spoilers, please!"] }
      ]
    },
    {
      id: "i7", icon: "🏠", title: "Renting a flat", fr: "Louer un appartement",
      scenario: "Vous visitez un appartement à louer et posez des questions au propriétaire.",
      words: [["rent", "loyer", "How much is the rent?"], ["deposit", "caution", "The deposit is one month's rent."], ["bills", "charges", "Are bills included?"], ["landlord", "propriétaire", "The landlord lives nearby."], ["furnished", "meublé", "Is the flat furnished?"], ["lease", "bail", "The lease is for one year."]],
      phrases: [["How much is the rent per month?", "Combien coûte le loyer par mois ?"], ["Are the bills included?", "Les charges sont-elles comprises ?"], ["When is it available?", "Quand est-il disponible ?"], ["Is it okay to have pets?", "Les animaux sont-ils acceptés ?"]],
      role: { ai: "a landlord showing a flat", user: "a potential tenant", goal: "Ask about the rent, bills, deposit and availability, and say if you're interested.", opening: "Come in! So this is the living room. What do you think so far?" },
      script: [
        { ai: "Come in! So this is the living room. What do you think so far?", fr: "Entrez ! Voici le salon. Qu'en pensez-vous ?", replies: ["It's really bright. How much is the rent per month?", "It's nice. Is the flat furnished?"] },
        { ai: "It's nine hundred pounds a month.", fr: "C'est 900 livres par mois.", replies: ["Are the bills included?", "And how much is the deposit?"] },
        { ai: "Bills are not included, but the internet is.", fr: "Les charges ne sont pas comprises, mais Internet oui.", replies: ["Okay. When is it available?", "I see. Is it okay to have pets?"] },
        { ai: "It's available from the first of next month.", fr: "Il est disponible à partir du 1er du mois prochain.", replies: ["Great, I'm very interested.", "I need to think about it. Can I call you tomorrow?"] }
      ]
    },
    {
      id: "i8", icon: "📦", title: "Complaining politely", fr: "Faire une réclamation",
      scenario: "Un produit commandé est arrivé abîmé. Vous appelez le service client.",
      words: [["damaged", "abîmé", "The box was damaged."], ["refund", "remboursement", "I'd like a refund."], ["replacement", "remplacement", "Can you send a replacement?"], ["order number", "numéro de commande", "My order number is 4521."], ["to apologise", "s'excuser", "We apologise for the problem."], ["disappointed", "déçu", "I'm quite disappointed."]],
      phrases: [["I'm calling about an order I received.", "J'appelle au sujet d'une commande reçue."], ["Unfortunately, it arrived damaged.", "Malheureusement, il est arrivé abîmé."], ["I'd like a refund, please.", "Je voudrais un remboursement."], ["Could you send a replacement?", "Pourriez-vous envoyer un produit de remplacement ?"]],
      role: { ai: "a customer service agent", user: "an unhappy customer", goal: "Explain the problem politely, give your order number, and get a refund or replacement.", opening: "Thank you for calling customer service, this is Alex. How can I help?" },
      script: [
        { ai: "Thank you for calling customer service, this is Alex. How can I help?", fr: "Merci d'appeler le service client, Alex à l'appareil. Comment puis-je vous aider ?", replies: ["Hi, I'm calling about an order I received yesterday.", "Hello, I have a problem with my order."] },
        { ai: "I'm sorry to hear that. What's the problem?", fr: "Désolé de l'apprendre. Quel est le problème ?", replies: ["Unfortunately, the lamp arrived damaged.", "The screen is broken. I'm quite disappointed."] },
        { ai: "Could I have your order number, please?", fr: "Puis-je avoir votre numéro de commande ?", replies: ["Yes, it's 4521.", "Sure, my order number is 4521."] },
        { ai: "Would you prefer a refund or a replacement?", fr: "Préférez-vous un remboursement ou un remplacement ?", replies: ["I'd like a replacement, please.", "A refund, please. How long will it take?"] }
      ]
    }
  ],

  advanced: [
    {
      id: "a1", icon: "💻", title: "Remote work: for or against?", fr: "Débattre du télétravail",
      scenario: "Vous débattez des avantages et inconvénients du télétravail.",
      words: [["productivity", "productivité", "Productivity can actually increase at home."], ["work-life balance", "équilibre vie pro/perso", "Remote work improves work-life balance."], ["isolation", "isolement", "Isolation is a real risk."], ["to argue that", "soutenir que", "Some argue that offices boost creativity."], ["on the other hand", "d'un autre côté", "On the other hand, commuting is exhausting."], ["hybrid", "hybride", "A hybrid model seems ideal."]],
      phrases: [["I see your point, but…", "Je comprends ton point de vue, mais…"], ["From my perspective…", "De mon point de vue…"], ["That's a fair point.", "C'est un argument valable."], ["It depends on the person.", "Ça dépend des personnes."]],
      role: { ai: "a colleague who prefers working at the office", user: "yourself", goal: "Defend your opinion on remote work with at least two arguments and react to counter-arguments.", opening: "Honestly, I think everyone should come back to the office full time. Don't you agree?" },
      script: [
        { ai: "Honestly, I think everyone should come back to the office full time. Don't you agree?", fr: "Franchement, tout le monde devrait revenir au bureau à plein temps. Tu n'es pas d'accord ?", replies: ["I see your point, but I think remote work improves work-life balance.", "Not really. From my perspective, a hybrid model is better."] },
        { ai: "But don't you think people are less productive at home?", fr: "Mais tu ne penses pas qu'on est moins productif chez soi ?", replies: ["Actually, studies suggest productivity can increase at home.", "It depends on the person and the job."] },
        { ai: "Fair enough. What about isolation, though?", fr: "D'accord. Et l'isolement, alors ?", replies: ["That's a fair point. That's why two days at the office is ideal.", "Isolation is a real risk, so teams need regular meetings."] },
        { ai: "So what would be your ideal setup?", fr: "Alors, quelle serait ton organisation idéale ?", replies: ["Ideally, a hybrid model: three days at home and two at the office.", "I'd work from home most of the time, with a team day every week."] }
      ]
    },
    {
      id: "a2", icon: "📈", title: "Negotiating a raise", fr: "Négocier une augmentation",
      scenario: "Vous demandez une augmentation à votre responsable.",
      words: [["raise", "augmentation", "I'd like to discuss a raise."], ["market rate", "prix du marché", "My salary is below the market rate."], ["to take on", "assumer", "I've taken on more responsibilities."], ["achievement", "réussite", "My main achievement was the new client."], ["budget constraints", "contraintes budgétaires", "I understand there are budget constraints."], ["counteroffer", "contre-proposition", "Let me make a counteroffer."]],
      phrases: [["I'd like to discuss my salary.", "J'aimerais parler de mon salaire."], ["Over the past year, I've…", "Au cours de l'année passée, j'ai…"], ["Based on my research…", "D'après mes recherches…"], ["Would you be open to…?", "Seriez-vous ouvert(e) à… ?"]],
      role: { ai: "your manager, friendly but careful with the budget", user: "an employee asking for a raise", goal: "Justify a raise with concrete achievements and negotiate a compromise if the manager hesitates.", opening: "You wanted to see me? What's on your mind?" },
      script: [
        { ai: "You wanted to see me? What's on your mind?", fr: "Tu voulais me voir ? Qu'est-ce qui se passe ?", replies: ["Yes, thanks for your time. I'd like to discuss my salary.", "I wanted to talk about my role and my salary."] },
        { ai: "Okay. What makes you think it's the right time?", fr: "D'accord. Pourquoi penses-tu que c'est le bon moment ?", replies: ["Over the past year, I've taken on more responsibilities and brought in two new clients.", "My main achievement was leading the new project successfully."] },
        { ai: "That's true, but we have budget constraints this year.", fr: "C'est vrai, mais nous avons des contraintes budgétaires cette année.", replies: ["I understand. Based on my research, my salary is below the market rate.", "Would you be open to a smaller raise now and a review in six months?"] },
        { ai: "Let me see what I can do. What figure did you have in mind?", fr: "Je vais voir ce que je peux faire. Quel montant avais-tu en tête ?", replies: ["I was thinking of around eight percent.", "Something around three thousand euros a year would be fair."] }
      ]
    },
    {
      id: "a3", icon: "🥂", title: "Networking small talk", fr: "Small talk en networking",
      scenario: "Vous êtes à un événement professionnel et engagez la conversation.",
      words: [["to be in the field of", "travailler dans le domaine de", "I'm in the field of design."], ["start-up", "start-up", "I work for a small start-up."], ["to keep in touch", "rester en contact", "Let's keep in touch."], ["LinkedIn", "LinkedIn", "Shall we connect on LinkedIn?"], ["insightful", "enrichissant", "The talk was really insightful."], ["to bump into", "tomber sur", "I bumped into an old colleague."]],
      phrases: [["What brings you here tonight?", "Qu'est-ce qui vous amène ici ce soir ?"], ["What did you think of the talk?", "Qu'avez-vous pensé de la conférence ?"], ["That sounds fascinating.", "Ça a l'air passionnant."], ["Let's keep in touch.", "Restons en contact."]],
      role: { ai: "a professional at a networking event", user: "yourself", goal: "Start small talk, explain what you do in an engaging way, show interest, and close the conversation politely.", opening: "Great talk, wasn't it? I'm Jordan, by the way." },
      script: [
        { ai: "Great talk, wasn't it? I'm Jordan, by the way.", fr: "Super conférence, non ? Je suis Jordan, au fait.", replies: ["Yes, really insightful! I'm Claire. Nice to meet you.", "Absolutely. I'm Hugo. What brings you here tonight?"] },
        { ai: "So, what do you do?", fr: "Et vous, que faites-vous ?", replies: ["I'm in the field of design. I work for a small start-up in Paris.", "I'm a project manager in a tech company."] },
        { ai: "Oh, I've always wanted to work in that area. What's it like?", fr: "J'ai toujours voulu travailler dans ce domaine. C'est comment ?", replies: ["It's demanding but really rewarding. What about you?", "Never boring! Every project is different."] },
        { ai: "It's been lovely chatting with you.", fr: "Ravi d'avoir discuté avec vous.", replies: ["Likewise! Let's keep in touch. Shall we connect on LinkedIn?", "Same here. Enjoy the rest of the evening!"] }
      ]
    },
    {
      id: "a4", icon: "📊", title: "Pitching an idea in a meeting", fr: "Présenter une idée en réunion",
      scenario: "Vous proposez une nouvelle idée à votre équipe en réunion.",
      words: [["proposal", "proposition", "I'd like to share a proposal."], ["to streamline", "simplifier", "This would streamline our process."], ["outcome", "résultat", "The expected outcome is clear."], ["to address concerns", "répondre aux inquiétudes", "Let me address your concerns."], ["pilot", "test pilote", "We could start with a pilot."], ["stakeholders", "parties prenantes", "We need to involve the stakeholders."]],
      phrases: [["I'd like to propose something.", "J'aimerais proposer quelque chose."], ["The main benefit would be…", "Le principal avantage serait…"], ["I understand your concern.", "Je comprends votre inquiétude."], ["What if we started with a pilot?", "Et si on commençait par un test pilote ?"]],
      role: { ai: "a sceptical team leader in a meeting", user: "an employee pitching an idea", goal: "Present a concrete idea, explain its benefit, and answer two objections convincingly.", opening: "Okay, you said you had an idea to share with the team. Go ahead." },
      script: [
        { ai: "Okay, you said you had an idea to share with the team. Go ahead.", fr: "Bien, tu avais une idée à partager avec l'équipe. Vas-y.", replies: ["Thanks. I'd like to propose a weekly meeting-free day.", "I'd like to propose using a shared tool for all our projects."] },
        { ai: "Interesting. What would be the main benefit?", fr: "Intéressant. Quel serait le principal avantage ?", replies: ["The main benefit would be more time for focused work.", "It would streamline our process and save time."] },
        { ai: "I'm worried it might slow down communication with clients.", fr: "J'ai peur que ça ralentisse la communication avec les clients.", replies: ["I understand your concern. Urgent requests would still be handled.", "That's a fair point. We could keep one person on call."] },
        { ai: "Hmm. How would we know if it works?", fr: "Hmm. Comment saurait-on si ça marche ?", replies: ["What if we started with a one-month pilot and measured the results?", "We could ask the team for feedback after a month."] }
      ]
    },
    {
      id: "a5", icon: "🤖", title: "Technology and AI", fr: "La technologie et l'IA",
      scenario: "Vous discutez de l'impact de l'intelligence artificielle au quotidien.",
      words: [["to rely on", "dépendre de", "We rely on our phones too much."], ["breakthrough", "avancée majeure", "It's a real technological breakthrough."], ["job displacement", "suppression d'emplois", "Job displacement is a big concern."], ["privacy", "vie privée", "Privacy is often overlooked."], ["double-edged sword", "arme à double tranchant", "Technology is a double-edged sword."], ["to keep up with", "suivre le rythme de", "It's hard to keep up with the changes."]],
      phrases: [["It's a double-edged sword.", "C'est une arme à double tranchant."], ["What worries me is…", "Ce qui m'inquiète, c'est…"], ["I'm cautiously optimistic.", "Je suis prudemment optimiste."], ["Time will tell.", "L'avenir nous le dira."]],
      role: { ai: "a friend who is very enthusiastic about technology", user: "yourself", goal: "Share a nuanced opinion about AI with one benefit, one risk and a personal example.", opening: "I use AI for everything now, it's amazing. Do you use it much?" },
      script: [
        { ai: "I use AI for everything now, it's amazing. Do you use it much?", fr: "J'utilise l'IA pour tout maintenant, c'est incroyable. Tu l'utilises beaucoup ?", replies: ["Sometimes, mostly to translate or summarise texts.", "Yes, every day at work. It saves me a lot of time."] },
        { ai: "Don't you think it's the biggest breakthrough of our time?", fr: "Tu ne trouves pas que c'est la plus grande avancée de notre époque ?", replies: ["Maybe, but it's a double-edged sword.", "I'm cautiously optimistic, but there are risks."] },
        { ai: "What risks are you thinking of?", fr: "À quels risques penses-tu ?", replies: ["What worries me is privacy and how our data is used.", "Job displacement is a big concern for many people."] },
        { ai: "So where do you think we'll be in ten years?", fr: "Alors, où en serons-nous dans dix ans selon toi ?", replies: ["Hard to say. I think we'll rely on it even more. Time will tell.", "I hope we'll find the right balance between innovation and rules."] }
      ]
    },
    {
      id: "a6", icon: "🗣️", title: "Giving difficult feedback", fr: "Faire un retour délicat",
      scenario: "Vous devez faire un retour constructif à un collègue qui rend souvent son travail en retard.",
      words: [["to bring up", "aborder (un sujet)", "I wanted to bring something up."], ["deadline", "échéance", "We missed the deadline twice."], ["to have an impact on", "avoir un impact sur", "It has an impact on the whole team."], ["to be overwhelmed", "être débordé", "Are you feeling overwhelmed?"], ["to come up with", "trouver (une solution)", "Let's come up with a solution."], ["constructive", "constructif", "I want this to be constructive."]],
      phrases: [["There's something I'd like to bring up.", "Il y a quelque chose dont j'aimerais parler."], ["I've noticed that…", "J'ai remarqué que…"], ["How can I support you?", "Comment puis-je t'aider ?"], ["Let's come up with a plan together.", "Trouvons un plan ensemble."]],
      role: { ai: "a colleague who is a bit defensive at first", user: "a team lead giving feedback", goal: "Raise the issue tactfully with facts, listen to the explanation, and agree on a solution.", opening: "Hi, you wanted to talk? Is everything okay?" },
      script: [
        { ai: "Hi, you wanted to talk? Is everything okay?", fr: "Salut, tu voulais me parler ? Tout va bien ?", replies: ["Yes, don't worry. There's something I'd like to bring up.", "Everything's fine, I just wanted to have a quick chat."] },
        { ai: "Okay… what is it?", fr: "D'accord… de quoi s'agit-il ?", replies: ["I've noticed that the last two reports were late.", "We missed the deadline twice this month, and it has an impact on the team."] },
        { ai: "Well, I've had a lot on my plate recently.", fr: "Eh bien, j'ai eu beaucoup de choses à gérer récemment.", replies: ["I understand. Are you feeling overwhelmed? How can I support you?", "Thanks for telling me. Let's look at your workload together."] },
        { ai: "Yes, I think I need help prioritising.", fr: "Oui, je crois que j'ai besoin d'aide pour prioriser.", replies: ["Great, let's come up with a plan together this week.", "Okay, let's meet every Monday to set priorities."] }
      ]
    },
    {
      id: "a7", icon: "📖", title: "Telling an anecdote", fr: "Raconter une anecdote",
      scenario: "Vous racontez une histoire drôle ou surprenante qui vous est arrivée.",
      words: [["it turned out that", "il s'est avéré que", "It turned out that he was my neighbour."], ["all of a sudden", "tout à coup", "All of a sudden, the lights went out."], ["to end up", "finir par", "We ended up sleeping in the car."], ["embarrassing", "gênant", "It was so embarrassing!"], ["meanwhile", "pendant ce temps", "Meanwhile, my friend was laughing."], ["in the end", "finalement", "In the end, everything was fine."]],
      phrases: [["You'll never guess what happened.", "Tu ne devineras jamais ce qui s'est passé."], ["So there I was…", "Et me voilà…"], ["All of a sudden…", "Tout à coup…"], ["In the end, we laughed about it.", "Finalement, on en a ri."]],
      role: { ai: "a curious friend at dinner", user: "yourself", goal: "Tell a short story with a beginning, a twist and an ending, using past tenses and linking words.", opening: "So, anything funny or crazy happen to you recently?" },
      script: [
        { ai: "So, anything funny or crazy happen to you recently?", fr: "Alors, il t'est arrivé quelque chose de drôle ou de fou récemment ?", replies: ["You'll never guess what happened last weekend.", "Actually, yes! Something really embarrassing happened."] },
        { ai: "Go on, tell me!", fr: "Vas-y, raconte !", replies: ["So there I was, waiting for the train, when all of a sudden it was cancelled.", "I was at a wedding and I spilled wine on the bride's dress."] },
        { ai: "Oh no! And then what?", fr: "Oh non ! Et ensuite ?", replies: ["We ended up sharing a taxi with a stranger.", "It turned out that she wasn't angry at all."] },
        { ai: "Ha! How did it end?", fr: "Ha ! Comment ça s'est terminé ?", replies: ["In the end, the stranger became a good friend.", "In the end, we laughed about it all night."] }
      ]
    },
    {
      id: "a8", icon: "🌱", title: "Environment and lifestyle", fr: "Environnement et mode de vie",
      scenario: "Vous discutez des gestes écologiques et de leurs limites.",
      words: [["carbon footprint", "empreinte carbone", "I try to reduce my carbon footprint."], ["sustainable", "durable", "Sustainable fashion is more expensive."], ["to cut down on", "réduire", "I've cut down on meat."], ["second-hand", "d'occasion", "I buy second-hand clothes."], ["greenwashing", "écoblanchiment", "That ad is pure greenwashing."], ["to make a difference", "faire la différence", "Small actions can make a difference."]],
      phrases: [["I've been trying to…", "J'essaie depuis un moment de…"], ["To be honest, I could do more.", "Pour être honnête, je pourrais faire plus."], ["The real change has to come from…", "Le vrai changement doit venir de…"], ["I'm not convinced that…", "Je ne suis pas convaincu(e) que…"]],
      role: { ai: "a friend who is very committed to ecology", user: "yourself", goal: "Describe what you already do for the environment, admit a limit, and give your opinion on who should act.", opening: "I've just stopped flying completely. What about you, do you do anything for the planet?" },
      script: [
        { ai: "I've just stopped flying completely. What about you, do you do anything for the planet?", fr: "Je viens d'arrêter complètement l'avion. Et toi, tu fais des choses pour la planète ?", replies: ["I've been trying to cut down on meat and I buy second-hand clothes.", "A few things. I cycle to work most days."] },
        { ai: "That's great. Would you stop flying too?", fr: "Super. Tu arrêterais l'avion aussi ?", replies: ["To be honest, I could do more, but my family lives abroad.", "Not completely, but I fly much less than before."] },
        { ai: "Do you think individual actions really make a difference?", fr: "Tu penses que les actions individuelles font vraiment la différence ?", replies: ["They help, but the real change has to come from companies and governments.", "I'm not convinced that they're enough on their own."] },
        { ai: "What would you like governments to do?", fr: "Qu'aimerais-tu que les gouvernements fassent ?", replies: ["Invest more in trains and public transport.", "Stop greenwashing and set clear rules for companies."] }
      ]
    }
  ]
};

/* Sujets pour la conversation libre */
const FREE_TOPICS = [
  { id: "day", icon: "☀️", title: "Ma journée", prompt: "the learner's day today",
    opening: "Hi! How's your day going so far? Tell me what you did today.", openingFr: "Salut ! Comment se passe ta journée ? Raconte-moi ce que tu as fait aujourd'hui." },
  { id: "travel", icon: "✈️", title: "Voyages", prompt: "travel experiences and dream destinations",
    opening: "Hi! Let's talk about travel. What's the best trip you've ever taken?", openingFr: "Salut ! Parlons voyages. Quel est le meilleur voyage que tu aies fait ?" },
  { id: "food", icon: "🍜", title: "Cuisine", prompt: "food, cooking and favourite dishes",
    opening: "Hi! Let's talk about food. What's your favourite dish, and can you cook it?", openingFr: "Salut ! Parlons cuisine. Quel est ton plat préféré, et sais-tu le cuisiner ?" },
  { id: "work", icon: "💼", title: "Travail et études", prompt: "the learner's job or studies",
    opening: "Hi! Tell me about your job or your studies. What do you do?", openingFr: "Salut ! Parle-moi de ton travail ou de tes études. Que fais-tu ?" },
  { id: "music", icon: "🎧", title: "Musique et films", prompt: "music, films and series",
    opening: "Hi! What kind of music do you listen to? Any film or series you love right now?", openingFr: "Salut ! Quel genre de musique écoutes-tu ? Un film ou une série que tu adores en ce moment ?" },
  { id: "sport", icon: "⚽", title: "Sport et santé", prompt: "sport, health and wellbeing",
    opening: "Hi! Do you do any sport? What do you do to stay healthy?", openingFr: "Salut ! Tu fais du sport ? Que fais-tu pour rester en forme ?" },
  { id: "news", icon: "📰", title: "Actualité", prompt: "a current topic the learner chooses",
    opening: "Hi! Is there something in the news that caught your attention recently?", openingFr: "Salut ! Y a-t-il une actualité qui a retenu ton attention récemment ?" },
  { id: "any", icon: "💬", title: "Sujet libre", prompt: "anything the learner wants to talk about",
    opening: "Hi! What would you like to talk about today?", openingFr: "Salut ! De quoi aimerais-tu parler aujourd'hui ?" }
];
