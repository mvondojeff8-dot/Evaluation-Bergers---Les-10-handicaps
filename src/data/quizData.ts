import type {
  CandidateInfo,
  EvaluationResult,
  OpenEndedQuestion,
  OptionLetter,
  QuizQuestion,
  RubricBloc,
} from '../types/quiz';

export const QUIZ_META = {
  organization: 'RÉSEAU ICC YAOUNDÉ — ÉVALUATION DES BERGERS',
  title: 'Quiz : Les 10 Handicaps du Leader qui freinent la croissance du ministère (Vol. 1 & 2)',
  subtitle: "Support d'évaluation fidèle aux résumés de l'enseignement de l'Apôtre Yvan Castanou — Barème total sur 100 points",
  instruction:
    "Ce questionnaire complet couvre les 10 handicaps (Volumes 1 et 2) à travers 25 questions à choix unique (QCM) notées à 4 points chacune, pour un total de 100 points.",
  pointsPerQuestion: 4,
  totalQuestions: 25,
  maxScore: 100,
};

export const RUBRIC_BLOCS: RubricBloc[] = [
  {
    id: 'vol1-h1',
    volume: 1,
    title: 'Vol. 1 — Handicap 1 : Mauvais leadership (conduire vs construire)',
    questionsLabel: 'Q1 à Q4 (4 questions)',
    questionIds: [1, 2, 3, 4],
    maxPoints: 16,
    competency: 'Motivations du conducteur, vies transformées et intercession',
  },
  {
    id: 'vol1-h2',
    volume: 1,
    title: 'Vol. 1 — Handicap 2 : Faible qualité de la vie de prière',
    questionsLabel: 'Q5 à Q7 (3 questions)',
    questionIds: [5, 6, 7],
    maxPoints: 12,
    competency: 'Intimité avec Dieu, obsession quotidienne et confession rapide',
  },
  {
    id: 'vol1-h3',
    volume: 1,
    title: 'Vol. 1 — Handicap 3 : Les excuses',
    questionsLabel: 'Q8 à Q10 (3 questions)',
    questionIds: [8, 9, 10],
    maxPoints: 12,
    competency: "Forteresse de l'excuse, vision vs provision et regard sur les jeunes",
  },
  {
    id: 'vol1-h4',
    volume: 1,
    title: 'Vol. 1 — Handicap 4 : Le refus de payer le prix',
    questionsLabel: 'Q11 à Q13 (3 questions)',
    questionIds: [11, 12, 13],
    maxPoints: 12,
    competency: "Effort, humilité, transfert d'onction et persévérance face à l'ingratitude",
  },
  {
    id: 'vol2-h5-6',
    volume: 2,
    title: 'Vol. 2 — Handicaps 5 & 6 : Timing divin & Positionnement',
    questionsLabel: 'Q14 à Q17 (4 questions)',
    questionIds: [14, 15, 16, 17],
    maxPoints: 16,
    competency: 'Temps de Dieu, préparation, fidélité et assignation à la bonne place',
  },
  {
    id: 'vol2-h7-8',
    volume: 2,
    title: 'Vol. 2 — Handicaps 7 & 8 : Dettes spirituelles & Sagesse',
    questionsLabel: 'Q18 à Q21 (4 questions)',
    questionIds: [18, 19, 20, 21],
    maxPoints: 16,
    competency: '7 dettes spirituelles, distinction sagesse/connaissance et attitudes sages',
  },
  {
    id: 'vol2-h9-10',
    volume: 2,
    title: 'Vol. 2 — Handicaps 9 & 10 : Grâces des pères & Reproduction',
    questionsLabel: 'Q22 à Q25 (4 questions)',
    questionIds: [22, 23, 24, 25],
    maxPoints: 16,
    competency: 'Héritage des pères, manteaux spirituels et formation de successeurs',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    volume: 1,
    handicapNumber: 1,
    handicapTitle: 'Handicap 1 : Un mauvais leadership (vouloir conduire au lieu de construire)',
    blocId: 'vol1-h1',
    points: 4,
    prompt: "Selon l'enseignement de l'Apôtre Yvan Castanou appuyé sur Psaumes 127:1, qu'arrive-t-il si Dieu n'est pas le bâtisseur d'une maison ?",
    options: [
      {letter: 'A', text: "La maison grandit lentement mais finit par s'établir"},
      {letter: 'B', text: 'Ceux qui la bâtissent travaillent en vain'},
      {letter: 'C', text: 'Les conducteurs doivent multiplier les stratégies humaines'},
      {letter: 'D', text: 'Le ministère manque uniquement de ressources matérielles'},
    ],
    correctAnswer: 'B',
    justification: "Vol. 1 (H1) : Si Dieu n'est pas le bâtisseur d'une maison, ceux qui la bâtissent travaillent en vain (Psaumes 127:1).",
  },
  {
    id: 2,
    volume: 1,
    handicapNumber: 1,
    handicapTitle: 'Handicap 1 : Un mauvais leadership (vouloir conduire au lieu de construire)',
    blocId: 'vol1-h1',
    points: 4,
    prompt: 'Quels sont les 3 types de conducteurs identifiés dans le Volume 1 selon leur motivation ?',
    options: [
      {letter: 'A', text: "Ceux motivés par l'enseignement, par la prière et par l'évangélisation"},
      {letter: 'B', text: 'Ceux motivés par la gloire personnelle, par les voyages et par la foule'},
      {letter: 'C', text: "Ceux motivés par le besoin d'être reconnus, par l'argent et par le désir de construire les gens"},
      {letter: 'D', text: "Ceux motivés par la discipline, par la compassion et par l'autorité"},
    ],
    correctAnswer: 'C',
    justification: "Vol. 1 (H1) : Les 3 types de conducteurs : motivés par le besoin d'être reconnus, par l'argent, et par le désir de construire les gens (Matthieu 16:18).",
  },
  {
    id: 3,
    volume: 1,
    handicapNumber: 1,
    handicapTitle: 'Handicap 1 : Un mauvais leadership (vouloir conduire au lieu de construire)',
    blocId: 'vol1-h1',
    points: 4,
    prompt: "Quel est l'effet réel des mauvaises motivations (besoin de reconnaissance ou amour de l'argent — 1 Timothée 6:3-6 ; Luc 16:13) au sein du ministère ?",
    options: [
      {letter: 'A', text: 'Elles vident immédiatement la salle de réunion'},
      {letter: 'B', text: "Elles n'empêchent pas les personnes de venir, mais elles empêchent la manifestation de Dieu"},
      {letter: 'C', text: 'Elles bloquent uniquement les dons spirituels des fidèles'},
      {letter: 'D', text: "Elles n'ont aucun impact tant que l'enseignement est juste"},
    ],
    correctAnswer: 'B',
    justification: "Vol. 1 (H1) : Les mauvaises motivations n'empêchent pas les gens de venir, mais elles empêchent la manifestation de Dieu (1 Timothée 6:3-6 ; Luc 16:13).",
  },
  {
    id: 4,
    volume: 1,
    handicapNumber: 1,
    handicapTitle: 'Handicap 1 : Un mauvais leadership (vouloir conduire au lieu de construire)',
    blocId: 'vol1-h1',
    points: 4,
    prompt: 'Comment se mesure la véritable « publicité » d’un conducteur selon Dieu et quelle est son attitude face aux brebis affligées ?',
    options: [
      {letter: 'A', text: "Par ses discours et ses tracts ; il oriente les malades vers d'autres responsables"},
      {letter: 'B', text: 'Par la qualité des vies transformées ; il va supplier Dieu et pleurer en intercession pour elles (Hébreux 5:7)'},
      {letter: 'C', text: 'Par le nombre de réunions tenues ; il attend que les brebis prient seules'},
      {letter: 'D', text: "Par sa réputation d'orateur ; il leur demande d'être patientes sans intervenir"},
    ],
    correctAnswer: 'B',
    justification: 'Vol. 1 (H1) : Sa publicité vient de la qualité des vies transformées (Matthieu 11:28), et il supplie Dieu en pleurant pour les brebis affligées (Hébreux 5:7).',
  },
  {
    id: 5,
    volume: 1,
    handicapNumber: 2,
    handicapTitle: 'Handicap 2 : La faible qualité de la vie de prière du leader',
    blocId: 'vol1-h2',
    points: 4,
    prompt: "Qu'est-ce qui caractérise les leaders qui ont tenu ferme et connu un ministère prolifique, authentique et durable ?",
    options: [
      {letter: 'A', text: 'Ils sont réputés avant tout pour la puissance spectaculaire de leur onction'},
      {letter: 'B', text: 'Ils sont réputés plutôt pour leur intimité avec Dieu'},
      {letter: 'C', text: "Ils possèdent de grandes capacités d'organisation administrative"},
      {letter: 'D', text: "Ils ont bénéficié d'un soutien matériel dès le début de leur appel"},
    ],
    correctAnswer: 'B',
    justification: 'Vol. 1 (H2) : Ceux qui ont tenu ferme et connu un ministère prolifique, authentique et durable sont réputés pour leur intimité avec Dieu.',
  },
  {
    id: 6,
    volume: 1,
    handicapNumber: 2,
    handicapTitle: 'Handicap 2 : La faible qualité de la vie de prière du leader',
    blocId: 'vol1-h2',
    points: 4,
    prompt: 'Quelle attitude quotidienne et quelle priorité le leader doit-il établir dans sa vie de prière (Psaumes 63:2 ; Psaumes 27:4) ?',
    options: [
      {letter: 'A', text: 'Prier uniquement lors des réunions officielles en visant la croissance numérique'},
      {letter: 'B', text: 'Faire de la rencontre avec Dieu une obsession quotidienne et avoir comme priorité Dieu Lui-même et sa volonté'},
      {letter: 'C', text: 'Attendre une émotion particulière pour prier en faveur de ses besoins personnels'},
      {letter: 'D', text: 'Se limiter à une intercession hebdomadaire pour les dons spirituels'},
    ],
    correctAnswer: 'B',
    justification: 'Vol. 1 (H2) : Développer la soif de Dieu (Psaumes 63:2), faire de la rencontre avec Dieu une obsession quotidienne et prioriser Dieu et sa volonté (Psaumes 27:4).',
  },
  {
    id: 7,
    volume: 1,
    handicapNumber: 2,
    handicapTitle: 'Handicap 2 : La faible qualité de la vie de prière du leader',
    blocId: 'vol1-h2',
    points: 4,
    prompt: 'Quelle habitude spirituelle (appuyée sur Hébreux 10:22, Ésaïe 59:1-2 et 1 Jean 1:9) préserve la qualité de la vie de prière ?',
    options: [
      {letter: 'A', text: 'Cacher ses faiblesses pour préserver son image de leader'},
      {letter: 'B', text: "Rester sincère avec Dieu et avoir l'habitude de rapidement confesser ses péchés"},
      {letter: 'C', text: 'Attendre la fin du mois pour faire un bilan spirituel'},
      {letter: 'D', text: "Compenser ses fautes par davantage d'activités dans l'église"},
    ],
    correctAnswer: 'B',
    justification: "Vol. 1 (H2) : Être sincère avec Dieu (Hébreux 10:22) et avoir l'habitude de rapidement confesser ses péchés (Ésaïe 59:1-2 ; 1 Jean 1:9).",
  },
  {
    id: 8,
    volume: 1,
    handicapNumber: 3,
    handicapTitle: 'Handicap 3 : Les excuses',
    blocId: 'vol1-h3',
    points: 4,
    prompt: "Comment l'Apôtre Yvan Castanou définit-il une « excuse » et à quel moment un leader y a-t-il recours ?",
    options: [
      {letter: 'A', text: "Une analyse objective des difficultés du terrain lorsqu'il demande conseil"},
      {letter: 'B', text: "Une forteresse de limitation, d'incrédulité et de victimisation ; chaque fois qu'il justifie son échec et explique pourquoi il ne porte pas le fruit attendu"},
      {letter: 'C', text: 'Une preuve de sagesse et de prudence devant les obstacles financiers'},
      {letter: 'D', text: 'Une étape normale par laquelle tout berger doit passer avant de réussir'},
    ],
    correctAnswer: 'B',
    justification: "Vol. 1 (H3) : L'excuse est une forteresse de limitation, d'incrédulité et de victimisation utilisée chaque fois qu'on justifie son échec.",
  },
  {
    id: 9,
    volume: 1,
    handicapNumber: 3,
    handicapTitle: 'Handicap 3 : Les excuses',
    blocId: 'vol1-h3',
    points: 4,
    prompt: "Face à l'excuse « Parce qu'on n'a pas assez d'argent », quel principe divin (Luc 22:35) le leader doit-il retenir ?",
    options: [
      {letter: 'A', text: 'Dieu attend que le budget soit réuni avant de donner une mission'},
      {letter: 'B', text: "Dieu ne commence jamais avec l'argent ou la provision, Il commence toujours avec une vision ; la provision est au bout de l'obéissance et de la persévérance"},
      {letter: 'C', text: "Le manque d'argent justifie la mise en pause du ministère"},
      {letter: 'D', text: "La provision financière précède toujours l'obéissance"},
    ],
    correctAnswer: 'B',
    justification: "Vol. 1 (H3) : Dieu ne commence jamais avec l'argent/la provision, Il commence toujours avec une vision (Luc 22:35).",
  },
  {
    id: 10,
    volume: 1,
    handicapNumber: 3,
    handicapTitle: 'Handicap 3 : Les excuses',
    blocId: 'vol1-h3',
    points: 4,
    prompt: "Quelle attitude un berger doit-il adopter face à l'excuse « Parce qu'on a trop de jeunes » ?",
    options: [
      {letter: 'A', text: 'Attendre que des personnes plus âgées et expérimentées rejoignent le groupe'},
      {letter: 'B', text: "Bénir Dieu pour ces jeunes remplis de force et de zèle, et les transformer en des « Timothée » pour qu'ils deviennent des compagnons d'œuvre"},
      {letter: 'C', text: 'Limiter les responsabilités confiées aux jeunes par prudence'},
      {letter: 'D', text: "Se concentrer uniquement sur l'encadrement des adultes"},
    ],
    correctAnswer: 'B',
    justification: "Vol. 1 (H3) : Bénir Dieu pour les jeunes remplis de force et de zèle et les transformer en des « Timothée » compagnons d'œuvre.",
  },
  {
    id: 11,
    volume: 1,
    handicapNumber: 4,
    handicapTitle: 'Handicap 4 : Le refus de payer le prix',
    blocId: 'vol1-h4',
    points: 4,
    prompt: 'Que signifie « payer le prix » et quelle image illustre la route vers la réussite avec Dieu (2 Timothée 2:3) ?',
    options: [
      {letter: 'A', text: 'Financer personnellement les dépenses ; une autoroute réservée aux plus zélés'},
      {letter: 'B', text: "Accepter de souffrir, dire non au confort présent et renoncer aux raccourcis ; une route qui ne comporte pas d'ascenseur mais uniquement des escaliers"},
      {letter: 'C', text: 'Travailler sans aucun temps de repos ; un chemin plat sans épines'},
      {letter: 'D', text: "Diriger sans approbation ; un pont suspendu demandant de l'équilibre"},
    ],
    correctAnswer: 'B',
    justification: "Vol. 1 (H4) : Dire non au confort présent et aux raccourcis ; la route avec Dieu ne comporte pas d'ascenseur mais uniquement des escaliers (2 Timothée 2:3).",
  },
  {
    id: 12,
    volume: 1,
    handicapNumber: 4,
    handicapTitle: 'Handicap 4 : Le refus de payer le prix',
    blocId: 'vol1-h4',
    points: 4,
    prompt: "Quel fruit intérieur payer le prix produit-il en vous, et comment cela active-t-il le transfert d'onction (Nombres 11:16-17) ?",
    options: [
      {letter: 'A', text: 'La sévérité ; en demandant une imposition des mains répétée'},
      {letter: 'B', text: "L'humilité qui protège de l'orgueil ; en payant le prix pour décharger le serviteur de Dieu, sachant que Dieu seul effectue le transfert d'Esprit"},
      {letter: 'C', text: "L'indépendance ; en imitant la manière de prêcher du père spirituel"},
      {letter: 'D', text: 'La supériorité ; en occupant rapidement un poste de visibilité'},
    ],
    correctAnswer: 'B',
    justification: "Vol. 1 (H4) : Cela produit l'humilité qui préserve de l'orgueil, et décharger le serviteur de Dieu qualifie pour le transfert d'onction opéré par Dieu (Nombres 11:16-17).",
  },
  {
    id: 13,
    volume: 1,
    handicapNumber: 4,
    handicapTitle: 'Handicap 4 : Le refus de payer le prix',
    blocId: 'vol1-h4',
    points: 4,
    prompt: 'Quelles sont les deux manières concrètes de payer le prix dans le ministère évoquées dans le Volume 1 ?',
    options: [
      {letter: 'A', text: "Se défendre publiquement et cesser d'investir dans les personnes ingrates"},
      {letter: 'B', text: "Endurer avec joie les mauvais traitements et fausses accusations à cause de Christ, et prendre soin des âmes malgré l'ingratitude (on ne récolte pas toujours là où on sème)"},
      {letter: 'C', text: "Quitter le service jusqu'à reconnaissance des torts et exiger des remerciements"},
      {letter: 'D', text: "Ignorer les brebis difficiles et attendre une récompense immédiate d'elles"},
    ],
    correctAnswer: 'B',
    justification: "Vol. 1 (H4) : Endurer avec joie les mauvais traitements/fausses accusations à cause de Christ et aimer malgré l'ingratitude (on ne récolte pas toujours là où on sème).",
  },
  {
    id: 14,
    volume: 2,
    handicapNumber: 5,
    handicapTitle: "Handicap 5 : Ce n'était pas le temps de Dieu",
    blocId: 'vol2-h5-6',
    points: 4,
    prompt: "Quel enseignement central l'Apôtre Yvan Castanou développe-t-il dans le Handicap 5 concernant l'accession à des postes de leadership ?",
    options: [
      {letter: 'A', text: "Dès qu'un leader reçoit un appel, il doit immédiatement prendre la direction"},
      {letter: 'B', text: 'Dieu appelle, mais il y a un temps précis pour entrer dans cet appel (respect du timing divin)'},
      {letter: 'C', text: "Le temps de Dieu dépend uniquement de l'ambition personnelle du serviteur"},
      {letter: 'D', text: "L'appel suffit à lui seul sans aucune étape de transition"},
    ],
    correctAnswer: 'B',
    justification: 'Vol. 2 (H5) : Dieu appelle, mais il y a un temps précis pour entrer dans cet appel (importance du timing divin).',
  },
  {
    id: 15,
    volume: 2,
    handicapNumber: 5,
    handicapTitle: "Handicap 5 : Ce n'était pas le temps de Dieu",
    blocId: 'vol2-h5-6',
    points: 4,
    prompt: 'Parmi les 7 principes détaillés pour entrer dans le temps de Dieu, quels éléments essentiels sont mis en avant dans le résumé ?',
    options: [
      {letter: 'A', text: "La promotion rapide, la visibilité médiatique et l'indépendance"},
      {letter: 'B', text: "La préparation nécessaire, la fidélité requise, les conséquences de la désobéissance et l'importance des fruits"},
      {letter: 'C', text: "L'ancienneté administrative, les diplômes et la popularité"},
      {letter: 'D', text: 'La négociation des postes et le changement fréquent de ministère'},
    ],
    correctAnswer: 'B',
    justification: "Vol. 2 (H5) : Les 7 principes incluent la préparation nécessaire, la fidélité requise, les conséquences de la désobéissance et l'importance des fruits.",
  },
  {
    id: 16,
    volume: 2,
    handicapNumber: 6,
    handicapTitle: 'Handicap 6 : Vous êtes la bonne personne au mauvais endroit',
    blocId: 'vol2-h5-6',
    points: 4,
    prompt: "Que révèle le Handicap 6 (« Vous êtes la bonne personne au mauvais endroit ») sur l'épanouissement d'un leader dans son appel ?",
    options: [
      {letter: 'A', text: "Une personne compétente s'épanouit partout, quel que soit le lieu"},
      {letter: 'B', text: "Il est indispensable d'être au bon endroit, là où Dieu nous assigne spécifiquement, pour s'épanouir dans son appel"},
      {letter: 'C', text: "Le lieu d'assignation doit être choisi uniquement selon les préférences humaines"},
      {letter: 'D', text: 'Tous les membres doivent occuper exactement la même fonction'},
    ],
    correctAnswer: 'B',
    justification: "Vol. 2 (H6) : C'est Dieu qui appelle et assigne à une place spécifique ; il est nécessaire d'être à sa place pour s'épanouir.",
  },
  {
    id: 17,
    volume: 2,
    handicapNumber: 6,
    handicapTitle: 'Handicap 6 : Vous êtes la bonne personne au mauvais endroit',
    blocId: 'vol2-h5-6',
    points: 4,
    prompt: 'Comment la place spécifique à laquelle Dieu assigne chaque membre est-elle révélée selon les 10 vérités du Handicap 6 ?',
    options: [
      {letter: 'A', text: 'Par la comparaison avec les autres bergers'},
      {letter: 'B', text: "Par les talents et les dons que Dieu a placés en chacun, soulignant l'importance de chaque membre"},
      {letter: 'C', text: "Par le tirage au sort lors des réunions d'équipe"},
      {letter: 'D', text: "Uniquement par le niveau d'études séculières"},
    ],
    correctAnswer: 'B',
    justification: "Vol. 2 (H6) : Les 10 vérités insistent sur l'importance de chaque membre et la révélation de la place par les talents et les dons.",
  },
  {
    id: 18,
    volume: 2,
    handicapNumber: 7,
    handicapTitle: 'Handicap 7 : Les dettes non honorées',
    blocId: 'vol2-h7-8',
    points: 4,
    prompt: 'Lesquelles de ces pratiques font partie des 7 manières de contracter des « dettes » spirituelles qui freinent le leader ?',
    options: [
      {letter: 'A', text: 'Déléguer des tâches, corriger avec amour et prier avec fermeté'},
      {letter: 'B', text: "Maltraiter les membres de son ministère, manquer d'équité, rendre le mal pour le mal et critiquer les figures d'autorité"},
      {letter: 'C', text: 'Jeûner régulièrement, témoigner de sa foi et encourager les disciples'},
      {letter: 'D', text: 'Demander conseil aux anciens et former de nouveaux responsables'},
    ],
    correctAnswer: 'B',
    justification: "Vol. 2 (H7) : Parmi les 7 manières de contracter des dettes spirituelles : maltraiter les membres, manquer d'équité, rendre le mal pour le mal, critiquer l'autorité.",
  },
  {
    id: 19,
    volume: 2,
    handicapNumber: 7,
    handicapTitle: 'Handicap 7 : Les dettes non honorées',
    blocId: 'vol2-h7-8',
    points: 4,
    prompt: 'Quelles autres actions engendrent également des dettes spirituelles non honorées selon le Handicap 7 ?',
    options: [
      {letter: 'A', text: 'Cautionner de mauvaises actions, ne pas tenir ses vœux à Dieu et ne pas honorer le mariage'},
      {letter: 'B', text: 'Prendre du temps pour sa famille et respecter les autorités'},
      {letter: 'C', text: "Accomplir fidèlement ses promesses envers Dieu et l'église"},
      {letter: 'D', text: 'Reprendre publiquement le péché tout en soutenant la justice'},
    ],
    correctAnswer: 'A',
    justification: 'Vol. 2 (H7) : Les autres dettes spirituelles incluent : cautionner de mauvaises actions, ne pas tenir ses vœux à Dieu et ne pas honorer le mariage.',
  },
  {
    id: 20,
    volume: 2,
    handicapNumber: 8,
    handicapTitle: 'Handicap 8 : Le manque de sagesse',
    blocId: 'vol2-h7-8',
    points: 4,
    prompt: "Comment l'auteur situe-t-il la sagesse dans le Handicap 8 et quelles attitudes attestent de la sagesse d'un leader ?",
    options: [
      {letter: 'A', text: "Elle est identique à l'intelligence intellectuelle ; le leader sage impose ses décisions sans écouter"},
      {letter: 'B', text: "Elle est distinguée de la connaissance et de l'intelligence ; le leader sage s'appuie sur Dieu, demande conseil, est lent à la colère et écoute avant de parler"},
      {letter: 'C', text: "Elle s'acquiert uniquement par l'âge ; le leader sage ne reconnaît jamais ses erreurs"},
      {letter: 'D', text: 'Elle consiste à favoriser ses proches pour garder le contrôle du groupe'},
    ],
    correctAnswer: 'B',
    justification: "Vol. 2 (H8) : La sagesse est distinguée de la connaissance et de l'intelligence ; elle se manifeste en s'appuyant sur Dieu, demandant conseil, étant lent à la colère et écoutant avant de parler.",
  },
  {
    id: 21,
    volume: 2,
    handicapNumber: 8,
    handicapTitle: 'Handicap 8 : Le manque de sagesse',
    blocId: 'vol2-h7-8',
    points: 4,
    prompt: "Quelles autres attitudes relationnelles font partie des 6 preuves de sagesse d'un leader ?",
    options: [
      {letter: 'A', text: 'Pratiquer le favoritisme et défendre son image coûte que coûte'},
      {letter: 'B', text: 'Éviter le favoritisme et reconnaître ses fautes'},
      {letter: 'C', text: 'Parler avant d’écouter pour montrer son autorité'},
      {letter: 'D', text: 'Prendre des décisions impulsives sous le coup de la colère'},
    ],
    correctAnswer: 'B',
    justification: 'Vol. 2 (H8) : Parmi les 6 attitudes attestant de la sagesse : éviter le favoritisme et reconnaître ses fautes.',
  },
  {
    id: 22,
    volume: 2,
    handicapNumber: 9,
    handicapTitle: "Handicap 9 : Vous n'êtes pas porté par les grâces des pères ou des frères plus prolifiques que vous",
    blocId: 'vol2-h9-10',
    points: 4,
    prompt: "Pourquoi l'Apôtre Yvan Castanou encourage-t-il la connexion avec les pères ou frères plus expérimentés et prolifiques ?",
    options: [
      {letter: 'A', text: "Pour éviter d'avoir à prier et à travailler soi-même dans le ministère"},
      {letter: 'B', text: 'Pour bénéficier de leur héritage spirituel, franchir de nouveaux seuils, récupérer des « manteaux » spirituels, capitaliser sur leur sagesse et combiner les grâces'},
      {letter: 'C', text: "Pour obtenir automatiquement un titre honorifique dans l'organisation"},
      {letter: 'D', text: 'Pour copier extérieurement leur style sans chercher Dieu'},
    ],
    correctAnswer: 'B',
    justification: 'Vol. 2 (H9) : La connexion avec les pères/frères plus prolifiques permet de bénéficier de leur héritage, franchir de nouveaux seuils, récupérer des manteaux, capitaliser sur leur sagesse et combiner les grâces.',
  },
  {
    id: 23,
    volume: 2,
    handicapNumber: 9,
    handicapTitle: "Handicap 9 : Vous n'êtes pas porté par les grâces des pères ou des frères plus prolifiques que vous",
    blocId: 'vol2-h9-10',
    points: 4,
    prompt: "Que permet concrètement le fait de « combiner les grâces » et de s'appuyer sur l'héritage des leaders plus prolifiques ?",
    options: [
      {letter: 'A', text: 'Rester au même niveau spirituel sans prendre de risques'},
      {letter: 'B', text: "Franchir de nouveaux seuils dans son ministère au lieu d'être bloqué par ses propres limites"},
      {letter: 'C', text: 'Remplacer la soumission à Dieu par des relations humaines'},
      {letter: 'D', text: 'Se dispenser de la formation de ses propres disciples'},
    ],
    correctAnswer: 'B',
    justification: "Vol. 2 (H9) : S'appuyer sur l'héritage et combiner les grâces des leaders plus expérimentés permet de franchir de nouveaux seuils dans le ministère.",
  },
  {
    id: 24,
    volume: 2,
    handicapNumber: 10,
    handicapTitle: 'Handicap 10 : Ne pas faire de la reproduction sa priorité',
    blocId: 'vol2-h9-10',
    points: 4,
    prompt: 'Quelles raisons majeures imposent au leader de faire de la reproduction (formation de successeurs) une priorité ?',
    options: [
      {letter: 'A', text: 'Avoir moins de travail à faire et se retirer rapidement du service'},
      {letter: 'B', text: "Assurer la continuité de l'œuvre, éviter que Satan ne détruise ce qui a été bâti et être entouré de personnes fidèles lors des moments de faiblesse"},
      {letter: 'C', text: 'Augmenter simplement les statistiques de présence aux réunions'},
      {letter: 'D', text: 'Prouver sa supériorité sur les autres responsables de cellules'},
    ],
    correctAnswer: 'B',
    justification: "Vol. 2 (H10) : Parmi les 6 raisons : assurer la continuité de l'œuvre, éviter que Satan ne détruise ce qui a été bâti et être entouré de personnes fidèles dans les moments de faiblesse.",
  },
  {
    id: 25,
    volume: 2,
    handicapNumber: 10,
    handicapTitle: 'Handicap 10 : Ne pas faire de la reproduction sa priorité',
    blocId: 'vol2-h9-10',
    points: 4,
    prompt: "En conclusion des 10 handicaps (Vol. 1 & 2), sur quels piliers essentiels l'ouvrage insiste-t-il pour surmonter ces obstacles ?",
    options: [
      {letter: 'A', text: 'La soumission à Dieu, la sagesse, le respect du timing divin et la formation de la prochaine génération de leaders'},
      {letter: 'B', text: "La recherche de reconnaissance, l'accumulation de ressources et l'indépendance"},
      {letter: 'C', text: "L'évitement des épreuves et la recherche de raccourcis ministériels"},
      {letter: 'D', text: 'La compétition entre ministères et la centralisation de toutes les tâches'},
    ],
    correctAnswer: 'A',
    justification: "Conclusion (Vol. 1 & 2) : L'ouvrage insiste sur la soumission à Dieu, la sagesse, le respect du timing divin et la formation de la prochaine génération de leaders.",
  },
];

