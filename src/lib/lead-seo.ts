export const leadSeo = {
  "": {
    en: {
      title: "Hire a Website & App Developer",
      description: "Boyo Apps builds websites, Flutter mobile apps and business tools. Start a project in English or French with an independent studio based in Haiti."
    },
    fr: {
      title: "Création de sites web et d’applications en Haïti",
      description: "Boyo Apps crée des sites web, des applications Flutter et des logiciels sur mesure. Parlez-nous de votre projet en français ou en anglais."
    }
  },
  mobile: {
    en: {
      title: "Flutter Mobile App Development for Businesses",
      description: "Hire Boyo Apps to build a Flutter or Android business app. Start with one workflow, then add features such as offline use or cloud sync as needed.",
      heading: "Flutter and Android Apps for Your Business",
      next: "What should the first version do?",
      lead: "Tell us who will use the app and the one task they need to complete. We can help scope a first version around that task, so you can try it with real users before building the rest.",
      link: "Discuss your app project"
    },
    fr: {
      title: "Développement d’applications mobiles Flutter et Android",
      description: "Confiez votre application mobile à Boyo Apps. Nous développons des applications Flutter et Android pour les entreprises, avec mode hors ligne au besoin.",
      heading: "Applications Flutter et Android pour votre entreprise",
      next: "Que doit faire la première version ?",
      lead: "Dites-nous qui utilisera l’application et quelle tâche elle doit lui permettre d’accomplir. Nous pouvons définir une première version autour de cette tâche, à tester auprès de vrais utilisateurs avant d’ajouter d’autres fonctions.",
      link: "Parler de votre projet d’application"
    }
  },
  web: {
    en: {
      title: "Custom Web App Development for Small Businesses",
      description: "Hire Boyo Apps to build a customer portal, dashboard or internal web tool. Tell us what your team needs to manage online and request a quote.",
      heading: "Custom Web Apps for Small Businesses",
      next: "Need a website people can edit?",
      lead: "If you need an editable business website rather than a portal or dashboard, start with our GoDaddy-to-WordPress migration service.",
      link: "See the WordPress migration service"
    },
    fr: {
      title: "Développement d’applications web pour PME",
      description: "Boyo Apps crée des applications web sur mesure : portails clients, tableaux de bord et outils internes. Décrivez votre besoin pour demander un devis.",
      heading: "Applications web sur mesure pour PME",
      next: "Besoin d’un site que votre équipe peut modifier ?",
      lead: "Si vous cherchez un site vitrine facile à modifier plutôt qu’un portail ou un tableau de bord, découvrez notre service de migration de GoDaddy vers WordPress.",
      link: "Voir le service de migration WordPress"
    }
  },
  business: {
    en: {
      title: "Custom Business Software and Internal Tools",
      description: "Replace repetitive spreadsheet work with a tool built around your business. Boyo Apps builds inventory, reporting and other operations software.",
      heading: "Custom Business Software and Internal Tools"
    },
    fr: {
      title: "Logiciels de gestion et outils internes sur mesure",
      description: "Remplacez vos tâches répétitives sur tableur par un outil adapté à votre entreprise. Boyo Apps développe des logiciels de stock et de suivi d’activité.",
      heading: "Logiciels de gestion et outils internes sur mesure"
    }
  },
  saas: {
    en: {
      title: "SaaS MVP and Subscription App Development",
      description: "Build a focused first version of your SaaS with Boyo Apps. Scope the core workflow before adding subscriptions, billing and analytics.",
      heading: "SaaS Product Development"
    },
    fr: {
      title: "Développement de MVP SaaS et d’applications par abonnement",
      description: "Créez une première version de votre SaaS avec Boyo Apps. Définissez le parcours essentiel avant d’ajouter abonnements, facturation et statistiques.",
      heading: "Développement de produits SaaS"
    }
  }
};

export function getLeadSeo<Page extends keyof typeof leadSeo>(page: Page, locale: string): (typeof leadSeo)[Page]["en" | "fr"] {
  return leadSeo[page][locale === "fr" ? "fr" : "en"];
}
