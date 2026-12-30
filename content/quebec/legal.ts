import { quebecContactEmail } from "@/lib/market"

/**
 * Textes légaux de la vitrine Québec : BROUILLONS à faire valider par un avocat.
 *
 * - `[[...]]` : renseignement manquant, surligné à l'écran.
 * - `[texte](adresse)` : lien.
 * - Une chaîne est un paragraphe, un tableau est une liste à puces.
 *
 * Quand tout est validé : compléter les `[[...]]`, puis passer LEGAL_DRAFT à false
 * (retire le bandeau et rouvre l'indexation).
 */
export const LEGAL_DRAFT = true

export type LegalSection = { title: string; body: (string | string[])[] }
export type LegalDocument = { title: string; description: string; intro: string; sections: LegalSection[] }

/** Aussi affiché sur la page Contact. Retirer la mention une fois l’adresse confirmée. */
export const EMAIL = `[${quebecContactEmail}](mailto:${quebecContactEmail}) [[adresse à confirmer]]`

export const notice: LegalDocument = {
  title: "Mentions légales",
  description: "Qui publie ce site, qui l’héberge et comment nous joindre.",
  intro: "Cette page présente l’entreprise qui publie le site EduPro Diangal.",
  sections: [
    {
      title: "Éditeur du site",
      body: [
        "Le site est publié par Edupro Diangal Inc., société constituée au fédéral, qui offre ses services sous le nom EduPro Diangal.",
        [
          "Siège : [[adresse complète]]",
          "Numéro de société fédérale : 1820177-3",
          "Numéro d’entreprise du Québec (NEQ) : [[numéro]]",
          "Courriel : " + EMAIL,
        ],
      ],
    },
    {
      title: "Responsable de la protection des renseignements personnels",
      body: ["[[Nom et titre]], joignable à " + EMAIL + ". Son rôle et vos droits sont décrits dans la [politique de confidentialité](/confidentialite)."],
    },
    {
      title: "Hébergement",
      body: ["Le site est hébergé par [[nom et adresse de l’hébergeur, lieu des serveurs]]."],
    },
    {
      title: "Catalogue et partenaires",
      body: ["Le catalogue « IA pour les Pros » est conçu avec Algorix Solutions. Les attestations sont remises au nom d’EduPro Diangal et d’Algorix."],
    },
    {
      title: "Marques et images",
      body: [
        "Claude, ChatGPT, Gemini, Copilot, Gmail, Google Sheets, Canva, HeyGen, Apollo.io, Notion et Gamma sont des marques de leurs propriétaires. Elles sont citées pour décrire les outils utilisés en formation, sans lien d’affiliation.",
        "Certaines photos proviennent d’Unsplash et sont utilisées selon sa licence.",
      ],
    },
  ],
}

export const privacy: LegalDocument = {
  title: "Politique de confidentialité",
  description: "Quels renseignements nous recueillons, pourquoi, avec qui nous les partageons et comment exercer vos droits.",
  intro: "Edupro Diangal Inc. recueille seulement les renseignements utiles pour vous répondre et vous former. Nous ne les vendons pas. Cette politique vise le site ; la plateforme de formation aura ses propres précisions, remises avant l’inscription.",
  sections: [
    {
      title: "Les renseignements que nous recueillons",
      body: [
        "Vous nous les donnez par les formulaires du site :",
        [
          "Demande de démonstration : nom, courriel professionnel, téléphone, entreprise, taille, secteur, province, ville, parcours qui vous intéresse et message.",
          "Message envoyé par la page Contact : nom, courriel, sujet et message.",
          "Infolettre : courriel.",
          "Candidature pour animer des ateliers : nom, coordonnées, expérience, spécialités, curriculum vitæ et lettre de motivation.",
        ],
        "D’autres sont recueillis automatiquement quand vous visitez le site : adresse IP, type de navigateur, page consultée et détails techniques en cas d’erreur.",
      ],
    },
    {
      title: "Pourquoi nous les utilisons",
      body: [[
        "Répondre à votre demande, préparer une démonstration et une soumission.",
        "Vous envoyer l’infolettre, si vous vous y êtes abonné.",
        "Étudier votre candidature.",
        "Protéger le site contre les envois automatisés et corriger ses erreurs.",
      ]],
    },
    {
      title: "Si vous refusez de les fournir",
      body: ["Les champs marqués d’un astérisque sont nécessaires pour traiter votre demande. Les autres sont facultatifs. Vous pouvez consulter les pages du site sans remplir de formulaire."],
    },
    {
      title: "Témoins et technologies semblables",
      body: [
        "Le site n’utilise ni publicité ciblée ni outil de mesure d’audience. Il utilise :",
        [
          "un témoin qui retient la langue du site ;",
          "Google reCAPTCHA, qui analyse votre navigation pour distinguer une personne d’un robot. Google applique sa propre [politique de confidentialité](https://policies.google.com/privacy).",
        ],
        "reCAPTCHA se charge avec les pages du site. [[Avec l’avocat : vérifier si cette technologie sert à identifier ou à profiler au sens de l’article 8.1, et s’il faut obtenir un accord avant de la charger.]]",
      ],
    },
    {
      title: "Qui y a accès",
      body: [
        "Dans notre entreprise, seules les personnes chargées des ventes, du soutien, du recrutement et de l’entretien du site y ont accès, selon leurs tâches.",
        "Nous faisons aussi appel à des fournisseurs qui traitent des renseignements pour nous :",
        [
          "hébergement du site : [[fournisseur et lieu]] ;",
          "base de données des formulaires : Supabase, [[lieu des serveurs]] ;",
          "envoi des courriels : Resend, [[lieu des serveurs]] ;",
          "protection des formulaires : Google reCAPTCHA.",
        ],
        "Nous pouvons aussi communiquer des renseignements lorsque la loi l’exige.",
      ],
    },
    {
      title: "Communication à l’extérieur du Québec",
      body: ["Certains de ces fournisseurs peuvent conserver ou traiter vos renseignements à l’extérieur du Québec. [[Confirmer que l’évaluation des facteurs relatifs à la vie privée et les ententes écrites exigées par l’article 17 sont faites pour chaque fournisseur, puis l’indiquer ici.]]"],
    },
    {
      title: "Combien de temps nous les gardons",
      body: [[
        "Demandes de démonstration et messages : [[durée]].",
        "Infolettre : jusqu’à votre désabonnement, puis [[durée]].",
        "Candidatures : [[durée]].",
      ], "À la fin de ces délais, nous détruisons les renseignements ou les rendons anonymes, sauf si la loi nous oblige à les garder."],
    },
    {
      title: "Comment nous les protégeons",
      body: ["Les échanges avec le site sont chiffrés et l’accès aux données est réservé aux personnes autorisées. [[Compléter avec les mesures réellement en place.]] Si un incident présente un risque de préjudice sérieux, nous avisons les personnes touchées et la Commission d’accès à l’information."],
    },
    {
      title: "Vos droits",
      body: [
        "Vous pouvez demander :",
        [
          "à savoir quels renseignements nous avons sur vous et à en obtenir une copie ;",
          "à recevoir dans un format informatique courant ceux que vous nous avez fournis ;",
          "à faire corriger un renseignement inexact, incomplet ou équivoque ;",
          "à retirer votre consentement ou à faire supprimer un renseignement dont nous n’avons plus besoin ;",
          "à faire cesser la diffusion d’un renseignement, dans les cas prévus par la loi.",
        ],
        "Nous ne prenons aucune décision fondée uniquement sur un traitement automatisé de vos renseignements, sauf le blocage d’un envoi jugé suspect par reCAPTCHA. Dans ce cas, écrivez-nous par courriel.",
      ],
    },
    {
      title: "Nous écrire ou porter plainte",
      body: [
        "Adressez votre demande ou votre plainte à la personne responsable de la protection des renseignements personnels : [[nom et titre]], " + EMAIL + ". Nous répondons par écrit dans les 30 jours.",
        "Si notre réponse ne vous convient pas, vous pouvez vous adresser à la [Commission d’accès à l’information du Québec](https://www.cai.gouv.qc.ca).",
      ],
    },
    {
      title: "Modifications",
      body: ["Si nous modifions cette politique, nous publions la nouvelle version ici, avec sa date, et nous signalons les changements importants sur le site."],
    },
  ],
}

