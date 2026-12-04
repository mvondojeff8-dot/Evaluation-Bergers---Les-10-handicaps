import type {
  AssessmentAxe,
  AssessmentCriterion,
  CandidateInfo,
  EvaluationResult,
  InterpretationTier,
  PastoralPlan2027,
  RatingScaleItem,
  RatingValue,
} from '../types/quiz';

export const QUIZ_META = {
  organization: 'RÉSEAU ICC YAOUNDÉ — BILAN PASTORAL DE FIN D’ANNÉE & PROJECTION 2027',
  title: 'Grille d’Auto-Évaluation des Bergers et Pasteurs',
  subtitle:
    'Examen personnel devant Dieu à la lumière des 10 Handicaps du Leader (Vol. 1 & 2) de l’Apôtre Yvan Castanou — Barème sur 100 points',
  instruction:
    'Cette auto-évaluation n’est pas un examen théorique, mais un miroir spirituel sincère (Hébreux 10:22) pour dresser le bilan de votre service en cette fin d’année et préparer votre montée en dimension pour 2027.',
  openQuestionPrompt: 'Que penses-tu que l’église a comme témoignage de toi ?',
  totalCriteria: 25,
  maxScore: 100,
};

export const RATING_SCALE: RatingScaleItem[] = [
  {value: 0, label: 'Jamais', descriptor: 'Handicap actif'},
  {value: 1, label: 'Rarement', descriptor: 'Faible'},
  {value: 2, label: 'Irrégulier', descriptor: 'En progrès'},
  {value: 3, label: 'Souvent', descriptor: 'Acquis'},
  {value: 4, label: 'Constamment', descriptor: 'Style de vie établi'},
];

export const ASSESSMENT_AXES: AssessmentAxe[] = [
  {
    id: 'axe-1',
    title: 'Axe 1 : Leadership Bâtisseur',
    shortTitle: 'Axe 1 · Bâtisseur',
    handicapAnchor: 'Handicap 1 — Conduire au lieu de construire',
    criteriaLabel: 'C1 à C4 (4 critères)',
    criterionIds: [1, 2, 3, 4],
    maxPoints: 16,
  },
  {
    id: 'axe-2',
    title: 'Axe 2 : Vie de Prière & Intimité',
    shortTitle: 'Axe 2 · Prière',
    handicapAnchor: 'Handicap 2 — Faible qualité de la vie de prière',
    criteriaLabel: 'C5 à C8 (4 critères)',
    criterionIds: [5, 6, 7, 8],
    maxPoints: 16,
  },
  {
    id: 'axe-3',
    title: 'Axe 3 : Consécration, Foi & Sacrifice',
    shortTitle: 'Axe 3 · Sacrifice',
    handicapAnchor: 'Handicaps 3 & 4 — Excuses & Refus de payer le prix',
    criteriaLabel: 'C9 à C13 (5 critères)',
    criterionIds: [9, 10, 11, 12, 13],
    maxPoints: 20,
  },
  {
    id: 'axe-4',
    title: 'Axe 4 : Sagesse, Caractère & Intégrité',
    shortTitle: 'Axe 4 · Sagesse',
    handicapAnchor: 'Handicaps 7 & 8 — Dettes spirituelles & Manque de sagesse',
    criteriaLabel: 'C14 à C18 (5 critères)',
    criterionIds: [14, 15, 16, 17, 18],
    maxPoints: 20,
  },
  {
    id: 'axe-5',
    title: 'Axe 5 : Honneur aux Pères & Alignement',
    shortTitle: 'Axe 5 · Alignement',
    handicapAnchor: 'Handicaps 5, 6 & 9 — Timing, Place & Grâces des pères',
    criteriaLabel: 'C19 à C22 (4 critères)',
    criterionIds: [19, 20, 21, 22],
    maxPoints: 16,
  },
  {
    id: 'axe-6',
    title: 'Axe 6 : Discipolat & Reproduction',
    shortTitle: 'Axe 6 · Reproduction',
    handicapAnchor: 'Handicap 10 — Priorité à la reproduction',
    criteriaLabel: 'C23 à C25 (3 critères)',
    criterionIds: [23, 24, 25],
    maxPoints: 12,
  },
];

