/**
 * Présentation des parcours sur la vitrine Québec, tirée de la plaquette
 * « IA pour les Pros ». Même ordre que `paths.items` dans messages/fr/quebec.json,
 * qui fournit le titre, les noms des cours et les outils.
 */
export type PathDetail = {
  slug: string
  lead: string
  audience: string[]
  /** Texte de chaque cours, dans l'ordre des `points` du parcours. */
  courses: string[]
  project: string
}

export const entryCourse = {
  slug: "comprendre-ia-sans-jargon",
  lead: "Un cours d’introduction ouvert à tous, sans prérequis. Il donne à vos équipes une base commune avant les parcours par métier.",
  audience: ["Tous les métiers", "Tous les niveaux", "Équipes qui hésitent encore entre deux parcours"],
  courses: [
    "Comprendre ce qu’est l’IA générative, où elle aide vraiment et où elle se trompe.",
    "Repérer cinq situations de votre secteur où un outil d’IA peut servir.",
    "Essayer ChatGPT ou Claude, Gemini et NotebookLM sur des tâches simples.",
    "Pratiquer en groupe et poser ses questions en direct.",
  ],
  project: "Chaque personne repart avec une vision claire de l’IA et sait quel parcours métier suivre ensuite.",
} satisfies PathDetail

export const PATHS: PathDetail[] = [
  entryCourse,
  {
    slug: "ia-pour-les-commerciaux-vente",
    lead: "Pour préparer ses relances, qualifier ses clients potentiels et rédiger ses propositions avec l’aide de l’IA.",
    audience: ["Représentants et conseillers aux ventes", "Développement des affaires", "Responsables de comptes", "Directions des ventes", "Entrepreneurs"],
    courses: [
      "Courriels, relances et comptes rendus de rencontre préparés avec l’IA.",
      "Recherche et qualification de clients potentiels, propositions et réponses aux objections.",
      "Votre système de vente : veille, analyse et positionnement d’expert.",
    ],
    project: "Un système de vente prêt à l’emploi, bâti sur vos propres clients et vos propres offres.",
  },
  {
    slug: "ia-pour-le-marketing-communication",
    lead: "Pour produire des contenus, des campagnes et des visuels avec l’IA, sans perdre le ton de votre marque.",
    audience: ["Marketing", "Communications", "Gestion de communauté", "Entrepreneurs"],
    courses: [
      "Rédaction de contenus et création de visuels avec l’IA.",
      "Stratégie de contenu appuyée sur les données, campagnes par courriel et vidéos.",
      "Votre système marketing automatisé et votre positionnement d’expert.",
    ],
    project: "Un système de production de contenu, réglé pour votre marque et réutilisable d’une campagne à l’autre.",
  },
  {
    slug: "ia-pour-les-rh-recrutement",
    lead: "Pour recruter, former et fidéliser avec l’aide de l’IA, en gardant l’humain au centre des décisions.",
    audience: ["Directions des ressources humaines", "Acquisition de talents", "Conseillers RH", "Gestionnaires qui recrutent", "Fondateurs"],
    courses: [
      "Offres d’emploi, recherche et tri de candidatures, entrevues, accueil et intégration.",
      "Plans de formation, évaluations, rétroaction et stratégies de fidélisation.",
      "Rapports RH automatisés, conformité et pilotage stratégique.",
    ],
    project: "Un ensemble d’outils RH prêt à servir, conçu à partir de vos postes et de vos pratiques.",
  },
  {
    slug: "ia-pour-la-finance-comptabilite",
    lead: "Pour préparer analyses, budgets et rapports avec l’IA, et consacrer plus de temps au conseil et à la décision.",
    audience: ["Directions des finances", "Comptables", "Contrôleurs", "Responsables financiers", "Directions administratives"],
    courses: [
      "Tableaux de bord, analyses et repérage des anomalies avec l’IA.",
      "Budgets, prévisions, scénarios et présentations financières.",
      "Contrôle de gestion automatisé, veille réglementaire et analyse de documents.",
    ],
    project: "Un système de suivi financier appliqué à vos propres tableaux, sans renseignements confidentiels.",
  },
  {
    slug: "ia-pour-les-managers-dirigeants",
    lead: "Pour préparer ses réunions, suivre son équipe et appuyer ses décisions avec l’IA.",
    audience: ["Gestionnaires", "Chefs d’équipe", "Directions", "Chefs de projet", "Dirigeants"],
    courses: [
      "Réunions, comptes rendus, suivi d’équipe et veille avec l’IA.",
      "Vision stratégique, plans d’action, développement de l’équipe et présentations.",
      "Système de pilotage, intelligence d’affaires et virage IA de l’organisation.",
    ],
    project: "Un système de pilotage adapté à votre équipe, de la réunion hebdomadaire au plan d’action.",
  },
]
