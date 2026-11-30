const QUESTIONS = [
  {
    "q": "Un roulement chauffe anormalement et se met à bruisser. Première chose à vérifier ?",
    "answers": [
      {
        "t": "Resserrer les boulons de fixation, ça refroidit toujours",
        "p": 0
      },
      {
        "t": "Augmenter la vitesse de rotation pour lui donner de l'air",
        "p": 0
      },
      {
        "t": "La lubrification : niveau, qualité et quantité de graisse",
        "p": 1
      },
      {
        "t": "L'écouter encore deux heures, pour être sûr",
        "p": 0
      }
    ]
  },
  {
    "q": "Pourquoi utilise-t-on une clé dynamométrique pour serrer un boulon ?",
    "answers": [
      {
        "t": "Parce qu'un couple insuffisant desserre et qu'un couple excessif rompt",
        "p": 1
      },
      {
        "t": "Parce que c'est plus rapide qu'une clé à molette",
        "p": 0
      },
      {
        "t": "Pour faire dégonfler le chef d'équipe",
        "p": 0
      },
      {
        "t": "Parce que le boulon apprécie la régularité du geste",
        "p": 0
      }
    ]
  },
  {
    "q": "Dans quelle unité exprime-t-on un couple de serrage ?",
    "answers": [
      {
        "t": "Le newton (N)",
        "p": 0
      },
      {
        "t": "Le newton par seconde (N/s)",
        "p": 0
      },
      {
        "t": "Le newton-kilomètre, pour les longs boulons",
        "p": 0
      },
      {
        "t": "Le newton-mètre (N·m)",
        "p": 1
      }
    ]
  },
  {
    "q": "En hydraulique, qu'est-ce qui détermine la force d'un vérin ?",
    "answers": [
      {
        "t": "Le débit de la pompe",
        "p": 0
      },
      {
        "t": "La pression, multipliée par la surface du piston",
        "p": 1
      },
      {
        "t": "La longueur du flexible",
        "p": 0
      },
      {
        "t": "La couleur de l'huile",
        "p": 0
      }
    ]
  },
  {
    "q": "Un vérin pousse moins fort que prévu, mais sa vitesse est normale. Cause la plus probable ?",
    "answers": [
      {
        "t": "Le débit est trop faible",
        "p": 0
      },
      {
        "t": "L'huile est fatiguée et veut se reposer",
        "p": 0
      },
      {
        "t": "Une pression insuffisante ou une fuite interne",
        "p": 1
      },
      {
        "t": "Le vérin a la flemme, il faut le motiver",
        "p": 0
      }
    ]
  },
  {
    "q": "À quoi sert principalement la lubrification d'un mécanisme ?",
    "answers": [
      {
        "t": "Faire joli sur les plans de graissage",
        "p": 0
      },
      {
        "t": "Boucher les trous de fabrication",
        "p": 0
      },
      {
        "t": "Donner une odeur professionnelle à l'atelier",
        "p": 0
      },
      {
        "t": "Réduire le frottement et l'usure, et évacuer la chaleur",
        "p": 1
      }
    ]
  },
  {
    "q": "Un accouplement mal aligné provoque typiquement…",
    "answers": [
      {
        "t": "Des vibrations et une usure prématurée des roulements",
        "p": 1
      },
      {
        "t": "Une amélioration mesurable du rendement",
        "p": 0
      },
      {
        "t": "Rien, tant que ça tourne",
        "p": 0
      },
      {
        "t": "Une jolie harmonique qui met de l'ambiance",
        "p": 0
      }
    ]
  },
  {
    "q": "Avant toute intervention sur un équipement, la première chose à faire est…",
    "answers": [
      {
        "t": "Travailler vite pour limiter l'arrêt de production",
        "p": 0
      },
      {
        "t": "La consignation de l'énergie (électrique, hydraulique, pneumatique)",
        "p": 1
      },
      {
        "t": "Mettre des gants fins, ça suffit",
        "p": 0
      },
      {
        "t": "Demander au collègue s'il pense que c'est éteint",
        "p": 0
      }
    ]
  },
  {
    "q": "Pour intervenir sous une charge levée (plateau, pont…), on utilise…",
    "answers": [
      {
        "t": "Un bout de bois trouvé à côté, bien solide",
        "p": 0
      },
      {
        "t": "La confiance en la technologie",
        "p": 0
      },
      {
        "t": "Un collègue posté en dessous, pour tenir au cas où",
        "p": 0
      },
      {
        "t": "Des béquilles de sécurité ou des cales homologuées",
        "p": 1
      }
    ]
  },
  {
    "q": "Une courroie ou une chaîne trop tendue provoque…",
    "answers": [
      {
        "t": "L'usure accélérée des roulements et de la courroie elle-même",
        "p": 1
      },
      {
        "t": "Un meilleur rendement à vie du système",
        "p": 0
      },
      {
        "t": "Rien, trop tendu vaut mieux que pas assez",
        "p": 0
      },
      {
        "t": "Un chant plus aigu, apprécié des mélomanes",
        "p": 0
      }
    ]
  },
  {
    "q": "À quoi sert un accouplement élastique entre deux arbres ?",
    "answers": [
      {
        "t": "Augmenter le couple maximum transmissible",
        "p": 0
      },
      {
        "t": "Empêcher les arbres de se parler",
        "p": 0
      },
      {
        "t": "Compenser les petits désalignements et absorber les chocs",
        "p": 1
      },
      {
        "t": "Remplacer tous les cardans en acier massif",
        "p": 0
      }
    ]
  },
  {
    "q": "Un comparateur au 1/100e permet de mesurer…",
    "answers": [
      {
        "t": "Des angles d'arbre",
        "p": 0
      },
      {
        "t": "Des déplacements très faibles, de l'ordre de 0,01 mm",
        "p": 1
      },
      {
        "t": "La dureté d'un acier",
        "p": 0
      },
      {
        "t": "Le niveau sonore d'un roulement fatigué",
        "p": 0
      }
    ]
  },
  {
    "q": "Pour inverser le sens de rotation d'un moteur asynchrone triphasé, on…",
    "answers": [
      {
        "t": "Permute deux des trois phases d'alimentation",
        "p": 1
      },
      {
        "t": "Permute les trois phases en même temps",
        "p": 0
      },
      {
        "t": "Change le condensateur permanent",
        "p": 0
      },
      {
        "t": "Le supplie poliment, en français",
        "p": 0
      }
    ]
  },
  {
    "q": "Un acier très dur est en général…",
    "answers": [
      {
        "t": "Plus résistant à absolument tout",
        "p": 0
      },
      {
        "t": "Le meilleur choix pour les pièces soumises aux impacts",
        "p": 0
      },
      {
        "t": "Plus léger, c'est la même chose",
        "p": 0
      },
      {
        "t": "Moins tenace, donc plus fragile face aux chocs",
        "p": 1
      }
    ]
  },
  {
    "q": "L'état d'un roulement en service se surveille au mieux avec…",
    "answers": [
      {
        "t": "Un thermomètre de cuisine",
        "p": 0
      },
      {
        "t": "Une analyse vibratoire (accéléromètre, spectres)",
        "p": 1
      },
      {
        "t": "L'oreille et 30 ans d'expérience, seulement",
        "p": 0
      },
      {
        "t": "Un mètre ruban et un regard perçant",
        "p": 0
      }
    ]
  }
];