export const ASSESSMENT_CRITERIA: AssessmentCriterion[] = [
  // Axe 1
  {
    id: 1,
    code: 'C1',
    axeId: 'axe-1',
    axeTitle: 'Axe 1 : Leadership Bâtisseur',
    handicapRef: 'Handicap 1 — Construire les vies au lieu de simplement conduire',
    title: 'Pureté de mes motivations',
    description:
      'Je sers sans rechercher la reconnaissance des hommes ni aucun intérêt financier ou gain sordide, mais uniquement pour bâtir l’Église de Christ (Psaumes 127:1 ; 1 Pierre 5:2 ; Luc 16:13).',
  },
  {
    id: 2,
    code: 'C2',
    axeId: 'axe-1',
    axeTitle: 'Axe 1 : Leadership Bâtisseur',
    handicapRef: 'Handicap 1 — Construire les vies au lieu de simplement conduire',
    title: 'Priorité à la transformation des vies',
    description:
      'Je mesure mon fruit pastoral non aux discours ou aux chiffres seuls, mais à la qualité des vies brisées qui sont restaurées et transformées (Matthieu 11:28 ; Matthieu 16:18).',
  },
  {
    id: 3,
    code: 'C3',
    axeId: 'axe-1',
    axeTitle: 'Axe 1 : Leadership Bâtisseur',
    handicapRef: 'Handicap 1 — Construire les vies au lieu de simplement conduire',
    title: 'Fardeau d’intercession pour les brebis affligées',
    description:
      'Lorsque des âmes sous ma responsabilité sont malades, bloquées ou oppressées, je vais supplier Dieu et pleurer dans l’intercession jusqu’à voir leur délivrance (Hébreux 5:7).',
  },
  {
    id: 4,
    code: 'C4',
    axeId: 'axe-1',
    axeTitle: 'Axe 1 : Leadership Bâtisseur',
    handicapRef: 'Handicap 1 — Construire les vies au lieu de simplement conduire',
    title: 'Dépendance du Saint-Esprit',
    description:
      'Je veille à ce que mes motivations et mon attitude attirent la manifestation de la présence de Dieu au milieu du peuple plutôt que de m’appuyer sur des méthodes humaines.',
  },
  // Axe 2
  {
    id: 5,
    code: 'C5',
    axeId: 'axe-2',
    axeTitle: 'Axe 2 : Vie de Prière & Intimité avec Dieu',
    handicapRef: 'Handicap 2 — Cultiver une intimité authentique',
    title: 'Obsession quotidienne pour la présence de Dieu',
    description:
      'La rencontre personnelle avec Dieu est une obsession quotidienne dans mon agenda, et non une simple préparation de messages ou de réunions (Psaumes 63:2).',
  },
  {
    id: 6,
    code: 'C6',
    axeId: 'axe-2',
    axeTitle: 'Axe 2 : Vie de Prière & Intimité avec Dieu',
    handicapRef: 'Handicap 2 — Cultiver une intimité authentique',
    title: 'Recherche de Dieu Lui-même avant l’onction',
    description:
      'Ma priorité absolue est de connaître Dieu dans son intimité et de faire sa volonté plutôt que de courir après une réputation d’onction (Psaumes 27:4).',
  },
  {
    id: 7,
    code: 'C7',
    axeId: 'axe-2',
    axeTitle: 'Axe 2 : Vie de Prière & Intimité avec Dieu',
    handicapRef: 'Handicap 2 — Cultiver une intimité authentique',
    title: 'Sincérité totale devant le Seigneur',
    description:
      'Dans mon lieu secret, je me présente devant Dieu avec un cœur vrai, sans masque ni faux-semblant religieux (Hébreux 10:22).',
  },
  {
    id: 8,
    code: 'C8',
    axeId: 'axe-2',
    axeTitle: 'Axe 2 : Vie de Prière & Intimité avec Dieu',
    handicapRef: 'Handicap 2 — Cultiver une intimité authentique',
    title: 'Promptitude à confesser mes péchés',
    description:
      'Dès que le Saint-Esprit me reprend sur une faute, je confesse rapidement mes péchés afin qu’aucun mur ne bloque ma communion avec Dieu (Ésaïe 59:1-2 ; 1 Jean 1:9).',
  },
  // Axe 3
  {
    id: 9,
    code: 'C9',
    axeId: 'axe-3',
    axeTitle: 'Axe 3 : Consécration, Foi & Sacrifice',
    handicapRef: 'Handicaps 3 & 4 — Bannir les excuses et payer le prix',
    title: 'Démantèlement de la forteresse des excuses',
    description:
      'Je refuse de justifier mon manque de résultats en rejetant la faute sur les circonstances, le manque d’argent ou les personnes (Luc 22:35).',
  },
  {
    id: 10,
    code: 'C10',
    axeId: 'axe-3',
    axeTitle: 'Axe 3 : Consécration, Foi & Sacrifice',
    handicapRef: 'Handicaps 3 & 4 — Bannir les excuses et payer le prix',
    title: 'Marche par la vision et l’obéissance',
    description:
      'Je crois que Dieu commence toujours par la vision et non par la provision, et j’avance avec persévérance dans l’obéissance jusqu’à voir la manifestation de ses ressources.',
  },
  {
    id: 11,
    code: 'C11',
    axeId: 'axe-3',
    axeTitle: 'Axe 3 : Consécration, Foi & Sacrifice',
    handicapRef: 'Handicaps 3 & 4 — Bannir les excuses et payer le prix',
    title: 'Renoncement aux raccourcis et au confort présent',
    description:
      'J’accepte de gravir les escaliers de l’effort, de la diligence et de la souffrance pour Christ, refusant de chercher la couronne de gloire sans la couronne d’épines (2 Timothée 2:3).',
  },
  {
    id: 12,
    code: 'C12',
    axeId: 'axe-3',
    axeTitle: 'Axe 3 : Consécration, Foi & Sacrifice',
    handicapRef: 'Handicaps 3 & 4 — Bannir les excuses et payer le prix',
    title: 'Joie au milieu des mauvais traitements et fausses accusations',
    description:
      'J’endure avec joie les incompréhensions, critiques ou fausses accusations à cause de Christ, laissant le sacrifice produire en moi une véritable humilité.',
  },
  {
    id: 13,
    code: 'C13',
    axeId: 'axe-3',
    axeTitle: 'Axe 3 : Consécration, Foi & Sacrifice',
    handicapRef: 'Handicaps 3 & 4 — Bannir les excuses et payer le prix',
    title: 'Persévérance dans l’amour malgré l’ingratitude',
    description:
      'Je continue de prendre soin des âmes même lorsqu’elles sont ingrates ou me trahissent, sachant que l’on récolte toujours ce que l’on sème, même si ce n’est pas là où l’on a semé.',
  },
  // Axe 4
  {
    id: 14,
    code: 'C14',
    axeId: 'axe-4',
    axeTitle: 'Axe 4 : Sagesse, Caractère & Intégrité',
    handicapRef: 'Handicaps 7 & 8 — Honorer ses dettes spirituelles et marcher avec sagesse',
    title: 'Équité et bienveillance envers les brebis',
    description:
      'Je veille à ne jamais maltraiter les membres de mon ministère, à agir avec justice et à ne jamais rendre le mal pour le mal.',
  },
  {
    id: 15,
    code: 'C15',
    axeId: 'axe-4',
    axeTitle: 'Axe 4 : Sagesse, Caractère & Intégrité',
    handicapRef: 'Handicaps 7 & 8 — Honorer ses dettes spirituelles et marcher avec sagesse',
    title: 'Intégrité dans mes vœux, mon mariage et la vérité',
    description:
      'J’honore fidèlement mes vœux envers Dieu, j’honore mon mariage (ou ma pureté) et je refuse de cautionner de mauvaises actions.',
  },
  {
    id: 16,
    code: 'C16',
    axeId: 'axe-4',
    axeTitle: 'Axe 4 : Sagesse, Caractère & Intégrité',
    handicapRef: 'Handicaps 7 & 8 — Honorer ses dettes spirituelles et marcher avec sagesse',
    title: 'Dépendance de la sagesse divine',
    description:
      'Au-delà de mes connaissances ou de mon intelligence, je m’appuie sur Dieu et je demande conseil avant de prendre des décisions importantes.',
  },
  {
    id: 17,
    code: 'C17',
    axeId: 'axe-4',
    axeTitle: 'Axe 4 : Sagesse, Caractère & Intégrité',
    handicapRef: 'Handicaps 7 & 8 — Honorer ses dettes spirituelles et marcher avec sagesse',
    title: 'Maîtrise de soi et qualité d’écoute',
    description:
      'Je suis lent à la colère et je prends le temps d’écouter attentivement les personnes avant de parler ou de juger.',
  },
  {
    id: 18,
    code: 'C18',
    axeId: 'axe-4',
    axeTitle: 'Axe 4 : Sagesse, Caractère & Intégrité',
    handicapRef: 'Handicaps 7 & 8 — Honorer ses dettes spirituelles et marcher avec sagesse',
    title: 'Impartialité et humilité pour reconnaître mes fautes',
    description:
      'J’évite tout favoritisme dans l’église et j’ai l’humilité de reconnaître mes torts lorsque je me trompe.',
  },
  // Axe 5
  {
    id: 19,
    code: 'C19',
    axeId: 'axe-5',
    axeTitle: 'Axe 5 : Honneur aux Pères & Alignement',
    handicapRef: 'Handicaps 5, 6 & 9 — Timing divin, juste place et connexion aux pères',
    title: 'Respect du timing divin et fidélité dans la préparation',
    description:
      'Je respecte le temps de Dieu sans précipitation ni impatience, demeurant fidèle et obéissant dans ma saison de préparation jusqu’à porter du fruit.',
  },
  {
    id: 20,
    code: 'C20',
    axeId: 'axe-5',
    axeTitle: 'Axe 5 : Honneur aux Pères & Alignement',
    handicapRef: 'Handicaps 5, 6 & 9 — Timing divin, juste place et connexion aux pères',
    title: 'Épanouissement à ma juste place',
    description:
      'Je sers avec joie à l’endroit précis où Dieu m’a assigné selon mes talents et mes dons, en valorisant l’importance de chaque membre du corps.',
  },
  {
    id: 21,
    code: 'C21',
    axeId: 'axe-5',
    axeTitle: 'Axe 5 : Honneur aux Pères & Alignement',
    handicapRef: 'Handicaps 5, 6 & 9 — Timing divin, juste place et connexion aux pères',
    title: 'Honneur envers les autorités et service qui décharge les pères',
    description:
      'Je m’abstiens de critiquer les figures d’autorité et je paie le prix pour décharger mes responsables spirituels, me qualifiant ainsi pour le transfert d’onction (Nombres 11:16-17).',
  },
  {
    id: 22,
    code: 'C22',
    axeId: 'axe-5',
    axeTitle: 'Axe 5 : Honneur aux Pères & Alignement',
    handicapRef: 'Handicaps 5, 6 & 9 — Timing divin, juste place et connexion aux pères',
    title: 'Connexion aux grâces des pères et des frères plus prolifiques',
    description:
      'Je demeure humblement connecté aux leaders plus expérimentés pour recevoir de leur héritage spirituel, capitaliser sur leur sagesse et franchir de nouveaux seuils.',
  },
  // Axe 6
  {
    id: 23,
    code: 'C23',
    axeId: 'axe-6',
    axeTitle: 'Axe 6 : Discipolat & Reproduction',
    handicapRef: 'Handicap 10 — Faire de la reproduction une priorité',
    title: 'Regard positif et investissement sur la jeunesse',
    description:
      'Au lieu de me plaindre d’avoir beaucoup de jeunes, je bénis Dieu pour leur zèle et je m’investis pour les transformer en des « Timothée » compagnons d’œuvre.',
  },
  {
    id: 24,
    code: 'C24',
    axeId: 'axe-6',
    axeTitle: 'Axe 6 : Discipolat & Reproduction',
    handicapRef: 'Handicap 10 — Faire de la reproduction une priorité',
    title: 'Formation intentionnelle de successeurs',
    description:
      'Je fais de la reproduction une priorité stratégique afin d’assurer la continuité de l’œuvre et d’éviter que l’ennemi ne détruise ce qui a été bâti.',
  },
  {
    id: 25,
    code: 'C25',
    axeId: 'axe-6',
    axeTitle: 'Axe 6 : Discipolat & Reproduction',
    handicapRef: 'Handicap 10 — Faire de la reproduction une priorité',
    title: 'Construction d’un entourage de disciples fidèles',
    description:
      'Je bâtis autour de moi des disciples loyaux et matures capables de porter la charge avec moi et de me soutenir dans les moments de faiblesse.',
  },
];

