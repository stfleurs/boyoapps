import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buildPageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };
const route = "/work/ti-pwen-ti-kwa/privacy/";
const content = {
  en: {
    title: "Ti Pwen Ti Kwa — Privacy information",
    intro: "This notice describes the current pre-release offline Android test build of Ti Pwen Ti Kwa by Boyo Apps. The public Google Play release is in preparation. The notice will be updated before any additional advertising, analytics or online services are introduced.",
    sections: [
      ["Data stored on your device", "Your chosen display name, game preferences, profile, progress, statistics and recent match history are stored locally. The current Android test build does not request Internet access and does not integrate an advertising or analytics SDK."],
      ["Optional external browser activity", "If you choose to open an external HTTPS link or share through another app, that service handles the information you choose to share according to its own privacy policy. A separate optional browser multiplayer server exists in the test project, but Boyo Apps does not currently operate a public online multiplayer service."],
      ["Separate browser multiplayer tests", "If a separately hosted test server is used, it may store an anonymous browser token, your chosen display name, optional Haiti affiliation, matches, rooms and ratings. Room records expire after about 24 hours of inactivity; player records may persist. The test server operator controls those records. This is not a feature of the current offline Android build."],
      ["Delete your local data", "On Android, open Settings, Apps, Ti Pwen Ti Kwa, Storage, then Clear data. This deletes your saved local game data. For browser tests, clear the site's browser storage. Contact the operator of a separately hosted test server to request removal of any server-side records."],
      ["Contact", "For questions about the app or this notice, contact Boyo Apps at boyoapps@gmail.com."],
    ],
    back: "Back to Ti Pwen Ti Kwa",
  },
  fr: {
    title: "Ti Pwen Ti Kwa — Confidentialité",
    intro: "Cette notice décrit la version Android de test hors connexion de Ti Pwen Ti Kwa par Boyo Apps. La sortie publique sur Google Play est en préparation. Cette notice sera mise à jour avant l’ajout de publicités, d’outils d’analyse ou de services en ligne supplémentaires.",
    sections: [
      ["Données conservées sur votre appareil", "Votre pseudonyme, vos préférences, votre profil, votre progression, vos statistiques et vos dernières parties sont conservés localement. La version Android de test actuelle ne demande pas d’accès à Internet et ne contient aucun SDK publicitaire ou d’analyse."],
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
  const canonical = "https://boyoapps-ti-pwen.web.app" + (locale === "fr" ? "/fr/privacy/" : "/privacy/");
  return { ...metadata, alternates: { canonical, languages: { en: "https://boyoapps-ti-pwen.web.app/privacy/", fr: "https://boyoapps-ti-pwen.web.app/fr/privacy/", "x-default": "https://boyoapps-ti-pwen.web.app/privacy/" } }, openGraph: { ...metadata.openGraph, url: canonical } };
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
