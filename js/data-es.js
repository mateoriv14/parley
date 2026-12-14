/* =========================================================
   Parley — contenu pédagogique : ESPAGNOL
   Même structure que data.js (anglais) :
   - PLACEMENT_ES : test de niveau
   - LESSONS_ES : 24 leçons, 3 paliers
   - FREE_TOPICS_ES : sujets de conversation libre
   L'espagnol utilisé est neutre (compris en Espagne comme en
   Amérique latine) ; la voix et l'IA s'adaptent à la variante
   choisie dans le profil.
   ========================================================= */

const PLACEMENT_ES = {
  questions: [
    { lvl: "A1", q: "« ¡Hola! ¿Cómo estás? » — Que répondez-vous ?", options: ["Muy bien, gracias. ¿Y tú?", "Tengo veinte años.", "Me llamo bien.", "Sí, soy."], a: 0 },
    { lvl: "A1", q: "Complétez : « Yo ___ francés. »", options: ["es", "soy", "eres", "son"], a: 1 },
    { lvl: "A2", q: "Au café, le serveur dit : « ¿Para tomar aquí o para llevar? » Il vous demande…", options: ["si vous voulez payer", "si vous consommez sur place ou à emporter", "où sont les toilettes", "si vous avez réservé"], a: 1 },
    { lvl: "A2", audio: "Perdone, ¿sabe dónde está la estación de tren?", q: "Écoutez. Que veut la personne ?", options: ["Acheter un billet", "Savoir où est la gare", "Prendre un taxi", "Connaître l'heure du train"], a: 1 },
    { lvl: "A2", q: "Complétez : « Ayer ___ al cine con mi hermana. »", options: ["voy", "va", "fui", "yendo"], a: 2 },
    { lvl: "B1", q: "« Tengo ganas de verte. » signifie :", options: ["J'ai envie de te voir.", "Je dois te voir.", "J'ai gagné de te voir.", "Je viens te voir."], a: 0 },
    { lvl: "B1", q: "Un ami vous dit : « Me he quedado sin trabajo. » La réponse la plus naturelle :", options: ["¡Enhorabuena!", "Vaya, lo siento mucho.", "¡Qué buena idea!", "De nada."], a: 1 },
    { lvl: "B1", audio: "Me encantaría ir, pero ya tengo planes para el sábado. ¿Quizás la próxima vez?", q: "Écoutez. La personne…", options: ["accepte l'invitation", "refuse poliment", "propose samedi", "demande l'adresse"], a: 1 },
    { lvl: "B2", q: "Complétez : « Cuando ___ a Madrid, te llamaré. »", options: ["llego", "llegaré", "llegue", "llegaría"], a: 2 },
    { lvl: "B2", q: "Complétez : « Si ___ más tiempo, aprendería a tocar la guitarra. »", options: ["tengo", "tendría", "tuviera", "tenga"], a: 2 },
    { lvl: "C1", q: "« Estar en las nubes » signifie :", options: ["Être dans la lune (distrait)", "Être très heureux", "Voyager en avion", "Être en colère"], a: 0 },
    { lvl: "C1", q: "Le mot le plus juste : « Su argumento fue tan ___ que nadie pudo rebatirlo. »", options: ["contundente", "contento", "convencido", "conmovido"], a: 0 }
  ],
  speaking: [
    { prompt: "Preséntate: tu nombre, dónde vives y a qué te dedicas.", fr: "Présentez-vous : prénom, ville, activité.", seconds: 40 },
    { prompt: "Describe tus últimas vacaciones o un viaje que recuerdes bien.", fr: "Racontez vos dernières vacances ou un voyage marquant.", seconds: 50 },
    { prompt: "¿Las redes sociales son buenas o malas para la gente? Explica tu opinión.", fr: "Les réseaux sociaux : bons ou mauvais ? Donnez votre avis.", seconds: 60 }
  ]
};

