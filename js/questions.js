const QUESTIONS = [
  {
    q: "Un bruit anormal est apparu juste après l'intervention d'hier sur la machine. Première piste ?",
    answers: [
      { t: "Le bruit va disparaître tout seul, on attend quelques jours", p: 0 },
      { t: "Changer tous les roulements de la machine", p: 0 },
      { t: "Revoir en priorité ce qui a été démonté ou remplacé hier", p: 1 },
      { t: "Augmenter la vitesse pour tester la machine à fond", p: 0 },
    ],
  },
  {
    q: "Une poulie motrice de 200 mm entraîne une poulie de 100 mm. La petite poulie tourne :",
    answers: [
      { t: "Deux fois plus vite que la grande", p: 1 },
      { t: "Deux fois moins vite que la grande", p: 0 },
      { t: "À la même vitesse, avec un couple différent", p: 0 },
      { t: "Quatre fois plus vite que la grande", p: 0 },
    ],
  },
  {
    q: "Deux engrenages en contact direct tournent :",
    answers: [
      { t: "Dans le même sens", p: 0 },
      { t: "Toujours à la même vitesse", p: 0 },
      { t: "À la même vitesse, quel que soit leur diamètre", p: 0 },
      { t: "En sens opposé l'un de l'autre", p: 1 },
    ],
  },
  {
    q: "Pour desserrer un boulon très serré, on rallonge la clé. Pourquoi ça marche ?",
    answers: [
      { t: "Parce que la clé chauffe le filetage", p: 0 },
      { t: "À force égale, le couple augmente avec la longueur du bras", p: 1 },
      { t: "Parce que le boulon se dilate et se desserre", p: 0 },
      { t: "Parce que la clé fléchit et absorbe le blocage", p: 0 },
    ],
  },
  {
    q: "Un vérin sort en fin de course sans pousser sa charge, la pression affichée est conforme. Explication logique ?",
    answers: [
      { t: "Le vérin est trop puissant pour cette charge", p: 0 },
      { t: "La charge est trop légère", p: 0 },
      { t: "La force développée (pression × surface) est insuffisante face à la charge", p: 1 },
      { t: "Le vérin a besoin d'être rodé", p: 0 },
    ],
  },
  {
    q: "Un moufle (système de poulies) permet de lever une charge lourde avec peu d'effort. Le prix à payer :",
    answers: [
      { t: "Une charge maximale réduite", p: 0 },
      { t: "Un câble plus solide", p: 0 },
      { t: "Une levée plus rapide", p: 0 },
      { t: "Tirer le câble sur une plus grande longueur", p: 1 },
    ],
  },
  {
    q: "Si la vitesse de rotation double et que le couple reste identique, la puissance :",
    answers: [
      { t: "Double aussi", p: 1 },
      { t: "Reste identique", p: 0 },
      { t: "Est divisée par deux", p: 0 },
      { t: "Est multipliée par quatre", p: 0 },
    ],
  },
  {
    q: "Le moteur tourne normalement mais la sortie du réducteur ne bouge pas. Où chercher en premier ?",
    answers: [
      { t: "Dans les enroulements du moteur", p: 0 },
      { t: "Sur la chaîne de transmission entre les deux : accouplement, clavetage", p: 1 },
      { t: "Dans le programme de l'automate", p: 0 },
      { t: "Du côté de l'alimentation électrique", p: 0 },
    ],
  },
  {
    q: "Deux courroies neuves de marques différentes cassent en deux semaines. Que cherche-t-on ?",
    answers: [
      { t: "Une cause système : alignement, tension, poulie usée", p: 1 },
      { t: "Une mauvaise série de fabrication, pour les deux marques", p: 0 },
      { t: "Un problème de stockage des courroies neuves", p: 0 },
      { t: "Rien : c'est le hasard, on remplace et on oublie", p: 0 },
    ],
  },
  {
    q: "Quel est l'ordre logique d'un dépannage propre ?",
    answers: [
      { t: "Intervenir, observer, consigner", p: 0 },
      { t: "Consigner, intervenir, puis observer le résultat", p: 0 },
      { t: "Observer, diagnostiquer, consigner, intervenir, vérifier", p: 1 },
      { t: "Démonter d'abord, on comprendra après", p: 0 },
    ],
  },
  {
    q: "Vous trouvez un carter de protection démonté sur une machine en service. Vous :",
    answers: [
      { t: "Le remettez plus tard, si vous avez le temps", p: 0 },
      { t: "Utilisez la machine prudemment en attendant", p: 0 },
      { t: "Prévenez quelqu'un à la fin de la journée", p: 0 },
      { t: "Arrêtez la machine, remettez la protection et signalez", p: 1 },
    ],
  },
  {
    q: "Une pompe débite 30 litres par minute. Pour remplir un réservoir de 120 litres, il faut :",
    answers: [
      { t: "3 minutes", p: 0 },
      { t: "4 minutes", p: 1 },
      { t: "6 minutes", p: 0 },
      { t: "90 secondes", p: 0 },
    ],
  },
  {
    q: "Deux pièces glissent l'une sur l'autre et s'usent vite, la charge ne peut pas être réduite. Quelle action améliore la situation ?",
    answers: [
      { t: "Améliorer le graissage ou l'état des surfaces", p: 1 },
      { t: "Augmenter la vitesse de glissement", p: 0 },
      { t: "Rendre les surfaces plus rugueuses", p: 0 },
      { t: "Supprimer la lubrification pour mieux voir l'usure", p: 0 },
    ],
  },
  {
    q: "Un jeu entre deux pièces augmente progressivement depuis plusieurs mois. C'est le signe :",
    answers: [
      { t: "D'un défaut de fabrication récent", p: 0 },
      { t: "D'une erreur de mesure", p: 0 },
      { t: "Que rien ne bouge dans le mécanisme", p: 0 },
      { t: "D'une usure progressive du mécanisme", p: 1 },
    ],
  },
  {
    q: "Une fuite d'huile apparaît sous un réducteur. La première action logique ?",
    answers: [
      { t: "Recharger en huile et surveiller", p: 0 },
      { t: "Identifier d'où vient la fuite avant de recharger", p: 1 },
      { t: "Serrer tous les boulons du carter au hasard", p: 0 },
      { t: "Nettoyer la flaque et ne rien signaler", p: 0 },
    ],
  },
];

