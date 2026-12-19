export const migrationPath = "/services/godaddy-to-wordpress/";
export const migrationCasePath = "/work/godaddy-to-wordpress/";

export const migrationCopy = {
  en: {
    title: "GoDaddy Website Builder to WordPress Migration",
    heading: "Move your GoDaddy website to WordPress",
    description: "Keep your domain and get a WordPress site you can edit yourself. Boyo Apps rebuilds small business sites from GoDaddy Websites + Marketing.",
    price: "From $750 USD for up to five standard pages",
    request: "Request a migration quote",
    readCase: "Read the client case study",
    details: "What’s included",
    included: [
      "Rebuild up to five standard pages with your existing copy and images in the WordPress editor.",
      "Recreate one standard contact form and check that messages reach your inbox.",
      "Check layouts on phones and desktops. Keep existing page URLs where practical and redirect changed URLs.",
      "Show you how to edit text and images in your own WordPress account.",
    ],
    scope: "Hosting, paid plugins, online stores, booking systems and extra pages are quoted separately.",
    faqHeading: "Before you move",
    faqs: [
      ["Can I keep my domain and GoDaddy account?", "Yes. You can leave the domain registered at GoDaddy and use GoDaddy WordPress hosting or another WordPress host. We plan the website switch without moving your email service."],
      ["Will my old site stay up during the rebuild?", "We build the replacement separately for your review before switching the domain. We check your pages, redirects and contact form around launch."],
      ["Is this a direct import?", "We rebuild the pages in WordPress so the content is editable there. We review your live site first and flag anything that needs a different setup, such as bookings or a store."],
    ],
    quoteIntro: "Send the current website address and tell us what you’d like to keep or change. We’ll confirm the scope and price before work starts.",
    siteLabel: "Current website URL",
    notesLabel: "What would you like to keep or change?",
    notesPlaceholder: "Pages, forms, bookings or anything else we should know",
    emailFallback: "Prefer email? Write to",
    caseTitle: "A GoDaddy site rebuilt in WordPress",
    caseDescription: "How Boyo Apps moved a client’s website from GoDaddy’s builder to WordPress while staying with GoDaddy.",
    caseSections: [
      ["The request", "A client had used GoDaddy’s website builder to get online. They wanted to manage the site in WordPress without moving away from GoDaddy."],
      ["What changed", "Boyo Apps moved the site from GoDaddy Website Builder to WordPress on GoDaddy. The client could use the WordPress editor to manage the site."],
      ["What to check on your own site", "Start with the pages people visit, your contact form, and any tools like appointment booking. Those are the things to review before deciding what a rebuild needs to include."],
    ],
    seeService: "See the WordPress migration service",
  },
  fr: {
    title: "Migration de GoDaddy Website Builder vers WordPress",
    heading: "Passez de GoDaddy Website Builder à WordPress",
    description: "Gardez votre nom de domaine et modifiez vous-même votre site WordPress. Boyo Apps recrée les sites de petites entreprises conçus avec GoDaddy Websites + Marketing.",
    price: "À partir de 750 USD pour cinq pages standard maximum",
    request: "Demander un devis de migration",
    readCase: "Lire le cas client",
    details: "Ce qui est inclus",
    included: [
      "Recréation de cinq pages standard maximum dans l’éditeur WordPress, avec vos textes et images existants.",
      "Recréation d’un formulaire de contact standard et vérification de la réception des messages dans votre boîte.",
      "Vérification sur téléphone et ordinateur. Conservation des adresses existantes lorsque c’est possible, avec redirection des pages dont l’adresse change.",
      "Présentation de votre espace WordPress pour vous montrer comment modifier les textes et les images.",
    ],
    scope: "L’hébergement, les extensions payantes, les boutiques en ligne, les systèmes de réservation et les pages supplémentaires font l’objet d’un devis séparé.",
    faqHeading: "Avant la migration",
    faqs: [
      ["Puis-je conserver mon domaine et mon compte GoDaddy ?", "Oui. Vous pouvez laisser votre domaine chez GoDaddy et choisir son hébergement WordPress ou un autre hébergeur. Nous préparons la bascule du site sans déplacer votre messagerie."],
      ["Mon ancien site restera-t-il en ligne pendant la refonte ?", "Nous préparons le nouveau site séparément, pour que vous puissiez le vérifier avant la bascule du domaine. Nous contrôlons les pages, les redirections et le formulaire de contact au moment de la mise en ligne."],
      ["Est-ce un import automatique ?", "Nous recréons les pages dans WordPress pour que vous puissiez les modifier. Nous examinons d’abord votre site pour repérer les fonctions qui demandent un traitement particulier, comme les réservations ou une boutique."],
    ],
    quoteIntro: "Envoyez-nous l’adresse de votre site et dites-nous ce que vous souhaitez garder ou changer. Nous confirmerons le périmètre et le prix avant de commencer.",
    siteLabel: "Adresse du site actuel",
    notesLabel: "Que souhaitez-vous garder ou changer ?",
    notesPlaceholder: "Pages, formulaires, réservations ou autres éléments à signaler",
    emailFallback: "Vous préférez le courriel ? Écrivez à",
    caseTitle: "Un site GoDaddy recréé dans WordPress",
    caseDescription: "Comment Boyo Apps a fait passer le site d’un client de l’éditeur GoDaddy à WordPress, sans changer d’hébergeur.",
    caseSections: [
      ["La demande", "Un client avait créé son site avec l’éditeur GoDaddy. Il voulait pouvoir le gérer dans WordPress tout en restant chez GoDaddy."],
      ["Ce qui a changé", "Boyo Apps a transféré le site de GoDaddy Website Builder vers WordPress, toujours chez GoDaddy. Le client pouvait ensuite gérer le site dans l’éditeur WordPress."],
      ["Que vérifier sur votre propre site ?", "Commencez par les pages les plus visitées, le formulaire de contact et les outils comme la prise de rendez-vous. C’est sur cette base que vous pourrez décider ce que la refonte doit couvrir."],
    ],
    seeService: "Voir le service de migration WordPress",
  },
};

export function getMigrationCopy(locale: string) {
  return locale === "fr" ? migrationCopy.fr : migrationCopy.en;
}