export const INTERPRETATION_TIERS: InterpretationTier[] = [
  {
    id: 'mature',
    rangeLabel: '85 à 100 pts',
    minScore: 85,
    maxScore: 100,
    diagnostic: 'Berger Bâtisseur Mature',
    orientation2027:
      'Consolider l’intimité avec Dieu, accélérer la multiplication des disciples (Timothée) et porter les plus faibles vers de nouveaux seuils.',
    tone: 'mature',
  },
  {
    id: 'growth',
    rangeLabel: '65 à 84 pts',
    minScore: 65,
    maxScore: 84,
    diagnostic: 'Berger en Croissance',
    orientation2027:
      'Identifier les 1 ou 2 axes en dessous de 75 % (prière, sacrifice ou sagesse) et engager un plan de correction ciblé dès le premier trimestre 2027.',
    tone: 'growth',
  },
  {
    id: 'alert',
    rangeLabel: '45 à 64 pts',
    minScore: 45,
    maxScore: 64,
    diagnostic: 'Berger en Alerte',
    orientation2027:
      'Plusieurs handicaps freinent le fruit du ministère. Reprendre les fondements : vie de prière quotidienne, renoncement aux excuses et soumission aux pères.',
    tone: 'alert',
  },
  {
    id: 'critical',
    rangeLabel: 'Moins de 45 pts',
    minScore: 0,
    maxScore: 44,
    diagnostic: 'Alerte Critique',
    orientation2027:
      'Temps d’arrêt indispensable avec un responsable spirituel pour guérir les blessures, solder les dettes spirituelles et restaurer l’autel de prière.',
    tone: 'critical',
  },
];

