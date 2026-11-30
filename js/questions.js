const QUESTIONS = [
  {
    q: "Dans quelle unité exprime-t-on un couple de serrage ?",
    answers: [
      { t: "Le newton (N)", p: 0 },
      { t: "Le watt (W)", p: 0 },
      { t: "Le newton-mètre (N·m)", p: 1 },
      { t: "Le kilogramme (kg)", p: 0 },
    ],
  },
  {
    q: "Quel outil permet de serrer un boulon à un couple précis ?",
    answers: [
      { t: "La clé à molette", p: 0 },
      { t: "La clé dynamométrique", p: 1 },
      { t: "La pince multiprise", p: 0 },
      { t: "Le tournevis à frapper", p: 0 },
    ],
  },
  {
    q: "À quoi sert principalement la lubrification d'un mécanisme ?",
    answers: [
      { t: "À augmenter le frottement entre les pièces", p: 0 },
      { t: "À réduire le frottement et l'usure des pièces en mouvement", p: 1 },
      { t: "À améliorer l'étanchéité des joints", p: 0 },
      { t: "À protéger de la rouille uniquement à l'arrêt", p: 0 },
    ],
  },
  {
    q: "Dans un vérin hydraulique, qu'est-ce qui pousse le piston ?",
    answers: [
      { t: "Le débit de la pompe", p: 0 },
      { t: "Un ressort de rappel", p: 0 },
      { t: "La gravité", p: 0 },
      { t: "La pression de l'huile", p: 1 },
    ],
  },
  {
    q: "Avant toute intervention sur une machine, que doit-on faire en premier ?",
    answers: [
      { t: "La consigner (couper et verrouiller les énergies)", p: 1 },
      { t: "Travailler vite pendant que ça tourne encore", p: 0 },
      { t: "Demander au collègue s'il pense que c'est arrêté", p: 0 },
      { t: "Mettre des gants et espérer", p: 0 },
    ],
  },
  {
    q: "Comment graisser un roulement qui a une quantité et une fréquence préconisées ?",
    answers: [
      { t: "Le remplir à ras, plus il y a de graisse mieux ça vaut", p: 0 },
      { t: "Respecter la quantité et la fréquence préconisées", p: 1 },
      { t: "Mettre une poignée de graisse chaque année, quel que soit le roulement", p: 0 },
      { t: "Ne jamais graisser un roulement neuf", p: 0 },
    ],
  },
  {
    q: "Que se passe-t-il si on serre un boulon beaucoup trop fort ?",
    answers: [
      { t: "Il se desserre tout seul", p: 0 },
      { t: "Il rouille plus vite", p: 0 },
      { t: "Rien, un boulon ne peut jamais être trop serré", p: 0 },
      { t: "Il casse ou le filetage est arraché", p: 1 },
    ],
  },
  {
    q: "Quel outil utiliser pour mesurer un jeu de 0,05 mm ?",
    answers: [
      { t: "Un mètre ruban", p: 0 },
      { t: "Une règle graduée", p: 0 },
      { t: "Un comparateur au centième de millimètre", p: 1 },
      { t: "Un niveau à bulle", p: 0 },
    ],
  },
  {
    q: "Que fait une courroie trop détendue quand la machine tourne ?",
    answers: [
      { t: "Elle patine et glisse sur sa poulie", p: 1 },
      { t: "Elle casse net immédiatement", p: 0 },
      { t: "Elle serre davantage la poulie", p: 0 },
      { t: "Elle fait tourner la poulie plus vite", p: 0 },
    ],
  },
  {
    q: "L'acier est un alliage de :",
    answers: [
      { t: "Fer et de carbone", p: 1 },
      { t: "Cuivre et de zinc", p: 0 },
      { t: "Aluminium et de magnésium", p: 0 },
      { t: "Fer et de plomb", p: 0 },
    ],
  },
  {
    q: "Peut-on passer sous une charge levée par un pont roulant ?",
    answers: [
      { t: "Oui, si la charge est basse", p: 0 },
      { t: "Oui, si on passe rapidement", p: 0 },
      { t: "Non, jamais", p: 1 },
      { t: "Oui, si on porte un casque", p: 0 },
    ],
  },
  {
    q: "À quoi sert un étau ?",
    answers: [
      { t: "À couper les métaux durs", p: 0 },
      { t: "À mesurer une pièce", p: 0 },
      { t: "À maintenir fermement une pièce pendant le travail", p: 1 },
      { t: "À chauffer une pièce avant montage", p: 0 },
    ],
  },
  {
    q: "Pendant un perçage sur une machine outil tournante, la règle de sécurité est :",
    answers: [
      { t: "Porter des gants épais pour se protéger les mains", p: 0 },
      { t: "Ne pas porter de gants et bien fixer la pièce", p: 1 },
      { t: "Tenir la petite pièce à la main, c'est plus précis", p: 0 },
      { t: "Souffler les copeaux vers le collègue d'à côté", p: 0 },
    ],
  },
  {
    q: "Dans un filetage M10, que désigne le « 10 » ?",
    answers: [
      { t: "Le pas du filetage en dixièmes", p: 0 },
      { t: "Le diamètre nominal de 10 mm", p: 1 },
      { t: "La longueur de la vis en centimètres", p: 0 },
      { t: "La profondeur de perçage", p: 0 },
    ],
  },
  {
    q: "Quel est le rôle d'un roulement ?",
    answers: [
      { t: "Guider une rotation avec le moins de frottement possible", p: 1 },
      { t: "Fixer l'arbre solidement pour qu'il ne tourne plus", p: 0 },
      { t: "Stocker l'huile de graissage", p: 0 },
      { t: "Transmettre le courant électrique au moteur", p: 0 },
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
