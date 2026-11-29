const QUESTIONS = [
  {
    q: "Un collègue répond « ça marche » à votre message. Trois semaines plus tard, toujours rien. Vous…",
    answers: [
      { t: "Vous relancez poliment, il y a sûrement une bonne raison", p: 0 },
      { t: "Vous relancez avec un « up 🙂 » qui ne foole personne", p: 1 },
      { t: "Vous faites le travail vous-même en le maudissant en silence", p: 2 },
      { t: "Vous mettez toute l'entreprise en copie avec le lien du message initial", p: 3 },
    ],
  },
  {
    q: "Votre rapport au « Répondre à tous » ?",
    answers: [
      { t: "Jamais. Le mail, c'est du 1-pour-1", p: 0 },
      { t: "Seulement si mon avis change le cours de l'Histoire", p: 1 },
      { t: "« Merci ! » à 47 personnes, ça ne coûte rien", p: 2 },
      { t: "J'ai déjà répondu à tous pour dire « désolé, réponse involontaire »", p: 3 },
    ],
  },
  {
    q: "La réunion qui aurait pu être un mail, c'est…",
    answers: [
      { t: "Une exception rare, ça arrive une fois par an", p: 0 },
      { t: "Un classique, mais on garde le sourire", p: 1 },
      { t: "Ma principale source de flexion des jambes à 14h", p: 2 },
      { t: "Ma créatrice de contenu : je réponds aux mails PENDANT", p: 3 },
    ],
  },
  {
    q: "Un collègue met 45 minutes à rédiger un message de 3 lignes pour demander un jour de congé. Vous…",
    answers: [
      { t: "Valido, on a tous nos rituels", p: 0 },
      { t: "Valido, mais je souligne la longueur en répondant « OK »", p: 1 },
      { t: "Valido après lui avoir demandé une réunion de cadrage", p: 2 },
      { t: "Je suis ce collègue", p: 3 },
    ],
  },
  {
    q: "Le dernier Fondant au chocolat dans le frigo commun. Il est à vous ?",
    answers: [
      { t: "Non, je l'ai même étiqueté « OFFERT À L'ÉQUIPE »", p: 0 },
      { t: "Non, et je fais un discours sur le partage", p: 1 },
      { t: "Techniquement non, mais il portait le même prénom que moi", p: 2 },
      { t: "Oui, et j'ai laissé une fausse note « périmé depuis 2019 »", p: 3 },
    ],
  },
  {
    q: "« Je t'appelle dans 5 minutes » de votre manager. Réelle signification ?",
    answers: [
      { t: "Un appel dans 5 minutes, le monde est bien fait", p: 0 },
      { t: "Un appel entre 5 et 30 minutes", p: 1 },
      { t: "Un appel dans 5 minutes, pour me dire « on se rappelle plus tard »", p: 2 },
      { t: "Le début d'une attente existentielle devant mon écran éteint", p: 3 },
    ],
  },
  {
    q: "Votre emoji signature dans les messageries pro ?",
    answers: [
      { t: "👍 sobre et professionnel", p: 0 },
      { t: "🙂 — cette mignonne qui n'en pense pas moins", p: 1 },
      { t: "🎉 à chaque phrase, même « je parte au guerfa »", p: 2 },
      { t: "Je réponds uniquement en emojis, et le moine des 1000 yards", p: 3 },
    ],
  },
  {
    q: "17h58. Quelqu'un lance « juste un dernier point » en réunion. Vous…",
    answers: [
      { t: "Vous écoutez, le dernier point est parfois le meilleur", p: 0 },
      { t: "Vous notez l'heure sur votre carnet de vengeance", p: 1 },
      { t: "Vous allumez votre webcam pour « coupure de courant »", p: 2 },
      { t: "Vous êtes déjà parti·e, votre statut est « hors ligne » depuis 17h00", p: 3 },
    ],
  },
  {
    q: "Combien d'onglets ouverts en ce moment ?",
    answers: [
      { t: "Moins de 10, mon esprit est propre", p: 0 },
      { t: "10 à 30, c'est maîtrisé", p: 1 },
      { t: "30 à 70, je fonctionne en chaos organisé", p: 2 },
      { t: "Le navigateur affiche juste « 🤷 » et une toupie", p: 3 },
    ],
  },
  {
    q: "Le frigo de la pause, c'est…",
    answers: [
      { t: "Un espace partagé, respectueux et nettoyé", p: 0 },
      { t: "Un espace partagé avec des théories non prouvées sur un yaourt de 2021", p: 1 },
      { t: "Un cimetière de boîtes dont personne n'ose jeter le contenu", p: 2 },
      { t: "Un champ de bataille, et j'ai gagné deux fois cette semaine", p: 3 },
    ],
  },
  {
    q: "On vous demande de tester un truc « vite fait, juste pour voir ». Vous…",
    answers: [
      { t: "Vous testez proprement et faites un retour", p: 0 },
      { t: "Vous testez, mais « vite fait » dure 2 heures", p: 1 },
      { t: "Vous cliquez partout et déclenchez une notification globale", p: 2 },
      { t: "Vous testez en production un vendredi à 17h55", p: 3 },
    ],
  },
  {
    q: "Votre phrase préférée en réunion ?",
    answers: [
      { t: "« Pour résumer ce qu'on vient de dire »", p: 0 },
      { t: "« Juste pour rebondir sur ce qui a été dit »", p: 1 },
      { t: "« Je vais être bref » (suivi de 12 minutes)", p: 2 },
      { t: "« Je ne veux pas jouer l'avocat du diable, MAIS »", p: 3 },
    ],
  },
  {
    q: "Le temps que vous mettez à répondre « vu »…",
    answers: [
      { t: "Moins d'une heure, je suis réactif·ve", p: 0 },
      { t: "Quelques heures, je trie par priorité", p: 1 },
      { t: "2 jours, le temps que ça devienne urgent tout seul", p: 2 },
      { t: "Je réponds au bout de 9 jours avec « Ah oui pardon, je viens de voir »", p: 3 },
    ],
  },
  {
    q: "Face à la nouvelle procédure de 12 pages, vous…",
    answers: [
      { t: "Vous la lisez en entier, sérieusement", p: 0 },
      { t: "Vous lisez le sommaire et les mots en gras", p: 1 },
      { t: "Vous la mettez dans un dossier « À lire » que vous ne rouvrirez jamais", p: 2 },
      { t: "Vous demandez à un collègue de vous la résumer oralement", p: 3 },
    ],
  },
  {
    q: "L'open space s'enflamme pour le choix du nouveau papier toilette. Vous…",
    answers: [
      { t: "Vous restez neutre, c'est plus sûr", p: 0 },
      { t: "Vous votez mais sans faire de campagne", p: 1 },
      { t: "Vous lancez un sondage à choix multiples avec des définitions", p: 2 },
      { t: "Vous avez écrit une note de 4 pages sur le sujet, avec annexes", p: 3 },
    ],
  },
];