export function getInterpretationTier(score: number): InterpretationTier {
  return (
    INTERPRETATION_TIERS.find((tier) => score >= tier.minScore && score <= tier.maxScore) ??
    INTERPRETATION_TIERS[INTERPRETATION_TIERS.length - 1]
  );
}

export function getRatingItem(value: RatingValue | undefined): RatingScaleItem | null {
  if (value === undefined) return null;
  return RATING_SCALE.find((r) => r.value === value) ?? null;
}

export function computeEvaluationResult(
  candidate: CandidateInfo,
  ratings: Record<number, RatingValue>,
  plan2027: PastoralPlan2027,
  durationSeconds: number
): EvaluationResult {
  let totalScore = 0;
  for (const c of ASSESSMENT_CRITERIA) {
    totalScore += ratings[c.id] ?? 0;
  }

  const axeBreakdown = ASSESSMENT_AXES.map((axe) => {
    let earnedPoints = 0;
    for (const cId of axe.criterionIds) {
      earnedPoints += ratings[cId] ?? 0;
    }
    return {
      axe,
      earnedPoints,
      percentage: Math.round((earnedPoints / axe.maxPoints) * 100),
    };
  });

  return {
    candidate,
    ratings,
    plan2027,
    totalScore,
    maxScore: QUIZ_META.maxScore,
    durationSeconds,
    completedAt: new Date().toISOString(),
    axeBreakdown,
    interpretation: getInterpretationTier(totalScore),
  };
}