const LESSONS_ES = {
  beginner: [
    {
      id: "es-b1", icon: "👋", title: "Presentarse", fr: "Se présenter",
      scenario: "Vous rencontrez quelqu'un lors d'une fête et faites connaissance.",
      words: [["el vecino", "le voisin", "Mi vecino es muy simpático."], ["el trabajo", "le travail", "Me gusta mi trabajo."], ["la ciudad natal", "la ville natale", "Mi ciudad natal es Lyon."], ["la afición", "le loisir", "Mi afición es cocinar."], ["vivir", "habiter", "Vivo en París."], ["encantado", "enchanté", "Hola, soy Tom. ¡Encantado!"]],
      phrases: [["¡Mucho gusto!", "Enchanté(e) !"], ["¿A qué te dedicas?", "Que fais-tu dans la vie ?"], ["¿De dónde eres?", "D'où viens-tu ?"], ["Soy estudiante.", "Je suis étudiant(e)."]],
      role: { ai: "a friendly guest at a party", user: "another guest", goal: "Di tu nombre, dónde vives y a qué te dedicas, y haz una pregunta.", opening: "¡Hola! Creo que no nos conocemos. Soy Sam. ¿Cómo te llamas?" },
      script: [
        { ai: "¡Hola! Creo que no nos conocemos. Soy Sam. ¿Cómo te llamas?", fr: "Salut ! Je crois qu'on ne se connaît pas. Je suis Sam. Comment tu t'appelles ?", replies: ["Hola, Sam. Me llamo Julie. ¡Mucho gusto!", "Hola, soy Marc. Encantado."] },
        { ai: "¡Encantado! ¿De dónde eres?", fr: "Enchanté ! D'où viens-tu ?", replies: ["Soy de Francia. Vivo en París.", "Soy francés. Vivo en Lyon."] },
        { ai: "¡Qué bien! ¿Y a qué te dedicas?", fr: "Super ! Et que fais-tu dans la vie ?", replies: ["Soy estudiante. Estudio economía.", "Trabajo en un banco."] },
        { ai: "¡Interesante! ¿Qué te gusta hacer en tu tiempo libre?", fr: "Intéressant ! Qu'aimes-tu faire pendant ton temps libre ?", replies: ["Me gusta cocinar y ver películas.", "Me encanta el deporte. Juego al fútbol."] }
      ]
    },
    {
      id: "es-b2", icon: "☕", title: "En la cafetería", fr: "Commander au café",
      scenario: "Vous commandez une boisson et quelque chose à manger dans un café.",
      words: [["pedir", "commander", "Quiero pedir, por favor."], ["un café con leche", "un café au lait", "Un café con leche, por favor."], ["para llevar", "à emporter", "Un café para llevar."], ["la cuenta", "l'addition", "La cuenta, por favor."], ["una tostada", "une tartine grillée", "Una tostada con tomate, por favor."], ["la tarjeta", "la carte bancaire", "¿Puedo pagar con tarjeta?"]],
      phrases: [["Quisiera un café, por favor.", "Je voudrais un café, s'il vous plaît."], ["Para tomar aquí, por favor.", "Sur place, s'il vous plaît."], ["¿Cuánto es?", "C'est combien ?"], ["¿Puedo pagar con tarjeta?", "Je peux payer par carte ?"]],
      role: { ai: "a waiter in a café", user: "a customer", goal: "Pide una bebida y algo de comer, di si es para tomar aquí o para llevar, y paga.", opening: "¡Hola, buenos días! ¿Qué le sirvo?" },
      script: [
        { ai: "¡Hola, buenos días! ¿Qué le sirvo?", fr: "Bonjour ! Qu'est-ce que je vous sers ?", replies: ["Quisiera un café con leche, por favor.", "Un café solo, por favor."] },
        { ai: "Muy bien. ¿Algo de comer?", fr: "Très bien. Quelque chose à manger ?", replies: ["Sí, una tostada con tomate, por favor.", "No, gracias."] },
        { ai: "¿Para tomar aquí o para llevar?", fr: "Sur place ou à emporter ?", replies: ["Para tomar aquí, por favor.", "Para llevar, por favor."] },
        { ai: "Son cuatro euros con cincuenta. ¿Cómo va a pagar?", fr: "Ça fait 4,50 €. Comment allez-vous payer ?", replies: ["¿Puedo pagar con tarjeta?", "Con tarjeta, por favor."] }
      ]
    },
    {
      id: "es-b3", icon: "🧭", title: "Preguntar el camino", fr: "Demander son chemin",
      scenario: "Vous êtes perdu dans une ville et cherchez la gare.",
      words: [["todo recto", "tout droit", "Siga todo recto dos minutos."], ["girar a la izquierda", "tourner à gauche", "Gire a la izquierda en el banco."], ["la esquina", "le coin", "Está en la esquina."], ["al lado de", "à côté de", "Está al lado del museo."], ["lejos", "loin", "¿Está lejos de aquí?"], ["el cruce", "le carrefour", "Gire a la derecha en el cruce."]],
      phrases: [["Perdone, ¿dónde está la estación?", "Excusez-moi, où est la gare ?"], ["¿Está lejos de aquí?", "C'est loin d'ici ?"], ["¿Me lo puede enseñar en el mapa?", "Pouvez-vous me le montrer sur la carte ?"], ["¡Muchas gracias por su ayuda!", "Merci beaucoup pour votre aide !"]],
      role: { ai: "a local person in the street", user: "a lost tourist", goal: "Pregunta cómo llegar a la estación de tren, si está lejos, y da las gracias.", opening: "Hola, parece un poco perdido. ¿Le puedo ayudar?" },
      script: [
        { ai: "Hola, parece un poco perdido. ¿Le puedo ayudar?", fr: "Bonjour, vous avez l'air un peu perdu. Je peux vous aider ?", replies: ["Sí, por favor. ¿Dónde está la estación de tren?", "Perdone, busco la estación."] },
        { ai: "Siga todo recto y luego gire a la izquierda en el banco.", fr: "Continuez tout droit, puis tournez à gauche à la banque.", replies: ["¿Está lejos de aquí?", "De acuerdo, todo recto y a la izquierda en el banco."] },
        { ai: "No, está a unos cinco minutos a pie.", fr: "Non, c'est à environ cinq minutes à pied.", replies: ["Genial. ¿Hay una cafetería cerca de la estación?", "Perfecto, gracias."] },
        { ai: "Sí, hay una cafetería muy buena al lado. ¡Que tenga un buen día!", fr: "Oui, il y a un très bon café juste à côté. Bonne journée !", replies: ["¡Muchas gracias por su ayuda! Igualmente.", "¡Gracias, adiós!"] }
      ]
    },
    {
      id: "es-b4", icon: "👕", title: "Comprar ropa", fr: "Acheter des vêtements",
      scenario: "Vous cherchez une chemise dans un magasin de vêtements.",
      words: [["la talla", "la taille", "¿Qué talla usa?"], ["probarse", "essayer", "¿Me la puedo probar?"], ["el probador", "la cabine d'essayage", "El probador está allí."], ["demasiado pequeño", "trop petit", "Es demasiado pequeño para mí."], ["más barato", "moins cher", "¿Tiene algo más barato?"], ["las rebajas", "les soldes", "Esta camisa está de rebajas."]],
      phrases: [["Busco una camisa.", "Je cherche une chemise."], ["¿Me la puedo probar?", "Je peux l'essayer ?"], ["¿La tiene en talla M?", "Vous l'avez en M ?"], ["Me la llevo.", "Je la prends."]],
      role: { ai: "a shop assistant in a clothes shop", user: "a customer", goal: "Pide una camisa de tu talla y de tu color, pruébatela y decide si la compras.", opening: "¡Hola! ¿Busca algo en particular?" },
      script: [
        { ai: "¡Hola! ¿Busca algo en particular?", fr: "Bonjour ! Vous cherchez quelque chose en particulier ?", replies: ["Sí, busco una camisa.", "Busco una camisa azul."] },
        { ai: "Tenemos estas. ¿Qué talla usa?", fr: "Nous avons celles-ci. Quelle taille faites-vous ?", replies: ["Uso la talla M.", "¿La tiene en talla M?"] },
        { ai: "Aquí tiene. ¿Se la quiere probar?", fr: "Voilà. Vous voulez l'essayer ?", replies: ["Sí, por favor. ¿Dónde está el probador?", "Sí, ¿me la puedo probar?"] },
        { ai: "¿Qué tal? ¿Le queda bien?", fr: "Alors ? Elle vous va ?", replies: ["Es perfecta. Me la llevo.", "Es demasiado pequeña. ¿Tiene una talla L?"] }
      ]
    },
    {
      id: "es-b5", icon: "⏰", title: "Tu rutina", fr: "Votre routine",
      scenario: "Un collègue espagnol vous pose des questions sur votre journée type.",
      words: [["despertarse", "se réveiller", "Me despierto a las siete."], ["el desayuno", "le petit-déjeuner", "Desayuno en casa."], ["el trayecto", "le trajet", "Mi trayecto dura media hora."], ["normalmente", "d'habitude", "Normalmente trabajo hasta las seis."], ["la hora de comer", "la pause déjeuner", "Mi hora de comer es a la una."], ["acostarse", "se coucher", "Me acuesto a las once."]],
      phrases: [["Normalmente me despierto a las siete.", "D'habitude je me réveille à sept heures."], ["Voy al trabajo en autobús.", "Je vais au travail en bus."], ["Por la noche, descanso.", "Le soir, je me repose."], ["¿Y tú?", "Et toi ?"]],
      role: { ai: "a new colleague", user: "yourself", goal: "Describe tu día normal (mañana, trabajo, noche) con «normalmente» y «luego».", opening: "Oye, cuéntame, ¿cómo es un día normal para ti?" },
      script: [
        { ai: "Oye, cuéntame, ¿cómo es un día normal para ti?", fr: "Dis-moi, à quoi ressemble une journée normale pour toi ?", replies: ["Normalmente me despierto a las siete y desayuno.", "Me despierto temprano, a las seis y media."] },
        { ai: "¿Y cómo vas al trabajo?", fr: "Et comment vas-tu au travail ?", replies: ["Voy al trabajo en autobús. Tardo treinta minutos.", "Voy en tren."] },
        { ai: "¿Qué haces a la hora de comer?", fr: "Que fais-tu à la pause déjeuner ?", replies: ["Como con mis compañeros a la una.", "Normalmente como un sándwich en la oficina."] },
        { ai: "¿Y por la noche?", fr: "Et le soir ?", replies: ["Por la noche, cocino y veo una serie.", "Descanso y me acuesto a las once. ¿Y tú?"] }
      ]
    },
    {
      id: "es-b6", icon: "🍽️", title: "En el restaurante", fr: "Au restaurant",
      scenario: "Vous dînez dans un restaurant et commandez un repas complet.",
      words: [["una mesa para dos", "une table pour deux", "Una mesa para dos, por favor."], ["la carta", "la carte", "¿Nos trae la carta?"], ["de primero", "en entrée", "De primero, la sopa."], ["de segundo", "en plat principal", "De segundo, el pollo."], ["el postre", "le dessert", "Sin postre, gracias."], ["la cuenta", "l'addition", "La cuenta, por favor."]],
      phrases: [["Una mesa para dos, por favor.", "Une table pour deux, s'il vous plaît."], ["Para mí, el pollo, por favor.", "Pour moi, le poulet, s'il vous plaît."], ["¿Me trae un poco de agua?", "Vous m'apportez un peu d'eau ?"], ["La cuenta, por favor.", "L'addition, s'il vous plaît."]],
      role: { ai: "a waiter in a restaurant", user: "a customer", goal: "Pide una mesa, un plato principal y una bebida, y luego la cuenta.", opening: "¡Buenas noches! Bienvenidos. ¿Tienen reserva?" },
      script: [
        { ai: "¡Buenas noches! Bienvenidos. ¿Tienen reserva?", fr: "Bonsoir ! Bienvenue. Avez-vous réservé ?", replies: ["No. Una mesa para dos, por favor.", "Sí, una mesa para dos a nombre de Martin."] },
        { ai: "Perfecto, síganme. ¿Ya saben qué van a pedir?", fr: "Parfait, suivez-moi. Vous savez déjà ce que vous allez commander ?", replies: ["Sí, para mí el pollo, por favor.", "Sí, yo quiero el pescado, por favor."] },
        { ai: "Muy buena elección. ¿Y para beber?", fr: "Très bon choix. Et comme boisson ?", replies: ["¿Me trae un poco de agua, por favor?", "Una copa de vino tinto, por favor."] },
        { ai: "¿Qué tal la comida?", fr: "Le repas vous a plu ?", replies: ["Estaba buenísima. La cuenta, por favor.", "Muy rica, gracias."] }
      ]
    },
    {
      id: "es-b7", icon: "👨‍👩‍👧", title: "Familia y amigos", fr: "Famille et amis",
      scenario: "Vous montrez des photos et parlez de vos proches.",
      words: [["el hermano", "le frère", "Mi hermano es mayor que yo."], ["la prima", "la cousine", "Mi prima vive en Canadá."], ["el mejor amigo", "le meilleur ami", "Este es mi mejor amigo, Léo."], ["casado", "marié", "Mi hermana está casada."], ["divertido", "drôle", "Es muy divertido."], ["parecerse a", "ressembler à", "Te pareces a tu madre."]],
      phrases: [["Esta es mi hermana.", "Voici ma sœur."], ["Tiene dos años más que yo.", "Elle a deux ans de plus que moi."], ["Nos vemos todos los fines de semana.", "On se voit tous les week-ends."], ["¿Tienes hermanos?", "As-tu des frères et sœurs ?"]],
      role: { ai: "a friend looking at your photos", user: "yourself", goal: "Describe a dos personas cercanas: quiénes son, su edad y cómo son.", opening: "¡Qué foto tan bonita! ¿Quién es?" },
      script: [
        { ai: "¡Qué foto tan bonita! ¿Quién es?", fr: "Quelle jolie photo ! C'est qui ?", replies: ["Esta es mi hermana. Se llama Emma.", "Es mi mejor amiga, Léa."] },
        { ai: "¿Cuántos años tiene?", fr: "Quel âge a-t-elle ?", replies: ["Tiene dos años más que yo.", "Tiene veintiocho años."] },
        { ai: "¿Y cómo es?", fr: "Et comment est-elle ?", replies: ["Es muy divertida y muy amable.", "Es tranquila y muy inteligente."] },
        { ai: "¿La ves a menudo?", fr: "Tu la vois souvent ?", replies: ["Sí, nos vemos todos los fines de semana.", "No mucho, vive en otra ciudad."] }
      ]
    },
    {
      id: "es-b8", icon: "🎟️", title: "Planes para el fin de semana", fr: "Projets du week-end",
      scenario: "Vous parlez de vos projets pour le week-end avec un ami.",
      words: [["ir a + infinitivo", "aller faire (futur proche)", "Voy a visitar a mis padres."], ["descansar", "se reposer", "Quiero descansar este fin de semana."], ["el concierto", "le concert", "Vamos a un concierto."], ["hacer senderismo", "faire de la randonnée", "Me encanta hacer senderismo."], ["libre", "libre", "¿Estás libre el domingo?"], ["quizás", "peut-être", "Quizás podemos comer juntos."]],
      phrases: [["¿Qué vas a hacer este fin de semana?", "Que vas-tu faire ce week-end ?"], ["Voy a ver una película.", "Je vais voir un film."], ["¿Estás libre el sábado?", "Tu es libre samedi ?"], ["¡Qué buen plan!", "Ça a l'air génial !"]],
      role: { ai: "a friend chatting on Friday afternoon", user: "yourself", goal: "Explica tus planes con «voy a…» e invita a tu amigo a una actividad.", opening: "¡Por fin es viernes! ¿Tienes planes para el fin de semana?" },
      script: [
        { ai: "¡Por fin es viernes! ¿Tienes planes para el fin de semana?", fr: "Enfin vendredi ! Tu as des projets pour le week-end ?", replies: ["Sí, el sábado voy a visitar a mis padres.", "No mucho, quiero descansar."] },
        { ai: "¡Qué bien! ¿Y el domingo?", fr: "Sympa ! Et dimanche ?", replies: ["Voy a hacer senderismo. ¿Quieres venir?", "Quizás voy a ver una película."] },
        { ai: "¡Me encantaría! ¿A qué hora?", fr: "Avec plaisir ! À quelle heure ?", replies: ["Nos vemos a las nueve de la mañana.", "¿Estás libre a las diez?"] },
        { ai: "Perfecto. ¡Nos vemos el domingo!", fr: "Parfait. À dimanche !", replies: ["¡Qué buen plan! Hasta el domingo.", "¡Genial, que pases un buen sábado!"] }
      ]
    }
  ],

  intermediate: [
    {
      id: "es-i1", icon: "🏨", title: "En el hotel", fr: "Arriver à l'hôtel",
      scenario: "Vous arrivez à votre hôtel et faites votre enregistrement.",
      words: [["la reserva", "la réservation", "Tengo una reserva a nombre de Dupont."], ["registrarse", "s'enregistrer", "¿A qué hora puedo registrarme?"], ["una habitación doble", "une chambre double", "Reservé una habitación doble."], ["el desayuno incluido", "le petit-déjeuner compris", "¿El desayuno está incluido?"], ["la contraseña del wifi", "le mot de passe du wifi", "¿Me da la contraseña del wifi?"], ["la salida", "le départ", "La salida es a las once."]],
      phrases: [["Tengo una reserva a nombre de…", "J'ai une réservation au nom de…"], ["¿El desayuno está incluido?", "Le petit-déjeuner est-il compris ?"], ["¿A qué hora hay que dejar la habitación?", "À quelle heure faut-il libérer la chambre ?"], ["¿Podría darme una habitación tranquila?", "Pourriez-vous me donner une chambre calme ?"]],
      role: { ai: "a hotel receptionist", user: "a guest arriving", goal: "Regístrate, pregunta por el desayuno, el wifi y la hora de salida, y haz una petición especial.", opening: "Buenas tardes y bienvenido al Hotel Mirador. ¿En qué puedo ayudarle?" },
      script: [
        { ai: "Buenas tardes y bienvenido al Hotel Mirador. ¿En qué puedo ayudarle?", fr: "Bonjour et bienvenue à l'Hôtel Mirador. Que puis-je faire pour vous ?", replies: ["Hola, tengo una reserva a nombre de Dupont.", "Buenas tardes, quisiera registrarme."] },
        { ai: "Sí, una habitación doble para tres noches. ¿Me deja su pasaporte?", fr: "Oui, une chambre double pour trois nuits. Vous me donnez votre passeport ?", replies: ["Claro, aquí tiene. ¿El desayuno está incluido?", "Por supuesto. Aquí está."] },
        { ai: "El desayuno está incluido, de siete a diez. ¿Algo más?", fr: "Le petit-déjeuner est compris, de 7 h à 10 h. Autre chose ?", replies: ["¿Podría darme una habitación tranquila?", "¿A qué hora hay que dejar la habitación?"] },
        { ai: "Sin problema. La salida es a las once. Aquí tiene su llave.", fr: "Pas de problème. Le départ est à 11 h. Voici votre clé.", replies: ["Gracias. ¿Me da la contraseña del wifi?", "Perfecto, muchas gracias."] }
      ]
    },
    {
      id: "es-i2", icon: "🩺", title: "En el médico", fr: "Chez le médecin",
      scenario: "Vous êtes malade en voyage et consultez un médecin.",
      words: [["el síntoma", "le symptôme", "¿Qué síntomas tiene?"], ["el dolor de garganta", "le mal de gorge", "Tengo dolor de garganta."], ["la fiebre", "la fièvre", "Anoche tuve fiebre."], ["estar mareado", "avoir la tête qui tourne", "Estoy mareado cuando me levanto."], ["la receta", "l'ordonnance", "Aquí tiene la receta."], ["ser alérgico a", "être allergique à", "Soy alérgico a la penicilina."]],
      phrases: [["No me encuentro bien desde el lunes.", "Je ne me sens pas bien depuis lundi."], ["Me duele aquí.", "J'ai mal ici."], ["Soy alérgico a…", "Je suis allergique à…"], ["¿Cada cuánto tengo que tomarlo?", "À quelle fréquence dois-je le prendre ?"]],
      role: { ai: "a general doctor", user: "a patient", goal: "Describe tus síntomas, di desde cuándo, menciona una alergia y pregunta cómo tomar el medicamento.", opening: "Buenos días, siéntese. ¿Qué le pasa?" },
      script: [
        { ai: "Buenos días, siéntese. ¿Qué le pasa?", fr: "Bonjour, asseyez-vous. Qu'est-ce qui vous arrive ?", replies: ["No me encuentro bien desde el lunes.", "Tengo dolor de garganta y de cabeza."] },
        { ai: "Entiendo. ¿Tiene fiebre?", fr: "Je vois. Avez-vous de la fièvre ?", replies: ["Sí, anoche tuve fiebre.", "No, pero a veces estoy mareado."] },
        { ai: "¿Es alérgico a algún medicamento?", fr: "Êtes-vous allergique à un médicament ?", replies: ["Sí, soy alérgico a la penicilina.", "No, no soy alérgico a nada."] },
        { ai: "Bien, aquí tiene la receta. Descanse y beba mucha agua.", fr: "Bien, voici l'ordonnance. Reposez-vous et buvez beaucoup d'eau.", replies: ["¿Cada cuánto tengo que tomarlo?", "Gracias, doctor. ¿Tengo que volver la semana que viene?"] }
      ]
    },
    {
      id: "es-i3", icon: "💼", title: "Entrevista de trabajo", fr: "Entretien d'embauche",
      scenario: "Vous passez un premier entretien pour un poste dans une entreprise espagnole.",
      words: [["la experiencia", "l'expérience", "Tengo tres años de experiencia."], ["el punto fuerte", "le point fort", "Mi punto fuerte es la organización."], ["el punto débil", "le point faible", "Mi punto débil es que soy perfeccionista."], ["trabajar en equipo", "travailler en équipe", "Me gusta trabajar en equipo."], ["encargarse de", "être responsable de", "Me encargaba de las redes sociales."], ["las habilidades", "les compétences", "Quiero desarrollar mis habilidades."]],
      phrases: [["Llevo tres años trabajando en marketing.", "Je travaille dans le marketing depuis trois ans."], ["Me encargaba de…", "J'étais responsable de…"], ["Este puesto me interesa mucho.", "Ce poste m'intéresse beaucoup."], ["¿Podría contarme más sobre el equipo?", "Pourriez-vous m'en dire plus sur l'équipe ?"]],
      role: { ai: "a friendly HR manager interviewing a candidate", user: "a job candidate", goal: "Presenta tu experiencia, da un punto fuerte y un punto débil, y haz una pregunta sobre el puesto.", opening: "Gracias por venir. ¿Podría empezar hablándome un poco de usted?" },
      script: [
        { ai: "Gracias por venir. ¿Podría empezar hablándome un poco de usted?", fr: "Merci d'être venu. Pouvez-vous commencer par vous présenter ?", replies: ["Claro. Llevo tres años trabajando en marketing.", "Por supuesto. Estudié empresariales y trabajo en ventas."] },
        { ai: "¿Cuál diría que es su principal punto fuerte?", fr: "Quel est votre principal point fort ?", replies: ["Soy muy organizado y me gusta trabajar en equipo.", "Aprendo rápido y me gustan los retos."] },
        { ai: "¿Y un punto débil?", fr: "Et un point faible ?", replies: ["A veces soy un poco perfeccionista.", "Me cuesta hablar en público, pero estoy mejorando."] },
        { ai: "Muy bien. ¿Tiene alguna pregunta para mí?", fr: "Très bien. Avez-vous des questions ?", replies: ["¿Podría contarme más sobre el equipo?", "Sí, ¿cómo es un día normal en este puesto?"] }
      ]
    },
    {
      id: "es-i4", icon: "📞", title: "Quedar por teléfono", fr: "S'organiser au téléphone",
      scenario: "Vous appelez un ami pour organiser une sortie.",
      words: [["quedar", "se donner rendez-vous", "¿Quedamos esta semana?"], ["venir bien", "arranger", "¿Te viene bien el jueves?"], ["estar ocupado", "être occupé", "Estoy ocupado el miércoles."], ["mejor", "plutôt", "Mejor el viernes."], ["reservar", "réserver", "Reservo una mesa."], ["mandar un mensaje", "envoyer un message", "Te mando la dirección por mensaje."]],
      phrases: [["¿Estás libre el jueves por la noche?", "Tu es libre jeudi soir ?"], ["Ese día no me viene bien.", "Ce jour-là ne m'arrange pas."], ["¿Qué tal el viernes?", "Et vendredi ?"], ["Te mando los detalles por mensaje.", "Je t'envoie les détails par message."]],
      role: { ai: "an old friend you call on the phone", user: "yourself", goal: "Propón un plan, acuerda un día y una hora con tu amigo, y elige un lugar.", opening: "¡Hola! ¡Cuánto tiempo! ¿Qué tal estás?" },
      script: [
        { ai: "¡Hola! ¡Cuánto tiempo! ¿Qué tal estás?", fr: "Salut ! Ça fait longtemps ! Comment tu vas ?", replies: ["¡Muy bien, gracias! Tenemos que vernos. ¿Estás libre el jueves?", "¡Bien! ¿Quieres quedar esta semana?"] },
        { ai: "El jueves no me viene bien, estoy ocupado.", fr: "Jeudi ne m'arrange pas, je suis occupé.", replies: ["¿Qué tal el viernes?", "No pasa nada. ¿Y el sábado?"] },
        { ai: "El viernes, perfecto. ¿Adónde vamos?", fr: "Vendredi, parfait. On va où ?", replies: ["Vamos al nuevo restaurante italiano. Yo reservo.", "¿Qué tal la cafetería cerca de la estación?"] },
        { ai: "¡Me parece bien! ¿A qué hora?", fr: "Ça me va ! À quelle heure ?", replies: ["¿Sobre las siete? Te mando los detalles por mensaje.", "A las ocho."] }
      ]
    },
    {
      id: "es-i5", icon: "🧳", title: "Maleta perdida", fr: "Bagage perdu",
      scenario: "Votre valise n'est pas arrivée à l'aéroport. Vous faites une réclamation.",
      words: [["la maleta", "la valise", "Mi maleta no ha llegado."], ["la etiqueta", "l'étiquette", "Aquí tiene la etiqueta de la maleta."], ["describir", "décrire", "¿Puede describir su maleta?"], ["con retraso", "en retard", "Mi vuelo llegó con retraso."], ["entregar", "livrer", "¿Pueden entregarla en mi hotel?"], ["la indemnización", "l'indemnisation", "¿Tengo derecho a una indemnización?"]],
      phrases: [["Mi maleta no ha llegado.", "Ma valise n'est pas arrivée."], ["Es una maleta grande y negra con una cinta roja.", "C'est une grande valise noire avec un ruban rouge."], ["¿Podrían llevarla a mi hotel?", "Pourriez-vous l'apporter à mon hôtel ?"], ["¿Cuánto tiempo tardará?", "Combien de temps cela prendra-t-il ?"]],
      role: { ai: "an airline baggage service agent", user: "a passenger whose suitcase is missing", goal: "Explica el problema, describe tu maleta, da la dirección de tu hotel y pregunta cuándo la recibirás.", opening: "Hola, servicio de equipajes. ¿En qué puedo ayudarle?" },
      script: [
        { ai: "Hola, servicio de equipajes. ¿En qué puedo ayudarle?", fr: "Bonjour, service bagages. Que puis-je faire pour vous ?", replies: ["Hola, mi maleta no ha llegado.", "Buenas, creo que han perdido mi maleta."] },
        { ai: "Lo siento mucho. ¿Puede describir su maleta?", fr: "Je suis désolé. Pouvez-vous décrire votre valise ?", replies: ["Es una maleta grande y negra con una cinta roja.", "Es una maleta pequeña y azul con ruedas."] },
        { ai: "Gracias. ¿Dónde se aloja?", fr: "Merci. Où logez-vous ?", replies: ["En el Hotel Mirador. ¿Podrían llevarla allí?", "En casa de un amigo, en el centro."] },
        { ai: "Se la llevaremos en cuanto la encontremos.", fr: "Nous vous l'apporterons dès que nous l'aurons retrouvée.", replies: ["¿Cuánto tiempo tardará?", "Gracias. ¿Tengo derecho a una indemnización por el retraso?"] }
      ]
    },
    {
      id: "es-i6", icon: "🎬", title: "Películas y series", fr: "Films et séries",
      scenario: "Vous discutez de vos films et séries préférés.",
      words: [["la trama", "l'intrigue", "La trama es muy original."], ["recomendar", "recommander", "Te recomiendo esta serie."], ["aburrido", "ennuyeux", "El final fue un poco aburrido."], ["engancharse", "devenir accro", "Me enganché a la serie."], ["la actriz", "l'actrice", "La actriz principal es genial."], ["el spoiler", "le spoiler", "¡Nada de spoilers, por favor!"]],
      phrases: [["¿Has visto…?", "As-tu vu… ?"], ["Trata de una familia que…", "Ça parle d'une famille qui…"], ["Te la recomiendo sin duda.", "Je te la recommande sans hésiter."], ["¡Nada de spoilers, por favor!", "Pas de spoilers, s'il te plaît !"]],
      role: { ai: "a colleague who loves films", user: "yourself", goal: "Recomienda una película o una serie: de qué trata, por qué te gusta, y pide una recomendación.", opening: "Necesito algo nuevo para ver esta noche. ¿Alguna recomendación?" },
      script: [
        { ai: "Necesito algo nuevo para ver esta noche. ¿Alguna recomendación?", fr: "J'ai besoin de quelque chose à regarder ce soir. Des idées ?", replies: ["¿Has visto alguna serie española? Hay una muy buena.", "¡Sí! Tienes que ver una serie que me encanta."] },
        { ai: "No, no la he visto. ¿De qué trata?", fr: "Non, je ne l'ai pas vue. Ça parle de quoi ?", replies: ["Trata de una familia que tiene un restaurante.", "Trata de un detective en Madrid."] },
        { ai: "Suena interesante. ¿Por qué te gusta?", fr: "Ça a l'air intéressant. Pourquoi tu aimes ?", replies: ["La trama es muy original y los actores son geniales.", "Es divertida y los personajes son muy buenos."] },
        { ai: "¡Genial, la voy a ver! ¿Algo más?", fr: "Super, je vais la regarder ! Autre chose ?", replies: ["¿Y tú? ¿Qué has visto últimamente?", "Te la recomiendo sin duda. ¡Nada de spoilers!"] }
      ]
    },
    {
      id: "es-i7", icon: "🏠", title: "Alquilar un piso", fr: "Louer un appartement",
      scenario: "Vous visitez un appartement à louer et posez des questions au propriétaire.",
      words: [["el alquiler", "le loyer", "¿Cuánto es el alquiler?"], ["la fianza", "la caution", "La fianza es de un mes."], ["los gastos", "les charges", "¿Los gastos están incluidos?"], ["el propietario", "le propriétaire", "El propietario vive cerca."], ["amueblado", "meublé", "¿El piso está amueblado?"], ["el contrato", "le bail", "El contrato es de un año."]],
      phrases: [["¿Cuánto es el alquiler al mes?", "Combien coûte le loyer par mois ?"], ["¿Los gastos están incluidos?", "Les charges sont-elles comprises ?"], ["¿Cuándo está disponible?", "Quand est-il disponible ?"], ["¿Se admiten mascotas?", "Les animaux sont-ils acceptés ?"]],
      role: { ai: "a landlord showing a flat", user: "a potential tenant", goal: "Pregunta por el alquiler, los gastos, la fianza y la fecha de disponibilidad, y di si te interesa.", opening: "¡Pase, pase! Este es el salón. ¿Qué le parece?" },
      script: [
        { ai: "¡Pase, pase! Este es el salón. ¿Qué le parece?", fr: "Entrez ! Voici le salon. Qu'en pensez-vous ?", replies: ["Tiene mucha luz. ¿Cuánto es el alquiler al mes?", "Es bonito. ¿Está amueblado?"] },
        { ai: "Son novecientos euros al mes.", fr: "C'est 900 euros par mois.", replies: ["¿Los gastos están incluidos?", "¿Y cuánto es la fianza?"] },
        { ai: "Los gastos no están incluidos, pero internet sí.", fr: "Les charges ne sont pas comprises, mais Internet oui.", replies: ["De acuerdo. ¿Cuándo está disponible?", "Entiendo. ¿Se admiten mascotas?"] },
        { ai: "Está disponible a partir del uno del mes que viene.", fr: "Il est disponible à partir du 1er du mois prochain.", replies: ["Perfecto, me interesa mucho.", "Tengo que pensarlo. ¿Puedo llamarle mañana?"] }
      ]
    },
    {
      id: "es-i8", icon: "📦", title: "Reclamar con educación", fr: "Faire une réclamation",
      scenario: "Un produit commandé est arrivé abîmé. Vous appelez le service client.",
      words: [["dañado", "abîmé", "La caja llegó dañada."], ["el reembolso", "le remboursement", "Quisiera un reembolso."], ["el cambio", "l'échange", "¿Pueden enviarme un cambio?"], ["el número de pedido", "le numéro de commande", "Mi número de pedido es 4521."], ["disculparse", "s'excuser", "Nos disculpamos por las molestias."], ["decepcionado", "déçu", "Estoy bastante decepcionado."]],
      phrases: [["Llamo por un pedido que recibí.", "J'appelle au sujet d'une commande reçue."], ["Desgraciadamente, llegó dañado.", "Malheureusement, il est arrivé abîmé."], ["Quisiera un reembolso, por favor.", "Je voudrais un remboursement, s'il vous plaît."], ["¿Podrían enviarme otro?", "Pourriez-vous m'en envoyer un autre ?"]],
      role: { ai: "a customer service agent", user: "an unhappy customer", goal: "Explica el problema con educación, da tu número de pedido y consigue un reembolso o un cambio.", opening: "Gracias por llamar al servicio de atención al cliente, le atiende Alex. ¿En qué puedo ayudarle?" },
      script: [
        { ai: "Gracias por llamar al servicio de atención al cliente, le atiende Alex. ¿En qué puedo ayudarle?", fr: "Merci d'appeler le service client, Alex à l'appareil. Comment puis-je vous aider ?", replies: ["Hola, llamo por un pedido que recibí ayer.", "Buenas, tengo un problema con mi pedido."] },
        { ai: "Siento oír eso. ¿Cuál es el problema?", fr: "Désolé de l'apprendre. Quel est le problème ?", replies: ["Desgraciadamente, la lámpara llegó dañada.", "La pantalla está rota. Estoy bastante decepcionado."] },
        { ai: "¿Me puede dar su número de pedido, por favor?", fr: "Pouvez-vous me donner votre numéro de commande ?", replies: ["Sí, es el 4521.", "Claro, mi número de pedido es 4521."] },
        { ai: "¿Prefiere un reembolso o un cambio?", fr: "Préférez-vous un remboursement ou un échange ?", replies: ["Prefiero un cambio, por favor.", "Un reembolso, por favor. ¿Cuánto tardará?"] }
      ]
    }
  ],

  advanced: [
    {
      id: "es-a1", icon: "💻", title: "Teletrabajo: ¿a favor o en contra?", fr: "Débattre du télétravail",
      scenario: "Vous débattez des avantages et inconvénients du télétravail.",
      words: [["la productividad", "la productivité", "La productividad puede aumentar en casa."], ["la conciliación", "l'équilibre vie pro/perso", "El teletrabajo mejora la conciliación."], ["el aislamiento", "l'isolement", "El aislamiento es un riesgo real."], ["sostener que", "soutenir que", "Algunos sostienen que la oficina fomenta la creatividad."], ["por otro lado", "d'un autre côté", "Por otro lado, los trayectos agotan."], ["híbrido", "hybride", "Un modelo híbrido parece ideal."]],
      phrases: [["Entiendo tu punto de vista, pero…", "Je comprends ton point de vue, mais…"], ["Desde mi punto de vista…", "De mon point de vue…"], ["Es un buen argumento.", "C'est un bon argument."], ["Depende de la persona.", "Ça dépend des personnes."]],
      role: { ai: "a colleague who prefers working at the office", user: "yourself", goal: "Defiende tu opinión sobre el teletrabajo con al menos dos argumentos y responde a los contraargumentos.", opening: "Sinceramente, creo que todos deberíamos volver a la oficina a tiempo completo. ¿No estás de acuerdo?" },
      script: [
        { ai: "Sinceramente, creo que todos deberíamos volver a la oficina a tiempo completo. ¿No estás de acuerdo?", fr: "Franchement, je pense qu'on devrait tous revenir au bureau à plein temps. Tu n'es pas d'accord ?", replies: ["Entiendo tu punto de vista, pero el teletrabajo mejora la conciliación.", "No del todo. Desde mi punto de vista, un modelo híbrido es mejor."] },
        { ai: "¿Pero no crees que en casa la gente es menos productiva?", fr: "Mais tu ne penses pas qu'on est moins productif chez soi ?", replies: ["En realidad, varios estudios dicen que la productividad puede aumentar en casa.", "Depende de la persona y del trabajo."] },
        { ai: "Vale. ¿Y el aislamiento?", fr: "D'accord. Et l'isolement ?", replies: ["Es un buen argumento. Por eso dos días en la oficina es lo ideal.", "El aislamiento es un riesgo real, así que los equipos necesitan reuniones frecuentes."] },
        { ai: "Entonces, ¿cuál sería tu organización ideal?", fr: "Alors, quelle serait ton organisation idéale ?", replies: ["Lo ideal sería un modelo híbrido: tres días en casa y dos en la oficina.", "Trabajaría desde casa casi siempre, con un día de equipo a la semana."] }
      ]
    },
    {
      id: "es-a2", icon: "📈", title: "Negociar un aumento", fr: "Négocier une augmentation",
      scenario: "Vous demandez une augmentation à votre responsable.",
      words: [["el aumento de sueldo", "l'augmentation de salaire", "Me gustaría hablar de un aumento de sueldo."], ["el precio de mercado", "le prix du marché", "Mi sueldo está por debajo del precio de mercado."], ["asumir", "assumer", "He asumido más responsabilidades."], ["el logro", "la réussite", "Mi mayor logro fue conseguir un nuevo cliente."], ["las restricciones presupuestarias", "les contraintes budgétaires", "Entiendo que hay restricciones presupuestarias."], ["la contraoferta", "la contre-proposition", "Le hago una contraoferta."]],
      phrases: [["Me gustaría hablar de mi sueldo.", "J'aimerais parler de mon salaire."], ["Durante el último año, he…", "Au cours de l'année passée, j'ai…"], ["Según mis investigaciones…", "D'après mes recherches…"], ["¿Estarías dispuesto a…?", "Serais-tu prêt à… ?"]],
      role: { ai: "your manager, friendly but careful with the budget", user: "an employee asking for a raise", goal: "Justifica un aumento con logros concretos y negocia un acuerdo si tu jefe duda.", opening: "¿Querías verme? ¿Qué pasa?" },
      script: [
        { ai: "¿Querías verme? ¿Qué pasa?", fr: "Tu voulais me voir ? Qu'est-ce qui se passe ?", replies: ["Sí, gracias por tu tiempo. Me gustaría hablar de mi sueldo.", "Quería hablar de mi puesto y de mi sueldo."] },
        { ai: "Bien. ¿Por qué crees que es el momento adecuado?", fr: "Bien. Pourquoi penses-tu que c'est le bon moment ?", replies: ["Durante el último año, he asumido más responsabilidades y he conseguido dos clientes nuevos.", "Mi mayor logro fue dirigir el nuevo proyecto con éxito."] },
        { ai: "Es verdad, pero este año tenemos restricciones presupuestarias.", fr: "C'est vrai, mais nous avons des contraintes budgétaires cette année.", replies: ["Lo entiendo. Según mis investigaciones, mi sueldo está por debajo del precio de mercado.", "¿Estarías dispuesto a un aumento más pequeño ahora y una revisión en seis meses?"] },
        { ai: "Déjame ver qué puedo hacer. ¿En qué cifra habías pensado?", fr: "Je vais voir ce que je peux faire. Quel montant avais-tu en tête ?", replies: ["Había pensado en un ocho por ciento.", "Unos tres mil euros al año sería justo."] }
      ]
    },
    {
      id: "es-a3", icon: "🥂", title: "Hacer contactos", fr: "Small talk en networking",
      scenario: "Vous êtes à un événement professionnel et engagez la conversation.",
      words: [["dedicarse a", "travailler dans", "Me dedico al diseño."], ["la empresa emergente", "la start-up", "Trabajo en una pequeña empresa emergente."], ["seguir en contacto", "rester en contact", "Sigamos en contacto."], ["agregar en LinkedIn", "ajouter sur LinkedIn", "¿Te agrego en LinkedIn?"], ["enriquecedor", "enrichissant", "La charla fue muy enriquecedora."], ["encontrarse con", "tomber sur", "Me encontré con un antiguo compañero."]],
      phrases: [["¿Qué te trae por aquí?", "Qu'est-ce qui t'amène ici ?"], ["¿Qué te ha parecido la charla?", "Qu'as-tu pensé de la conférence ?"], ["Suena fascinante.", "Ça a l'air passionnant."], ["Sigamos en contacto.", "Restons en contact."]],
      role: { ai: "a professional at a networking event", user: "yourself", goal: "Empieza una conversación, explica a qué te dedicas, muestra interés y despídete con educación.", opening: "Muy buena charla, ¿verdad? Por cierto, soy Jordi." },
      script: [
        { ai: "Muy buena charla, ¿verdad? Por cierto, soy Jordi.", fr: "Très bonne conférence, non ? Au fait, je suis Jordi.", replies: ["¡Sí, muy enriquecedora! Soy Claire, encantada.", "Totalmente. Soy Hugo. ¿Qué te trae por aquí?"] },
        { ai: "¿Y tú a qué te dedicas?", fr: "Et toi, tu fais quoi ?", replies: ["Me dedico al diseño. Trabajo en una pequeña empresa emergente en París.", "Soy jefe de proyecto en una empresa tecnológica."] },
        { ai: "Siempre he querido trabajar en ese sector. ¿Qué tal es?", fr: "J'ai toujours voulu travailler dans ce secteur. C'est comment ?", replies: ["Es exigente, pero muy gratificante. ¿Y tú?", "¡Nunca es aburrido! Cada proyecto es diferente."] },
        { ai: "Ha sido un placer charlar contigo.", fr: "Ça a été un plaisir de discuter avec toi.", replies: ["¡Igualmente! Sigamos en contacto. ¿Te agrego en LinkedIn?", "Lo mismo digo. ¡Que disfrutes del resto de la noche!"] }
      ]
    },
    {
      id: "es-a4", icon: "📊", title: "Presentar una idea en una reunión", fr: "Présenter une idée en réunion",
      scenario: "Vous proposez une nouvelle idée à votre équipe en réunion.",
      words: [["la propuesta", "la proposition", "Quiero compartir una propuesta."], ["agilizar", "simplifier, accélérer", "Esto agilizaría nuestro proceso."], ["el resultado", "le résultat", "El resultado esperado está claro."], ["responder a las dudas", "répondre aux inquiétudes", "Déjame responder a tus dudas."], ["la prueba piloto", "le test pilote", "Podríamos empezar con una prueba piloto."], ["las partes interesadas", "les parties prenantes", "Hay que implicar a las partes interesadas."]],
      phrases: [["Me gustaría proponer algo.", "J'aimerais proposer quelque chose."], ["La principal ventaja sería…", "Le principal avantage serait…"], ["Entiendo tu preocupación.", "Je comprends ton inquiétude."], ["¿Y si empezáramos con una prueba piloto?", "Et si on commençait par un test pilote ?"]],
      role: { ai: "a sceptical team leader in a meeting", user: "an employee pitching an idea", goal: "Presenta una idea concreta, explica su ventaja y responde a dos objeciones de forma convincente.", opening: "Bueno, dijiste que tenías una idea para el equipo. Adelante." },
      script: [
        { ai: "Bueno, dijiste que tenías una idea para el equipo. Adelante.", fr: "Bon, tu as dit que tu avais une idée pour l'équipe. Vas-y.", replies: ["Gracias. Me gustaría proponer un día a la semana sin reuniones.", "Me gustaría proponer una herramienta común para todos los proyectos."] },
        { ai: "Interesante. ¿Cuál sería la principal ventaja?", fr: "Intéressant. Quel serait le principal avantage ?", replies: ["La principal ventaja sería tener más tiempo para concentrarnos.", "Agilizaría nuestro proceso y ahorraríamos tiempo."] },
        { ai: "Me preocupa que eso retrase la comunicación con los clientes.", fr: "J'ai peur que ça ralentisse la communication avec les clients.", replies: ["Entiendo tu preocupación. Las urgencias se seguirían atendiendo.", "Es un buen argumento. Una persona podría estar de guardia."] },
        { ai: "Mmm. ¿Y cómo sabríamos si funciona?", fr: "Hmm. Et comment saurait-on si ça marche ?", replies: ["¿Y si empezáramos con una prueba piloto de un mes y midiéramos los resultados?", "Podríamos pedir la opinión del equipo después de un mes."] }
      ]
    },
    {
      id: "es-a5", icon: "🤖", title: "La tecnología y la IA", fr: "La technologie et l'IA",
      scenario: "Vous discutez de l'impact de l'intelligence artificielle au quotidien.",
      words: [["depender de", "dépendre de", "Dependemos demasiado del teléfono."], ["el avance", "l'avancée", "Es un gran avance tecnológico."], ["la destrucción de empleo", "la suppression d'emplois", "La destrucción de empleo preocupa a mucha gente."], ["la privacidad", "la vie privée", "La privacidad a menudo se olvida."], ["un arma de doble filo", "une arme à double tranchant", "La tecnología es un arma de doble filo."], ["estar al día", "être à jour", "Es difícil estar al día con tantos cambios."]],
      phrases: [["Es un arma de doble filo.", "C'est une arme à double tranchant."], ["Lo que me preocupa es…", "Ce qui m'inquiète, c'est…"], ["Soy optimista, pero con cautela.", "Je suis optimiste, mais prudent."], ["El tiempo lo dirá.", "L'avenir nous le dira."]],
      role: { ai: "a friend who is very enthusiastic about technology", user: "yourself", goal: "Da una opinión matizada sobre la IA con una ventaja, un riesgo y un ejemplo personal.", opening: "Ahora uso la IA para todo, es increíble. ¿Tú la usas mucho?" },
      script: [
        { ai: "Ahora uso la IA para todo, es increíble. ¿Tú la usas mucho?", fr: "J'utilise l'IA pour tout maintenant, c'est incroyable. Tu l'utilises beaucoup ?", replies: ["A veces, sobre todo para traducir o resumir textos.", "Sí, todos los días en el trabajo. Me ahorra mucho tiempo."] },
        { ai: "¿No crees que es el mayor avance de nuestra época?", fr: "Tu ne trouves pas que c'est la plus grande avancée de notre époque ?", replies: ["Quizás, pero es un arma de doble filo.", "Soy optimista, pero con cautela. Hay riesgos."] },
        { ai: "¿En qué riesgos piensas?", fr: "À quels risques penses-tu ?", replies: ["Lo que me preocupa es la privacidad y el uso de nuestros datos.", "La destrucción de empleo preocupa a mucha gente."] },
        { ai: "Entonces, ¿dónde crees que estaremos dentro de diez años?", fr: "Alors, où en serons-nous dans dix ans selon toi ?", replies: ["Es difícil decirlo. Creo que dependeremos aún más de ella. El tiempo lo dirá.", "Espero que encontremos un equilibrio entre innovación y normas."] }
      ]
    },
    {
      id: "es-a6", icon: "🗣️", title: "Una conversación difícil", fr: "Faire un retour délicat",
      scenario: "Vous devez faire un retour constructif à un collègue qui rend souvent son travail en retard.",
      words: [["sacar un tema", "aborder un sujet", "Quería sacar un tema."], ["el plazo", "l'échéance", "No cumplimos el plazo dos veces."], ["afectar a", "avoir un impact sur", "Afecta a todo el equipo."], ["estar desbordado", "être débordé", "¿Te sientes desbordado?"], ["buscar una solución", "trouver une solution", "Busquemos una solución juntos."], ["constructivo", "constructif", "Quiero que sea constructivo."]],
      phrases: [["Hay algo de lo que me gustaría hablar.", "Il y a quelque chose dont j'aimerais parler."], ["Me he dado cuenta de que…", "J'ai remarqué que…"], ["¿Cómo puedo ayudarte?", "Comment puis-je t'aider ?"], ["Hagamos un plan juntos.", "Faisons un plan ensemble."]],
      role: { ai: "a colleague who is a bit defensive at first", user: "a team lead giving feedback", goal: "Saca el tema con tacto y con hechos, escucha la explicación y llega a un acuerdo.", opening: "Hola, ¿querías hablar conmigo? ¿Va todo bien?" },
      script: [
        { ai: "Hola, ¿querías hablar conmigo? ¿Va todo bien?", fr: "Salut, tu voulais me parler ? Tout va bien ?", replies: ["Sí, tranquilo. Hay algo de lo que me gustaría hablar.", "Todo bien, solo quería charlar un momento."] },
        { ai: "Bueno… ¿de qué se trata?", fr: "D'accord… de quoi s'agit-il ?", replies: ["Me he dado cuenta de que los dos últimos informes llegaron tarde.", "Este mes no cumplimos el plazo dos veces, y eso afecta al equipo."] },
        { ai: "Pues últimamente he tenido muchísimo trabajo.", fr: "Eh bien, j'ai eu énormément de travail ces derniers temps.", replies: ["Lo entiendo. ¿Te sientes desbordado? ¿Cómo puedo ayudarte?", "Gracias por decírmelo. Revisemos juntos tu carga de trabajo."] },
        { ai: "Sí, creo que necesito ayuda para organizar las prioridades.", fr: "Oui, je crois que j'ai besoin d'aide pour organiser les priorités.", replies: ["Genial, hagamos un plan juntos esta semana.", "De acuerdo, nos vemos cada lunes para fijar las prioridades."] }
      ]
    },
    {
      id: "es-a7", icon: "📖", title: "Contar una anécdota", fr: "Raconter une anecdote",
      scenario: "Vous racontez une histoire drôle ou surprenante qui vous est arrivée.",
      words: [["resultó que", "il s'est avéré que", "Resultó que era mi vecino."], ["de repente", "tout à coup", "De repente, se fue la luz."], ["acabar + gerundio", "finir par", "Acabamos durmiendo en el coche."], ["¡qué vergüenza!", "quelle honte !", "¡Qué vergüenza pasé!"], ["mientras tanto", "pendant ce temps", "Mientras tanto, mi amigo se reía."], ["al final", "finalement", "Al final, todo salió bien."]],
      phrases: [["¡No te vas a creer lo que me pasó!", "Tu ne vas pas croire ce qui m'est arrivé !"], ["Total, que…", "Bref…"], ["De repente…", "Tout à coup…"], ["Al final, nos reímos un montón.", "Finalement, on a beaucoup ri."]],
      role: { ai: "a curious friend at dinner", user: "yourself", goal: "Cuenta una historia corta con un inicio, una sorpresa y un final, usando el pasado y conectores.", opening: "Bueno, ¿te ha pasado algo gracioso o loco últimamente?" },
      script: [
        { ai: "Bueno, ¿te ha pasado algo gracioso o loco últimamente?", fr: "Alors, il t'est arrivé quelque chose de drôle ou de fou récemment ?", replies: ["¡No te vas a creer lo que me pasó el fin de semana!", "Pues sí, me pasó algo que me dio mucha vergüenza."] },
        { ai: "¡Venga, cuéntamelo!", fr: "Vas-y, raconte !", replies: ["Estaba esperando el tren y, de repente, lo cancelaron.", "Estaba en una boda y tiré vino en el vestido de la novia."] },
        { ai: "¡No! ¿Y qué pasó después?", fr: "Non ! Et ensuite ?", replies: ["Acabamos compartiendo un taxi con un desconocido.", "Resultó que no se enfadó para nada."] },
        { ai: "¡Ja, ja! ¿Y cómo terminó?", fr: "Ha ha ! Et comment ça s'est terminé ?", replies: ["Al final, el desconocido se hizo muy amigo mío.", "Al final, nos reímos un montón toda la noche."] }
      ]
    },
    {
      id: "es-a8", icon: "🌱", title: "Medio ambiente y estilo de vida", fr: "Environnement et mode de vie",
      scenario: "Vous discutez des gestes écologiques et de leurs limites.",
      words: [["la huella de carbono", "l'empreinte carbone", "Intento reducir mi huella de carbono."], ["sostenible", "durable", "La moda sostenible es más cara."], ["reducir", "réduire", "He reducido el consumo de carne."], ["de segunda mano", "d'occasion", "Compro ropa de segunda mano."], ["el greenwashing", "l'écoblanchiment", "Ese anuncio es puro greenwashing."], ["marcar la diferencia", "faire la différence", "Los pequeños gestos pueden marcar la diferencia."]],
      phrases: [["Desde hace un tiempo intento…", "Depuis un moment, j'essaie de…"], ["Para ser sincero, podría hacer más.", "Pour être honnête, je pourrais faire plus."], ["El verdadero cambio tiene que venir de…", "Le vrai changement doit venir de…"], ["No estoy convencido de que…", "Je ne suis pas convaincu que…"]],
      role: { ai: "a friend who is very committed to ecology", user: "yourself", goal: "Explica lo que ya haces por el medio ambiente, reconoce un límite y da tu opinión sobre quién debe actuar.", opening: "Acabo de dejar de viajar en avión. ¿Y tú? ¿Haces algo por el planeta?" },
      script: [
        { ai: "Acabo de dejar de viajar en avión. ¿Y tú? ¿Haces algo por el planeta?", fr: "Je viens d'arrêter l'avion. Et toi ? Tu fais quelque chose pour la planète ?", replies: ["Intento reducir el consumo de carne y compro ropa de segunda mano.", "Algunas cosas. Voy al trabajo en bici casi todos los días."] },
        { ai: "¡Qué bien! ¿Tú también dejarías de viajar en avión?", fr: "Super ! Toi aussi, tu arrêterais l'avion ?", replies: ["Para ser sincero, podría hacer más, pero mi familia vive lejos.", "No del todo, pero viajo mucho menos que antes."] },
        { ai: "¿Crees que los gestos individuales marcan la diferencia?", fr: "Tu penses que les gestes individuels font vraiment la différence ?", replies: ["Ayudan, pero el verdadero cambio tiene que venir de las empresas y los gobiernos.", "No estoy convencido de que sean suficientes."] },
        { ai: "¿Qué te gustaría que hicieran los gobiernos?", fr: "Qu'aimerais-tu que les gouvernements fassent ?", replies: ["Que inviertan más en trenes y transporte público.", "Que acaben con el greenwashing y pongan normas claras a las empresas."] }
      ]
    }
  ]
};