const GRADES = [
  {
    "min": 0,
    "max": 4,
    "titre": "Danger ambulant — à tenir éloigné des machines",
    "texte": "Le comité recommande de rester dans les zones piétonnes et de ne toucher à rien sans supervision. Ni même avec supervision, en fait. Votre boîte à outils est confisquée jusqu'à nouvel ordre."
  },
  {
    "min": 5,
    "max": 7,
    "titre": "Apprenti qui confond encore marteau et tournevis",
    "texte": "Il y a un début à tout, et vous en êtes au début. Les notions de bon sens sont là, quelque part, endormies. Un stage de remise à niveau est fortement conseillé — et non négociable."
  },
  {
    "min": 8,
    "max": 10,
    "titre": "Technicien correct, mais on vous surveille",
    "texte": "Les bases sont là et le bon sens travaille. Mais nous avons vu la clé à molette dépasser de votre poche et entendu « on va serrer à l'instinct ». On vous garde à l'œil."
  },
  {
    "min": 11,
    "max": 12,
    "titre": "Technicien confirmé — les machines respirent mieux",
    "texte": "Boulons, vérins, roulements : vous maîtrisez l'essentiel et les consignes de sécurité ne vous font pas peur. Les machines, elles, ont commencé à vous apprécier."
  },
  {
    "min": 13,
    "max": 14,
    "titre": "Mécanicien d'élite — les machines s'excusent avant de casser",
    "texte": "Dépannages propres, diagnostics affûtés, zéro bricolage douteux. Le comité salive à l'idée de vous voir ouvrir un carter proprement. Ne changez rien."
  },
  {
    "min": 15,
    "max": 15,
    "titre": "Sans-faute — chef d'atelier autoproclamé",
    "texte": "Score parfait. Le comité vous décerne le droit de soupirer bruyamment chaque fois qu'un collègue dit « ça marche, pas besoin de consigner ». Avec nos félicitations officielles."
  }
];
