type DetailCopy = {
  title: string;
  subtitle: string;
  description: string;
  highlights: { title: string; description: string }[];
  questions: { question: string; answer: string }[];
  status?: string;
};

export type AppDetail = {
  icon: string;
  category: string;
  privacy?: string;
  terms?: string;
  privacyLocal?: boolean;
  art?: { src: string; width: number; height: number; alt: { en: string; fr: string } };
  screenshots?: { src: string; width: number; height: number; alt: { en: string; fr: string } }[];
  en: DetailCopy;
  fr: DetailCopy;
};

export const appDetails = {
  "solar-merge": {
    icon: "/images/icons/solar-merge-original.png",
    category: "GameApplication",
    privacy: "https://solargridgame.web.app/privacy.html",
    screenshots: [{"src":"/images/screenshots/solar-merge-1.png","width":166,"height":296,"alt":{"en":"Official Google Play screenshot 1","fr":"Capture officielle Google Play 1"}},{"src":"/images/screenshots/solar-merge-2.png","width":166,"height":296,"alt":{"en":"Official Google Play screenshot 2","fr":"Capture officielle Google Play 2"}}],
    en: {
      title: "Solar Merge: Energy Puzzle",
      subtitle: "Merge. Grow. Keep your grid alive.",
      description: "Place matching energy tiles next to one another to create higher-level pieces. Build your grid from solar panels and batteries to bigger energy systems while preserving space for new tiles and planning your next move.",
      highlights: [
        { title: "Plan the next merge", description: "Combine groups of matching tiles to upgrade them, unlock new energy-themed pieces and make room on the board." },
        { title: "Chase your best score", description: "Build combos, use the grid strategically and manage each new tile before the board fills." },
        { title: "Play at your own pace", description: "Enjoy the core puzzle offline. Internet connectivity is needed for online features, such as cloud saves or rankings." },
      ],
      questions: [
        { question: "How do I play?", answer: "Place tiles on your grid and match at least three connected tiles of the same kind to create a higher-level tile." },
        { question: "Can I play without Internet?", answer: "Core puzzle gameplay works offline; online features and ads require a connection." },
      ],
    },
    fr: {
      title: "Solar Merge : puzzle énergétique",
      subtitle: "Fusionnez. Développez. Préservez votre grille.",
      description: "Placez des éléments d’énergie identiques côte à côte pour créer des pièces de niveau supérieur. Transformez des panneaux solaires et des batteries en systèmes énergétiques plus complexes, tout en préservant de la place pour les prochaines pièces.",
      highlights: [
        { title: "Anticipez la prochaine fusion", description: "Associez des groupes de pièces identiques pour les améliorer, débloquer de nouveaux éléments énergétiques et libérer de la place." },
        { title: "Battez votre record", description: "Enchaînez les combinaisons, utilisez la grille avec stratégie et gérez les nouvelles pièces avant qu’elle ne soit pleine." },
        { title: "Jouez à votre rythme", description: "Jouez hors connexion au puzzle principal. Les fonctionnalités en ligne, telles que la sauvegarde cloud et les classements, nécessitent Internet." },
      ],
      questions: [
        { question: "Comment jouer ?", answer: "Placez des pièces sur la grille et associez au moins trois pièces identiques connectées pour obtenir une pièce de niveau supérieur." },
        { question: "Puis-je jouer sans Internet ?", answer: "Le puzzle principal fonctionne hors connexion ; les fonctionnalités en ligne et les publicités nécessitent une connexion." },
      ],
    },
  },
  "powerwave": {
    icon: "/images/icons/powerwave.png",
    category: "UtilitiesApplication",
    privacy: "https://boyoapps-pages.pages.dev/powerwave/privacy/",
    terms: "https://boyoapps-pages.pages.dev/powerwave/terms/",
    screenshots: [{"src":"/images/screenshots/powerwave-1.png","width":166,"height":296,"alt":{"en":"Official Google Play screenshot 1","fr":"Capture officielle Google Play 1"}},{"src":"/images/screenshots/powerwave-2.png","width":166,"height":296,"alt":{"en":"Official Google Play screenshot 2","fr":"Capture officielle Google Play 2"}}],
    en: {
      title: "PowerWave: Charge Speed Meter",
      subtitle: "Know how your phone is really charging.",
      description: "See the net battery current reported by your Android phone, approximate charging wattage, temperature and current stability. Run repeatable charger and cable tests, then compare results and review previous charging sessions.",
      highlights: [
        { title: "Live charging readings", description: "Follow battery current in milliamps, estimated power in watts, temperature and charging status." },
        { title: "Compare chargers and cables", description: "Use built-in charging tests and comparison tools to find which setup works best on your own phone." },
        { title: "History and home-screen widget", description: "Review recorded sessions or use the widget to access the information at a glance." },
        { title: "Understand the limits", description: "The app reports the phone’s net battery current, not an external USB power meter reading. Battery level, temperature and device activity can affect the results." },
      ],
      questions: [
        { question: "Does PowerWave make my phone charge faster?", answer: "No. It helps you measure and compare charging behavior; it cannot increase the power delivered by hardware." },
        { question: "Why do readings vary?", answer: "Phones slow charging when warm or nearly full, and activity also affects net current. Compare setups under similar conditions." },
      ],
    },
    fr: {
      title: "PowerWave : mesure de charge",
      subtitle: "Comprenez comment votre téléphone se recharge.",
      description: "Découvrez le courant net de batterie signalé par votre appareil Android, la puissance de charge approximative, la température et la stabilité du courant. Testez vos chargeurs et câbles, comparez les résultats et consultez vos sessions précédentes.",
      highlights: [
        { title: "Mesures de charge en direct", description: "Suivez le courant de batterie en milliampères, la puissance estimée en watts, la température et l’état de charge." },
        { title: "Comparez chargeurs et câbles", description: "Utilisez les tests de charge et les outils de comparaison pour trouver la configuration la plus adaptée à votre téléphone." },
        { title: "Historique et widget d’accueil", description: "Consultez les sessions enregistrées ou retrouvez les informations d’un coup d’œil grâce au widget." },
        { title: "Comprenez les limites", description: "L’application affiche le courant net de batterie, et non une mesure directe obtenue avec un wattmètre USB. Le niveau de batterie, sa température et l’activité de l’appareil influencent les résultats." },
      ],
      questions: [
        { question: "PowerWave accélère-t-il la charge ?", answer: "Non. L’application aide à mesurer et comparer les conditions de charge ; elle ne peut pas augmenter la puissance fournie par le matériel." },
        { question: "Pourquoi les mesures varient-elles ?", answer: "La charge ralentit quand le téléphone chauffe ou que la batterie est presque pleine. L’utilisation de l’appareil influe aussi sur le courant net. Comparez dans des conditions similaires." },
      ],
    },
  },
  "duct-tape-protocol": {
    icon: "/images/icons/duct-tape-protocol.svg",
    category: "GameApplication",
    privacy: "https://boyoapps-pages.pages.dev/duct-tape-protocol/privacy/",
    screenshots: [{"src":"/images/screenshots/duct-tape-protocol-1.png","width":148,"height":296,"alt":{"en":"Official Google Play screenshot 1","fr":"Capture officielle Google Play 1"}},{"src":"/images/screenshots/duct-tape-protocol-2.png","width":148,"height":296,"alt":{"en":"Official Google Play screenshot 2","fr":"Capture officielle Google Play 2"}}],
    art: { src: "/images/screenshots/duct-tape-nadine.png", width: 480, height: 512, alt: { en: "Original character illustration of Nadine Baptiste", fr: "Illustration originale du personnage Nadine Baptiste" } },
    en: {
      title: "Duct Tape Protocol",
      subtitle: "Fix the ship. Survive your shift.",
      description: "You are Chief Nadine Baptiste aboard the Flawless Ascendancy, a spaceship that seems to break faster than its arrogant holographic AI, PRISTINE, can complain. Keep its systems running with tape, tools and quick decisions in a humorous sci-fi repair game.",
      highlights: [
        { title: "Repair under pressure", description: "Patch leaks, replace fuses, restore connections and solve different malfunctions through tactile gestures." },
        { title: "Explore the ship", description: "Race through distinctive rooms, tackle chain reactions and avoid obstacles between repair shifts." },
        { title: "Earn your next shift", description: "Collect scrap, improve your star ratings and work toward badges and daily challenges." },
      ],
      questions: [
        { question: "What kind of game is it?", answer: "It combines timed repair minigames, survival challenges and a lighthearted science-fiction story." },
        { question: "Where can I download it?", answer: "Use the Google Play link on this page for the Android release." },
      ],
    },
    fr: {
      title: "Duct Tape Protocol",
      subtitle: "Réparez le vaisseau. Survivez à votre service.",
      description: "Incarnez la cheffe Nadine Baptiste à bord du Flawless Ascendancy, un vaisseau qui semble tomber en panne plus vite que son intelligence artificielle holographique arrogante, PRISTINE, ne peut se plaindre. Des outils, du ruban adhésif et de bons réflexes vous aideront à survivre dans ce jeu de réparation humoristique.",
      highlights: [
        { title: "Réparez sous pression", description: "Colmatez les fuites, remplacez les fusibles, rétablissez les connexions et résolvez des pannes par différents gestes tactiles." },
        { title: "Explorez le vaisseau", description: "Parcourez les salles, gérez les réactions en chaîne et évitez les obstacles entre les réparations." },
        { title: "Préparez le prochain service", description: "Récupérez de la ferraille, améliorez votre note en étoiles et relevez les défis quotidiens pour obtenir des badges." },
      ],
      questions: [
        { question: "De quel type de jeu s’agit-il ?", answer: "Il combine des mini-jeux de réparation chronométrés, des défis de survie et une histoire de science-fiction humoristique." },
        { question: "Où le télécharger ?", answer: "Utilisez le lien Google Play de cette page pour la version Android." },
      ],
    },
  },
  "ti-pwen-ti-kwa": {
    icon: "/images/icons/ti-pwen-ti-kwa.webp",
    category: "GameApplication",
    privacyLocal: true,
    art: { src: "/images/screenshots/ti-pwen-feature.webp", width: 1024, height: 500, alt: { en: "Ti Pwen Ti Kwa notebook game artwork", fr: "Illustration du jeu sur cahier Ti Pwen Ti Kwa" } },
    screenshots: [
      { src: "/images/screenshots/ti-pwen-02.webp", width: 640, height: 1138, alt: { en: "Five-in-a-row gameplay on a notebook grid", fr: "Partie de cinq-en-ligne sur un cahier quadrillé" } },
      { src: "/images/screenshots/ti-pwen-03.webp", width: 640, height: 1138, alt: { en: "Alternative dark notebook theme", fr: "Thème sombre du cahier" } },
    ],
    en: {
      title: "Ti Pwen Ti Kwa",
      subtitle: "Five in a row, like the old school notebooks.",
      description: "Remember the squared notebook, blue dots and red crosses? Play the Haitian-inspired strategy game and connect five marks in a row before your opponent. The Android release is being prepared; this page is a preview of the current test build.",
      status: "Android release in preparation — not available to download from Google Play yet.",
      highlights: [
        { title: "Play offline", description: "Challenge the computer or pass your phone to a friend for a two-player match." },
        { title: "Make it your match", description: "Choose classic series, blitz, time attack, daily challenges or practice, with hints in practice mode." },
        { title: "A familiar notebook", description: "Unlock covers, review your moves, zoom the board, and choose Haitian Creole, French or English." },
      ],
      questions: [
        { question: "How do you win?", answer: "Place a dot or a cross in an empty square. The first player to connect five or more horizontally, vertically or diagonally wins." },
        { question: "Can I play with a friend online?", answer: "The test project supports a separate hosted browser server, but Boyo Apps has not launched a public online game service. The Android release is in preparation; offline solo and pass-and-play are the focus." },
        { question: "When can I download it?", answer: "The Google Play listing is still being prepared. A download button will appear when the Android release is public." },
      ],
    },
    fr: {
      title: "Ti Pwen Ti Kwa",
      subtitle: "Cinq en ligne, comme dans nos cahiers d’école.",
      description: "Vous souvenez-vous du cahier à carreaux, des points bleus et des croix rouges ? Retrouvez ce jeu de stratégie inspiré d’Haïti et alignez cinq symboles avant votre adversaire. La sortie Android est en préparation ; cette page présente la version de test actuelle.",
      status: "Sortie Android en préparation — pas encore disponible au téléchargement sur Google Play.",
      highlights: [
        { title: "Jouez hors connexion", description: "Affrontez l’ordinateur ou partagez votre téléphone avec un ami pour jouer à deux." },
        { title: "À chacun sa partie", description: "Choisissez les séries classiques, le blitz, le contre-la-montre, les défis quotidiens ou l’entraînement avec indices." },
        { title: "Un cahier familier", description: "Débloquez des couvertures, revoyez vos coups, zoomez sur le plateau et jouez en créole haïtien, français ou anglais." },
      ],
      questions: [
        { question: "Comment gagner ?", answer: "Placez un point ou une croix dans une case vide. Le premier à en aligner cinq ou plus horizontalement, verticalement ou en diagonale remporte la partie." },
        { question: "Puis-je jouer en ligne avec un ami ?", answer: "Le projet de test prend en charge un serveur distinct dans le navigateur, mais Boyo Apps n’a pas lancé de service de jeu public en ligne. La sortie Android privilégie le jeu solo et le jeu à deux hors connexion." },
        { question: "Quand pourrai-je télécharger le jeu ?", answer: "La fiche Google Play est en préparation. Le lien de téléchargement apparaîtra dès la sortie publique de la version Android." },
      ],
    },
  },
} satisfies Record<string, AppDetail>;

export type AppDetailSlug = keyof typeof appDetails;