/* Sujets pour la conversation libre en espagnol */
const FREE_TOPICS_ES = [
  { id: "day", icon: "☀️", title: "Ma journée", prompt: "the learner's day today",
    opening: "¡Hola! ¿Qué tal tu día? Cuéntame qué has hecho hoy.", openingFr: "Salut ! Comment se passe ta journée ? Raconte-moi ce que tu as fait aujourd'hui." },
  { id: "travel", icon: "✈️", title: "Voyages", prompt: "travel experiences and dream destinations",
    opening: "¡Hola! Hablemos de viajes. ¿Cuál es el mejor viaje que has hecho?", openingFr: "Salut ! Parlons voyages. Quel est le meilleur voyage que tu aies fait ?" },
  { id: "food", icon: "🍜", title: "Cuisine", prompt: "food, cooking and favourite dishes",
    opening: "¡Hola! Hablemos de comida. ¿Cuál es tu plato favorito? ¿Sabes cocinarlo?", openingFr: "Salut ! Parlons cuisine. Quel est ton plat préféré ? Tu sais le cuisiner ?" },
  { id: "work", icon: "💼", title: "Travail et études", prompt: "the learner's job or studies",
    opening: "¡Hola! Háblame de tu trabajo o de tus estudios. ¿A qué te dedicas?", openingFr: "Salut ! Parle-moi de ton travail ou de tes études. Que fais-tu ?" },
  { id: "music", icon: "🎧", title: "Musique et films", prompt: "music, films and series",
    opening: "¡Hola! ¿Qué música escuchas? ¿Hay alguna película o serie que te encante ahora?", openingFr: "Salut ! Quelle musique écoutes-tu ? Un film ou une série que tu adores en ce moment ?" },
  { id: "sport", icon: "⚽", title: "Sport et santé", prompt: "sport, health and wellbeing",
    opening: "¡Hola! ¿Haces deporte? ¿Qué haces para estar en forma?", openingFr: "Salut ! Tu fais du sport ? Que fais-tu pour rester en forme ?" },
  { id: "news", icon: "📰", title: "Actualité", prompt: "a current topic the learner chooses",
    opening: "¡Hola! ¿Hay alguna noticia que te haya llamado la atención últimamente?", openingFr: "Salut ! Y a-t-il une actualité qui a retenu ton attention récemment ?" },
  { id: "any", icon: "💬", title: "Sujet libre", prompt: "anything the learner wants to talk about",
    opening: "¡Hola! ¿De qué quieres hablar hoy?", openingFr: "Salut ! De quoi veux-tu parler aujourd'hui ?" }
];
