import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buildPageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };
const route = "/work/ti-pwen-ti-kwa/privacy/";
const content = {
  en: {
    title: "Ti Pwen Ti Kwa — Privacy information",
    intro: "This notice describes Ti Pwen Ti Kwa by Boyo Apps, including the offline 2.0 test build and the planned ad-supported Android 2.1 release. The public Google Play release is in preparation.",
    sections: [
      ["Data stored on your device", "Your chosen display name, game preferences, profile, progress, statistics and recent match history are stored locally. Android 2.0 does not integrate an advertising or analytics SDK. In version 2.1, your age range and reward records are also stored on your device; the game can still be played offline and does not require an account."],
      ["Advertising and privacy choices (Android 2.1)", "Android 2.1 integrates Google AdMob and the Google User Messaging Platform. The game code requests ads only for users who select age 18 or older and after a successful consent check. Under-18 users and those who do not disclose their age can still play without ad requests from game code. Google may collect and share IP addresses (which can indicate approximate location), interactions with ads and the app, diagnostics and device or account identifiers such as the advertising ID and app set ID for advertising, measurement, and fraud prevention. Google processes these data in accordance with its own privacy policy and transfers SDK user data encrypted in transit. The game does not send your game profile or match history to the ad SDK. You may manage age-range and advertising privacy choices in Settings, and reset or delete your advertising ID in Android settings. Learn more at https://policies.google.com/privacy and https://developers.google.com/admob/android/privacy/play-data-disclosure."],
      ["Optional gameplay analytics (Android)", "In versions that include Google Analytics for Firebase, optional analytics is disabled by default and enabled only when a player aged 18 or older explicitly agrees. Google Analytics may process app-instance and installation identifiers, approximate geographic information derived from network information, device and app version details, session and screen usage, local game mode and outcome, challenge-share initiation and challenge starts, and ad load or display diagnostics. These data help Boyo Apps understand usage and improve the game. The game does not send your display name, game board, moves, match identifiers, Play Games player ID or multiplayer room code in these analytics events. Analytics advertising ID collection and ad-personalization signals are disabled in this integration. You can withdraw your analytics choice under Settings; this disables future analytics collection and resets local Analytics data and its app-instance ID. Previously collected aggregate reports may remain. Declining analytics does not prevent playing. Learn more at https://firebase.google.com/docs/analytics and https://policies.google.com/privacy."],
      ["Optional external browser activity", "If you choose to open an external HTTPS link or share through another app, that service handles the information you choose to share according to its own privacy policy. A separate optional browser multiplayer server exists in the test project, but Boyo Apps does not currently operate a public online multiplayer service."],
      ["Separate browser multiplayer tests", "If a separately hosted test server is used, it may store an anonymous browser token, your chosen display name, optional Haiti affiliation, matches, rooms and ratings. Room records expire after about 24 hours of inactivity; player records may persist. The test server operator controls those records. This is not a feature of the current offline Android build."],
      ["Delete your local data", "On Android, open Settings, Apps, Ti Pwen Ti Kwa, Storage, then Clear data. This deletes your saved local game data. For browser tests, clear the site's browser storage. Contact the operator of a separately hosted test server to request removal of any server-side records."],
      ["Contact", "For questions about the app or this notice, contact Boyo Apps at boyoapps@gmail.com."],
    ],
    back: "Back to Ti Pwen Ti Kwa",
  },
  fr: {
    title: "Ti Pwen Ti Kwa — Confidentialité",
    intro: "Cette notice décrit Ti Pwen Ti Kwa de Boyo Apps, notamment la version de test hors connexion 2.0 et la version Android 2.1 prévue avec publicité. La sortie publique sur Google Play est en préparation.",
    sections: [
      ["Données conservées sur votre appareil", "Votre pseudonyme, vos préférences, votre profil, votre progression, vos statistiques et vos dernières parties sont conservés localement. La version Android 2.0 ne contient aucun SDK publicitaire ou d’analyse. Dans la version 2.1, votre tranche d’âge et les données relatives aux récompenses sont également conservées sur votre appareil ; le jeu reste utilisable hors connexion sans compte."],
      ["Publicité et choix de confidentialité (Android 2.1)", "La version Android 2.1 intègre Google AdMob et Google User Messaging Platform. Le jeu ne demande des annonces que pour les personnes ayant sélectionné 18 ans ou plus, après vérification réussie du consentement. Les personnes de moins de 18 ans ou qui préfèrent ne pas communiquer leur âge peuvent jouer sans demande d’annonce par le code du jeu. Google peut collecter et partager les adresses IP (qui peuvent indiquer une localisation approximative), les interactions avec les annonces et l’application, les diagnostics et les identifiants de l’appareil ou du compte, dont l’identifiant publicitaire et l’identifiant de groupe d’applications, à des fins de publicité, de mesure et de prévention de la fraude. Google traite ces données conformément à sa propre politique de confidentialité ; les données du SDK sont chiffrées pendant leur transfert. Le jeu ne transmet pas votre profil ou votre historique de parties au SDK publicitaire. Vous pouvez gérer votre tranche d’âge et les choix de confidentialité publicitaire dans les paramètres du jeu et réinitialiser ou supprimer l’identifiant publicitaire dans les paramètres Android. Informations complémentaires : https://policies.google.com/privacy et https://developers.google.com/admob/android/privacy/play-data-disclosure."],
      ["Statistiques de jeu facultatives (Android)", "Dans les versions qui intègrent Google Analytics pour Firebase, les statistiques facultatives sont désactivées par défaut et ne sont activées que si une personne âgée de 18 ans ou plus y consent explicitement. Google Analytics peut traiter des identifiants d’instance et d’installation, une localisation approximative déduite des informations réseau, des informations sur l’appareil et la version de l’application, les sessions et écrans utilisés, le mode et le résultat des parties locales, les intentions de partage de défis et le démarrage de défis, ainsi que des diagnostics de chargement ou d’affichage publicitaire. Ces données aident Boyo Apps à comprendre l’utilisation et à améliorer le jeu. Le jeu ne transmet pas votre pseudonyme, le plateau, les coups, les identifiants de partie, l’identifiant de joueur Play Games ou les codes de salon multijoueur dans ces événements. La collecte de l’identifiant publicitaire par Analytics et les signaux de personnalisation publicitaire sont désactivés dans cette intégration. Vous pouvez retirer votre consentement dans Réglages : cela désactive la collecte future et réinitialise les données Analytics locales et l’identifiant d’instance. Les rapports agrégés déjà collectés peuvent subsister. Le refus n’empêche pas de jouer. Informations complémentaires : https://firebase.google.com/docs/analytics et https://policies.google.com/privacy."],
      ["Activité facultative dans un navigateur externe", "Si vous décidez d’ouvrir un lien HTTPS externe ou de partager via une autre application, ce service traite les informations que vous choisissez de partager conformément à sa propre politique de confidentialité. Le projet de test contient un serveur multijoueur facultatif distinct pour navigateur, mais Boyo Apps ne propose pas actuellement de service multijoueur public en ligne."],
      ["Tests multijoueurs distincts dans le navigateur", "Lorsqu’un serveur de test hébergé séparément est utilisé, il peut conserver un jeton anonyme du navigateur, votre pseudonyme, votre affiliation facultative à Haïti, vos parties, salons et classements. Les salons expirent après environ 24 heures d’inactivité ; les données des joueurs peuvent subsister. L’opérateur du serveur de test contrôle ces enregistrements. Cela ne fait pas partie de la version Android hors connexion actuelle."],
      ["Supprimer vos données locales", "Sur Android, ouvrez Paramètres, Applications, Ti Pwen Ti Kwa, Stockage, puis Effacer les données. Cela supprime vos données de jeu locales. Pour les tests dans un navigateur, effacez le stockage du site. Contactez l’opérateur d’un serveur de test distinct pour demander la suppression des données enregistrées sur son serveur."],
      ["Contact", "Pour toute question concernant l’application ou cette notice, contactez Boyo Apps à boyoapps@gmail.com."],
    ],
    back: "Retour à Ti Pwen Ti Kwa",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = locale === "fr" ? content.fr : content.en;
  const metadata = buildPageMetadata(route, locale, copy.title, copy.intro);
  const canonical = "https://tipwentikwa.boyoapps.com" + (locale === "fr" ? "/fr/privacy/" : "/privacy/");
  return { ...metadata, alternates: { canonical, languages: { en: "https://tipwentikwa.boyoapps.com/privacy/", fr: "https://tipwentikwa.boyoapps.com/fr/privacy/", "x-default": "https://tipwentikwa.boyoapps.com/privacy/" } }, openGraph: { ...metadata.openGraph, url: canonical } };
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = locale === "fr" ? content.fr : content.en;
  return <article className="mx-auto max-w-3xl px-6 py-16">
    <Link href="/work/ti-pwen-ti-kwa/" className="text-sm font-semibold text-accent underline">← {copy.back}</Link>
    <h1 className="mt-6 text-3xl font-bold text-primary sm:text-4xl">{copy.title}</h1>
    <p className="mt-5 leading-relaxed text-muted">{copy.intro}</p>
    {copy.sections.map(([title, body]) => <section key={title} className="mt-8">
      <h2 className="text-xl font-bold text-primary">{title}</h2>
      <p className="mt-3 leading-relaxed text-muted">{body}</p>
    </section>)}
    <a href="mailto:boyoapps@gmail.com" className="mt-6 inline-block text-accent underline">boyoapps@gmail.com</a>
  </article>;
}