export const OPEN_ENDED_QUESTIONS: OpenEndedQuestion[] = [
  {
    id: 'open-1',
    title: 'Question ouverte 1 · Auto-diagnostic spirituel',
    prompt:
      'Parmi les 10 handicaps du leader étudiés dans les Volumes 1 et 2, lequel vous interpelle le plus aujourd’hui dans votre service de berger, et pourquoi ?',
    placeholder:
      'Identifiez le handicap qui vous touche le plus personnellement et expliquez les situations concrètes rencontrées dans votre ministère...',
  },
  {
    id: 'open-2',
    title: 'Question ouverte 2 · Plan d’action et reproduction',
    prompt:
      'Quelles actions concrètes et mesurables vous engagez-vous à mettre en place au cours des 30 prochains jours pour surmonter ce handicap et former des successeurs (« Timothée ») ?',
    placeholder:
      'Décrivez vos décisions pratiques (rythme de prière, redevabilité, accompagnement de jeunes leaders, discipline spirituelle...)...',
  },
];

export function getAppreciation(score: number): {label: string; summary: string} {
  if (score >= 88) {
    return {
      label: 'Maîtrise remarquable',
      summary:
        'Excellente assimilation des 10 handicaps du leader (Vol. 1 & 2). Les fondements bibliques, la posture de service et les principes de reproduction sont solidement acquis.',
    };
  }
  if (score >= 72) {
    return {
      label: 'Très bonne maîtrise',
      summary:
        "Bonne compréhension d'ensemble de l'enseignement. Quelques points ciblés restent à approfondir selon les blocs ci-dessous.",
    };
  }
  if (score >= 52) {
    return {
      label: 'Maîtrise intermédiaire',
      summary:
        'Les notions de base sont présentes, mais plusieurs principes clés des Volumes 1 et 2 méritent une révision attentive.',
    };
  }
  return {
    label: 'À consolider',
    summary:
      "Une relecture approfondie des résumés des Volumes 1 et 2 est recommandée afin d'ancrer chaque principe du leadership spirituel.",
  };
}