const GRADES = [
  {
    min: 0,
    max: 4,
    titre: "Danger ambulant — à tenir éloigné des machines",
    texte:
      "Le comité recommande de rester dans les zones piétonnes et de ne toucher à rien sans supervision. Ni même avec supervision, en fait. Votre boîte à outils est confisquée jusqu'à nouvel ordre.",
  },
  {
    min: 5,
    max: 7,
    titre: "Apprenti qui confond encore marteau et tournevis",
    texte:
      "Il y a un début à tout, et vous en êtes au début. Les notions de bon sens sont là, quelque part, endormies. Un stage de remise à niveau est fortement conseillé — et non négociable.",
  },
  {
    min: 8,
    max: 10,
    titre: "Technicien correct, mais on vous surveille",
    texte:
      "Les bases sont là et le bon sens travaille. Mais nous avons vu la clé à molette dépasser de votre poche et entendu « on va serrer à l'instinct ». On vous garde à l'œil.",
  },
  {
    min: 11,
    max: 12,
    titre: "Technicien confirmé — les machines respirent mieux",
    texte:
      "Boulons, vérins, roulements : vous maîtrisez l'essentiel et les consignes de sécurité ne vous font pas peur. Les machines, elles, ont commencé à vous apprécier.",
  },
  {
    min: 13,
    max: 14,
    titre: "Mécanicien d'élite — les machines s'excusent avant de casser",
    texte:
      "Dépannages propres, diagnostics affûtés, zéro bricolage douteux. Le comité salive à l'idée de vous voir ouvrir un carter proprement. Ne changez rien.",
  },
  {
    min: 15,
    max: 15,
    titre: "Sans-faute — chef d'atelier autoproclamé",
    texte:
      "Score parfait. Le comité vous décerne le droit de soupirer bruyamment chaque fois qu'un collègue dit « ça marche, pas besoin de consigner ». Avec nos félicitations officielles.",
  },
];
