const QUESTIONS = [
  {
    "q": "Les échauffements de paliers à roulements sont, en fréquence, dominés par une cause principale. Laquelle ?",
    "answers": [
      {
        "t": "Un désalignement de l'accouplement",
        "p": 0
      },
      {
        "t": "Un déséquilibre du rotor",
        "p": 0
      },
      {
        "t": "Un défaut de lubrification (excès, manque ou contamination)",
        "p": 1
      },
      {
        "t": "Une surcharge électrique du moteur entraînant",
        "p": 0
      }
    ]
  },
  {
    "q": "Pour éviter le desserrage d'une liaison boulonnée soumise aux vibrations, la solution de référence est :",
    "answers": [
      {
        "t": "Une précontrainte de serrage suffisante, éventuellement complétée d'un frein mécanique ou chimique",
        "p": 1
      },
      {
        "t": "Un écrou frein dans tous les cas, même sur assemblage statique",
        "p": 0
      },
      {
        "t": "Un double écrou, toujours plus sûr qu'une précontrainte correcte",
        "p": 0
      },
      {
        "t": "Du frein filet fort sur un assemblage périodiquement démontable",
        "p": 0
      }
    ]
  },
  {
    "q": "Un moteur fournit 15 kW à 1 450 tr/min. Le couple disponible à l'arbre est d'environ :",
    "answers": [
      {
        "t": "10 N·m",
        "p": 0
      },
      {
        "t": "700 N·m",
        "p": 0
      },
      {
        "t": "1 000 N·m",
        "p": 0
      },
      {
        "t": "100 N·m",
        "p": 1
      }
    ]
  },
  {
    "q": "Dans un circuit hydraulique, c'est le débit fourni par la pompe qui détermine :",
    "answers": [
      {
        "t": "La force développée par le vérin",
        "p": 0
      },
      {
        "t": "La vitesse de déplacement du vérin",
        "p": 1
      },
      {
        "t": "La pression de tarage du limiteur",
        "p": 0
      },
      {
        "t": "La cylindrée de la pompe",
        "p": 0
      }
    ]
  },
  {
    "q": "Le rôle du limiteur de pression d'un circuit hydraulique est de :",
    "answers": [
      {
        "t": "Maintenir une pression constante dans tout le réseau",
        "p": 0
      },
      {
        "t": "Stocker l'énergie sous forme de pression",
        "p": 0
      },
      {
        "t": "Protéger le circuit en dérivant au réservoir le débit au-delà du réglage",
        "p": 1
      },
      {
        "t": "Réduire la vitesse du récepteur en cas de surcharge",
        "p": 0
      }
    ]
  },
  {
    "q": "Sur le spectre vibratoire d'une ligne d'arbre désalignée, on observe typiquement :",
    "answers": [
      {
        "t": "Une raie unique à la fréquence d'alimentation du réseau",
        "p": 0
      },
      {
        "t": "Un plancher de bruit relevé sans raie marquée",
        "p": 0
      },
      {
        "t": "Un glissement accru du rotor d'entraînement",
        "p": 0
      },
      {
        "t": "Des raies marquées à 1× et surtout 2× la fréquence de rotation",
        "p": 1
      }
    ]
  },
  {
    "q": "Le sur-graissage d'un roulement provoque :",
    "answers": [
      {
        "t": "Un échauffement par barattage de l'excès de graisse",
        "p": 1
      },
      {
        "t": "Une baisse de température grâce au film lubrifiant épaissi",
        "p": 0
      },
      {
        "t": "Une augmentation du jeu radial mesurable",
        "p": 0
      },
      {
        "t": "Aucun effet tant que la graisse reste propre",
        "p": 0
      }
    ]
  },
  {
    "q": "Pour une liaison boulonnée soumise à des charges alternées, on cherche à :",
    "answers": [
      {
        "t": "Limiter la précontrainte pour préserver le filetage en fatigue",
        "p": 0
      },
      {
        "t": "Obtenir une précontrainte élevée et contrôlée afin de minimiser la variation de contrainte dans le boulon",
        "p": 1
      },
      {
        "t": "Serrer jusqu'à un léger allongement plastique, systématiquement",
        "p": 0
      },
      {
        "t": "Remplacer le contrôle du couple par un comptage de tours",
        "p": 0
      }
    ]
  },
  {
    "q": "Un vérin double effet avance lentement alors que la pression en régime est conforme. Cause la plus probable :",
    "answers": [
      {
        "t": "Un limiteur de pression réglé trop haut",
        "p": 0
      },
      {
        "t": "Un accumulateur hydraulique déchargé",
        "p": 0
      },
      {
        "t": "Un filtre colmaté sur la ligne de refoulement",
        "p": 0
      },
      {
        "t": "Une fuite interne entre les deux chambres (joint de piston usé)",
        "p": 1
      }
    ]
  },
  {
    "q": "Un accouplement élastique entre deux arbres sert principalement à :",
    "answers": [
      {
        "t": "Compenser les désalignements résiduels et découpler les chocs torsionnels",
        "p": 1
      },
      {
        "t": "Transmettre un couple supérieur à un accouplement rigide de même encombrement",
        "p": 0
      },
      {
        "t": "Supprimer la nécessité d'aligner les arbres",
        "p": 0
      },
      {
        "t": "Augmenter la rigidité torsionnelle de la ligne d'arbre",
        "p": 0
      }
    ]
  },
  {
    "q": "Le contrôle de l'alignement d'un accouplement au comparateur consiste à :",
    "answers": [
      {
        "t": "Contrôler le faux-rond de chaque demi-accouplement séparément",
        "p": 0
      },
      {
        "t": "Contrôler le jeu axial du roulement côté accouplement",
        "p": 0
      },
      {
        "t": "Mesurer l'écart radial et l'écart facial en tournant les deux arbres ensemble",
        "p": 1
      },
      {
        "t": "Comparer la température des deux paliers situés de part et d'autre",
        "p": 0
      }
    ]
  },
  {
    "q": "Lors du montage d'un roulement, la force d'emmanchement doit s'appliquer :",
    "answers": [
      {
        "t": "Sur la bague extérieure, par l'intermédiaire du chapeau de palier",
        "p": 0
      },
      {
        "t": "Sur la bague qui reçoit l'ajustement serré (bague intérieure pour un montage sur arbre)",
        "p": 1
      },
      {
        "t": "Sur la cage, afin de répartir l'effort sur les éléments roulants",
        "p": 0
      },
      {
        "t": "Indifféremment sur l'une des bagues, l'important étant la vitesse d'application",
        "p": 0
      }
    ]
  },
  {
    "q": "Un pignon de 75 dents entraîne une roue de 25 dents. La roue menée :",
    "answers": [
      {
        "t": "Tourne 3 fois plus vite, avec un couple triplé",
        "p": 0
      },
      {
        "t": "Tourne 3 fois moins vite, avec un couple triplé",
        "p": 0
      },
      {
        "t": "Tourne à la même vitesse, avec un couple réduit",
        "p": 0
      },
      {
        "t": "Tourne 3 fois plus vite, avec un couple divisé par trois",
        "p": 1
      }
    ]
  },
  {
    "q": "L'analyse spectrale vibratoire d'un roulement permet de :",
    "answers": [
      {
        "t": "Détecter et localiser les défauts naissants grâce à leurs fréquences caractéristiques",
        "p": 1
      },
      {
        "t": "Mesurer directement la température des bagues en service",
        "p": 0
      },
      {
        "t": "Se substituer au contrôle dimensionnel après démontage",
        "p": 0
      },
      {
        "t": "Déterminer la viscosité de l'huile en service",
        "p": 0
      }
    ]
  },
  {
    "q": "Une consignation complète d'un équipement comprend obligatoirement :",
    "answers": [
      {
        "t": "L'ouverture du disjoncteur général et une note laissée sur l'armoire",
        "p": 0
      },
      {
        "t": "La séparation de toutes les sources d'énergie, leur condamnation, l'étiquetage, puis la vérification de l'absence d'énergie",
        "p": 1
      },
      {
        "t": "La coupure de l'air comprimé uniquement, l'énergie électrique relevant d'un autre service",
        "p": 0
      },
      {
        "t": "Une décharge signée par l'opérateur présent sur la zone",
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
