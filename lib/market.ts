/**
 * Marché servi par ce déploiement. Un seul dépôt, une vitrine par marché :
 * - absent ou autre valeur : vitrine Afrique (edupro.africa), inchangée ;
 * - `quebec` : vitrine EduPro Diangal.
 *
 * NEXT_PUBLIC_* est figé au build (voir Dockerfile) : changer de marché
 * demande une nouvelle image, pas seulement un redémarrage.
 */
export const isQuebec = process.env.NEXT_PUBLIC_MARKET === "quebec"
