/**
 * Présentation des parcours sur la vitrine Québec, reprise du catalogue
 * « IA pour les Pros » révisé pour le Québec. Même ordre que `paths.items` dans
 * messages/fr/quebec.json, qui fournit le titre, les noms des cours et les outils.
 */
export type PathDetail = {
  slug: string
  lead: string
  audience: string[]
  /** Un par `points` du parcours, dans le même ordre. */
  courses: { subtitle?: string; hours?: string; text: string }[]
  project: { title?: string; text?: string; items?: string[] }
}

export const PATHS: PathDetail[] = [
  {
    slug: "comprendre-ia-sans-jargon",
    lead: "Donnez à toute l’équipe une base commune : ce que l’IA sait faire, ce qu’elle ne sait pas faire et comment l’utiliser sans exposer vos données.",
    audience: ["Tous les métiers", "Tous les niveaux", "Équipes qui hésitent encore entre deux parcours"],
    courses: [
      { text: "Comprendre ce qu’est l’IA générative, où elle aide vraiment et où elle se trompe." },
      { text: "Repérer cinq situations de votre travail où l’IA peut servir." },
      { text: "Essayer deux usages avec Claude, en retirant d’abord les renseignements à protéger, et voir la même tâche faite par d’autres modèles." },
      { text: "Pratiquer en groupe et poser ses questions en direct." },
    ],
    project: { text: "Chaque personne sait rédiger une requête claire, vérifier la réponse obtenue et choisir son parcours métier." },
  },
  {
    slug: "ia-vente-developpement-affaires",
    lead: "Utilisez l’IA pour prospecter, préparer vos rencontres et conclure, sans perdre la relation avec vos clients.",
    audience: ["Représentants", "Responsables du développement des affaires", "Chargés de comptes", "Responsables des ventes", "Entrepreneurs"],
    courses: [
      { subtitle: "Courriels, relances et comptes rendus avec l’IA", hours: "10,5", text: "Rédiger vos courriels de prospection, préparer vos relances et monter vos comptes rendus, sans changer vos outils habituels." },
      { subtitle: "L’IA au service de votre pipeline", hours: "11", text: "Trouver et qualifier des clients potentiels dans le respect de la loi anti-pourriel, puis bâtir une proposition convaincante." },
      { subtitle: "Construire son système de vente augmenté par l’IA", hours: "14", text: "Mettre en place une veille automatisée, analyser vos résultats et partager les bonnes pratiques avec votre équipe." },
    ],
    project: { title: "Mon système de vente augmenté par l’IA", items: ["Dix requêtes commerciales personnalisées", "Une proposition commerciale complète", "Une fiche de préparation de rencontre", "Un tableau de bord de veille", "Un plan d’action de 30 jours"] },
  },
  {
    slug: "ia-marketing-communications",
    lead: "Produisez contenus, campagnes et visuels avec l’IA, sans perdre le ton de votre marque.",
    audience: ["Équipes de marketing", "Équipes de communications", "Gestionnaires de communauté", "Entrepreneurs"],
    courses: [
      { subtitle: "L’IA vous aide à produire vos contenus", hours: "10,5", text: "Rédiger publications, articles et infolettres, et créer des visuels professionnels sans perdre votre ton." },
      { subtitle: "L’IA appuie votre stratégie marketing", hours: "11", text: "Définir vos audiences, améliorer vos campagnes par courriel, créer des vidéos et analyser vos résultats." },
      { subtitle: "Construire sa machine marketing augmentée par l’IA", hours: "14", text: "Automatiser les étapes répétitives, analyser vos données et partager vos bonnes pratiques avec votre équipe." },
    ],
    project: { title: "Ma machine marketing augmentée par l’IA", items: ["Une stratégie de contenu de trois mois", "Vingt requêtes marketing", "Un ensemble visuel de marque", "Une première vidéo", "Un processus automatisé et documenté", "Un rapport mensuel", "Un plan d’action de 30 jours"] },
  },
  {
    slug: "ia-rh-recrutement",
    lead: "Recrutez, formez et fidélisez avec l’aide de l’IA, en gardant l’humain au centre des décisions.",
    audience: ["Directions des ressources humaines", "Conseillers en acquisition de talents", "Responsables RH", "Gestionnaires qui recrutent", "Fondateurs de jeunes entreprises"],
    courses: [
      { subtitle: "Recruter avec l’IA, décider en personne", hours: "11", text: "Rédiger des offres claires, structurer l’étude des candidatures et préparer vos entrevues, en gardant la décision entre vos mains." },
      { subtitle: "L’IA au service de votre gestion des talents", hours: "10,5", text: "Développer les compétences de vos équipes, soutenir leur engagement et construire des plans de carrière." },
      { subtitle: "Piloter les RH avec l’IA", hours: "14", text: "Automatiser vos rapports, suivre vos indicateurs et préparer vos décisions." },
    ],
    project: { title: "Mon système RH augmenté par l’IA", items: ["Une trousse de recrutement", "Un plan de formation type", "Une grille d’évaluation", "Un rapport RH automatisé", "Un tableau de bord stratégique", "Un plan d’action de 30 jours"] },
  },
  {
    slug: "ia-finance-comptabilite",
    lead: "Automatisez analyses, budgets et rapports avec l’IA, et passez d’un rôle financier opérationnel à un rôle stratégique.",
    audience: ["Directions des finances", "Comptables", "Contrôleurs", "Responsables financiers", "Directions administratives"],
    courses: [
      { subtitle: "L’IA calcule, analyse et rapporte", hours: "10,5", text: "Automatiser vos rapports, repérer les anomalies et produire des analyses de qualité." },
      { subtitle: "L’IA comme copilote financier", hours: "10,5", text: "Préparer budgets, prévisions et scénarios, puis les présenter clairement à votre direction." },
      { subtitle: "Construire son système d’analyse IA", hours: "14", text: "Organiser la conformité, la veille réglementaire et le contrôle de gestion." },
    ],
    project: { title: "Mon système d’analyse financière augmenté par l’IA", items: ["Un tableau de bord financier automatisé", "Un modèle budgétaire à trois scénarios", "Une présentation à la direction", "Un système de contrôle de gestion", "L’analyse d’un document", "Un plan d’action de 30 jours"] },
  },
  {
    slug: "ia-gestionnaires-dirigeants",
    lead: "Pilotez vos équipes, vos réunions et vos décisions avec l’aide de l’IA.",
    audience: ["Gestionnaires", "Chefs d’équipe et de service", "Chefs de projet", "Directions des opérations", "Directions générales"],
    courses: [
      { subtitle: "L’IA vous aide à y voir clair", hours: "10,5", text: "Piloter votre équipe avec des données fiables, préparer vos réunions et communiquer clairement." },
      { subtitle: "L’IA au service de votre stratégie et de votre équipe", hours: "10,5", text: "Affiner votre vision, développer votre équipe et construire des présentations qui mobilisent." },
      { subtitle: "Construire son système de pilotage augmenté par l’IA", hours: "14,5", text: "Automatiser vos rapports stratégiques, organiser l’intelligence d’affaires et fixer les règles d’usage de l’IA." },
    ],
    project: { title: "Mon système de pilotage augmenté par l’IA", items: ["Un tableau de bord de pilotage", "Un plan stratégique de 90 jours", "Un système d’intelligence d’affaires", "La feuille de route IA de l’organisation", "Une présentation au conseil d’administration", "Un plan d’action de 30 jours"] },
  },
]