const GRADES = [
  {
    min: 0,
    max: 9,
    titre: "Être de paix statistiquement improbable",
    texte:
      "Soit vous êtes un modèle d'humanité, soit vous n'avez jamais travaillé en entreprise. Dans les deux cas, le comité vous observe avec méfiance et un peu d'admiration.",
  },
  {
    min: 10,
    max: 17,
    titre: "Collègue correct·e, mais on vous surveille",
    texte:
      "Vous respectez les règles, vous faites les cafés, vous ne répondez pas à tous. Seulement, nous avons vu le yaourt caché derrière le pot de moutarde. Nous ne disons rien. Pour l'instant.",
  },
  {
    min: 18,
    max: 25,
    titre: "Con·ne agréé·e de niveau 1",
    texte:
      "Vous maîtrisez les fondamentaux : le « je mets en copie », le « ça marche » sans suite, le « juste un dernier point » de 17h58. Le potentiel est là, continuez ainsi.",
  },
  {
    min: 26,
    max: 33,
    titre: "Con·ne certifié·e niveau expert",
    texte:
      "Les réunions qui auraient pu être un mail vous appellent « leur maison ». Vos onglets ont leur propre code postal. Le comité s'incline.",
  },
  {
    min: 34,
    max: 41,
    titre: "Grand·e maître·tre de la connerie au bureau",
    texte:
      "Vous êtes la raison pour laquelle le frigo a une règle de 3 pages et pourquoi le mot « urgent » n'a plus aucun sens. C'est un art, et vous le pratiquez avec aisance.",
  },
  {
    min: 42,
    max: 45,
    titre: "Champion·ne olympique du reply-all et des réunions inutiles",
    texte:
      "Vous avez atteint le sommet. Le comité décerne son plus haut honneur, à condition que vous lisiez l'e-mail de cérémonie que nous vous avons envoyé. Répondez à tous, évidemment.",
  },
];