export const terms: LegalDocument = {
  title: "Conditions d’utilisation",
  description: "Les règles qui s’appliquent quand vous consultez le site EduPro Diangal.",
  intro: "Ces conditions s’appliquent au site public. Les formations font l’objet d’une soumission et d’une entente distinctes, qui l’emportent en cas de différence.",
  sections: [
    {
      title: "Ce que propose le site",
      body: ["Le site présente les formations « IA pour les Pros » et permet de demander une démonstration, de s’abonner à l’infolettre ou de proposer sa candidature. On ne peut pas y acheter une formation."],
    },
    {
      title: "Demandes et soumissions",
      body: ["Une demande de démonstration ne vous engage pas à acheter. Une commande existe seulement lorsque les deux parties ont accepté une soumission écrite, qui précise le prix, les taxes, les dates et les règles d’annulation."],
    },
    {
      title: "Bonne utilisation",
      body: ["Vous vous engagez à fournir des renseignements exacts et à ne pas :", [
        "nuire au fonctionnement du site ni tenter d’accéder à des données qui ne vous sont pas destinées ;",
        "envoyer de messages automatisés ou trompeurs ;",
        "copier systématiquement le contenu du site.",
      ]],
    },
    {
      title: "Propriété intellectuelle",
      body: ["Les textes, le logo et la présentation du site appartiennent à Edupro Diangal Inc. ou à ses partenaires, sauf indication contraire. Vous pouvez partager un lien ou citer un court extrait en nommant la source. Toute autre reproduction demande notre accord écrit."],
    },
    {
      title: "Information générale",
      body: ["Nous tenons le site à jour, mais une erreur reste possible. Les renseignements sur la Loi du 1 % sont donnés à titre indicatif et ne remplacent pas l’avis d’un professionnel. Le contenu, les outils et les dates d’une formation sont confirmés dans la soumission."],
    },
    {
      title: "Liens vers d’autres sites",
      body: ["Certains liens mènent à des sites que nous ne gérons pas. Leurs propres conditions s’appliquent."],
    },
    {
      title: "Responsabilité",
      body: ["Nous ne garantissons pas que le site sera toujours accessible ou sans erreur. [[Limite de responsabilité à rédiger par l’avocat.]] Rien dans ces conditions ne réduit les droits que la loi vous accorde, notamment la Loi sur la protection du consommateur lorsqu’elle s’applique."],
    },
    {
      title: "Renseignements personnels",
      body: ["Notre [politique de confidentialité](/confidentialite) explique comment nous traitons vos renseignements."],
    },
    {
      title: "Droit applicable",
      body: ["Les lois du Québec et les lois du Canada qui s’y appliquent régissent ces conditions. Un litige relève des tribunaux du Québec, district judiciaire de [[district]], sauf si la loi vous permet de vous adresser à un autre tribunal."],
    },
    {
      title: "Modifications et contact",
      body: ["Nous pouvons modifier ces conditions. La version publiée ici, avec sa date, est celle qui s’applique. Pour toute question : " + EMAIL + "."],
    },
  ],
}