export function computeEvaluationResult(
  candidate: CandidateInfo,
  answers: Record<number, OptionLetter>,
  openAnswers: Record<string, string>,
  durationSeconds: number
): EvaluationResult {
  let totalScore = 0;
  let correctCount = 0;

  for (const q of QUIZ_QUESTIONS) {
    if (answers[q.id] === q.correctAnswer) {
      totalScore += q.points;
      correctCount += 1;
    }
  }

  const blocBreakdown = RUBRIC_BLOCS.map((bloc) => {
    let earnedPoints = 0;
    let blocCorrect = 0;
    for (const qId of bloc.questionIds) {
      const q = QUIZ_QUESTIONS.find((item) => item.id === qId);
      if (q && answers[qId] === q.correctAnswer) {
        earnedPoints += q.points;
        blocCorrect += 1;
      }
    }
    return {
      bloc,
      earnedPoints,
      correctCount: blocCorrect,
      totalCount: bloc.questionIds.length,
      percentage: Math.round((earnedPoints / bloc.maxPoints) * 100),
    };
  });

  const volumeBreakdown = ([1, 2] as const).map((vol) => {
    const volQuestions = QUIZ_QUESTIONS.filter((q) => q.volume === vol);
    const maxPoints = volQuestions.reduce((acc, q) => acc + q.points, 0);
    let earnedPoints = 0;
    let volCorrect = 0;
    for (const q of volQuestions) {
      if (answers[q.id] === q.correctAnswer) {
        earnedPoints += q.points;
        volCorrect += 1;
      }
    }
    return {
      volume: vol,
      label: vol === 1 ? 'Volume 1 (Handicaps 1 à 4)' : 'Volume 2 (Handicaps 5 à 10)',
      earnedPoints,
      maxPoints,
      correctCount: volCorrect,
      totalCount: volQuestions.length,
    };
  });

  return {
    candidate,
    answers,
    openAnswers,
    totalScore,
    maxScore: QUIZ_META.maxScore,
    correctCount,
    totalQuestions: QUIZ_META.totalQuestions,
    durationSeconds,
    completedAt: new Date().toISOString(),
    blocBreakdown,
    volumeBreakdown,
    appreciation: getAppreciation(totalScore),
  };
}
