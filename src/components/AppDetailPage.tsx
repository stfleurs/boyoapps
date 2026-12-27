import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { CTA } from "@/components/CTA";
import { appDetails, type AppDetail, type AppDetailSlug } from "@/lib/app-details";
import { buildPageMetadata, siteConfig } from "@/lib/metadata";
import { products, standaloneUrl } from "@/lib/products";

type Props = { params: Promise<{ locale: string }> };
type Locale = "en" | "fr";

function getDetail(slug: AppDetailSlug, locale: string) {
  const lang: Locale = locale === "fr" ? "fr" : "en";
  const detail: AppDetail = appDetails[slug];
  return { lang, detail, copy: detail[lang], product: products.find((p) => p.slug === slug)! };
}

export async function appDetailMetadata(slug: AppDetailSlug, { params }: Props): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const { copy, detail, product } = getDetail(slug, locale);
  const metadata = buildPageMetadata(`/work/${slug}/`, locale, copy.title, copy.description);
  const shareImage = detail.art?.src ?? detail.icon;
  const canonical = standaloneUrl(product, locale);
  const alternates = canonical ? { canonical, languages: { en: standaloneUrl(product, "en")!, fr: standaloneUrl(product, "fr")!, "x-default": standaloneUrl(product, "en")! } } : metadata.alternates;
  return {
    ...metadata,
    alternates,
    openGraph: { ...metadata.openGraph, ...(canonical ? { url: canonical } : {}), images: [{ url: shareImage }] },
    twitter: { ...metadata.twitter, images: [shareImage] },
  };
}

export async function AppDetailPage({ slug, params }: Props & { slug: AppDetailSlug }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { lang, detail, copy, product } = getDetail(slug, locale);
  const fr = lang === "fr";
  const labels = fr
    ? { work: "Toutes nos applications", install: "Télécharger sur Google Play", website: "Site officiel", privacy: "Confidentialité", terms: "Conditions d’utilisation", support: "Contacter le support", features: "Découvrez les fonctionnalités", images: "Aperçu de l’application", artwork: "Illustration originale", faq: "Questions fréquentes", available: "Application Android" }
    : { work: "All our apps", install: "Get it on Google Play", website: "Official website", privacy: "Privacy information", terms: "Terms of use", support: "Contact support", features: "Explore the features", images: "See the app", artwork: "Original artwork", faq: "Frequently asked questions", available: "Android app" };
  const privacyUrl = detail.privacyLocal
    ? (standaloneUrl(product, lang) ? new URL("privacy/", standaloneUrl(product, lang)).href : `/${lang}/work/${slug}/privacy/`)
    : detail.privacy;
  // Only published apps get a store URL in their structured data.
  const schema = product.status === "live" && product.googlePlay ? {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": product.name,
    "description": copy.description,
    "applicationCategory": detail.category,
    "operatingSystem": "Android",
    "url": standaloneUrl(product, lang) ?? `${siteConfig.url}/${lang}/work/${slug}/`,
    "installUrl": product.googlePlay,
    "image": `${siteConfig.url}${detail.icon}`,
    "publisher": { "@type": "Organization", "name": siteConfig.name },
    "inLanguage": lang,
  } : null;

  return (
    <article lang={lang} className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20 lg:px-10">
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />}
      <Link href="/work/" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">← {labels.work}</Link>
      <section className="mt-6 overflow-hidden rounded-3xl border border-border bg-surface">
        <div className="grid gap-6 p-6 sm:p-10 md:grid-cols-[1.2fr_.8fr] md:items-center">
          <div>
            <div className="flex items-center gap-4">
              <Image src={detail.icon} alt="" width={88} height={88} className="h-20 w-20 rounded-2xl object-contain" priority />
              <p className="text-sm font-semibold text-accent">{labels.available}</p>
            </div>
            <h1 className="mt-5 break-words text-[clamp(2rem,5vw,3.75rem)] font-extrabold leading-tight tracking-tight text-primary">{copy.title}</h1>
            <p className="mt-4 text-xl font-semibold leading-snug text-primary-light">{copy.subtitle}</p>
            <p className="mt-5 max-w-prose leading-relaxed text-muted">{copy.description}</p>
            {copy.status && <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-900" data-release-status="pending">{copy.status}</p>}
            <div className="mt-6 flex flex-wrap gap-3">
              {product.status === "live" && product.googlePlay && (
                <a data-store-link href={product.googlePlay} rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-accent px-5 py-3 text-sm font-bold text-white hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-accent">{labels.install} ↗</a>
              )}
              {product.website && <a href={standaloneUrl(product, locale) ?? product.website} rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full border border-border bg-white px-5 py-3 text-sm font-bold text-primary hover:border-accent hover:text-accent">{labels.website} ↗</a>}
              <CTA href="/contact/" variant="outline">{labels.support}</CTA>
            </div>
          </div>
          <div className="flex min-w-0 flex-col items-center justify-center gap-3 rounded-2xl bg-white p-4 sm:p-6">
            {detail.art ? (
              <figure className="w-full">
                <Image src={detail.art.src} alt={detail.art.alt[lang]} width={detail.art.width} height={detail.art.height} sizes="(max-width: 768px) 90vw, 420px" className="h-auto w-full rounded-xl object-contain" priority />
                <figcaption className="mt-2 text-center text-xs text-muted">{labels.artwork}</figcaption>
              </figure>
            ) : (
              <Image src={detail.icon} alt={`${product.name} — ${fr ? "icône" : "app icon"}`} width={240} height={240} className="h-auto w-48 rounded-3xl object-contain sm:w-60" />
            )}
          </div>
        </div>
      </section>
      <section className="mt-12" aria-labelledby="app-features">
        <h2 id="app-features" className="text-2xl font-bold text-primary sm:text-3xl">{labels.features}</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {copy.highlights.map((item) => (
            <div key={item.title} className="rounded-2xl border border-border bg-white p-5 sm:p-6">
              <h3 className="text-lg font-bold text-primary">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
      {!!detail.screenshots?.length && (
        <section className="mt-14" aria-labelledby="app-images">
          <h2 id="app-images" className="text-2xl font-bold text-primary sm:text-3xl">{labels.images}</h2>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {detail.screenshots.map((shot) => (
              <figure key={shot.src} className="flex min-w-0 flex-col items-center rounded-2xl border border-border bg-surface p-4">
                <Image src={shot.src} alt={shot.alt[lang]} width={shot.width} height={shot.height} sizes="(max-width: 640px) 80vw, 360px" className="h-auto max-h-[660px] max-w-full rounded-xl object-contain" />
                <figcaption className="mt-3 text-center text-sm text-muted">{shot.alt[lang]}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
      <section className="mt-14" aria-labelledby="app-questions">
        <h2 id="app-questions" className="text-2xl font-bold text-primary sm:text-3xl">{labels.faq}</h2>
        <div className="mt-4 divide-y divide-border rounded-2xl border border-border">
          {copy.questions.map((item) => (
            <div key={item.question} className="p-5 sm:p-6">
              <h3 className="font-bold text-primary">{item.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>
      <nav aria-label={fr ? "Assistance et informations légales" : "Support and legal information"} className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-6 text-sm font-semibold text-accent">
        {privacyUrl && <a href={privacyUrl} className="hover:underline">{labels.privacy}</a>}
        {detail.terms && <a href={detail.terms} className="hover:underline">{labels.terms}</a>}
        <Link href="/contact/" className="hover:underline">{labels.support}</Link>
      </nav>
    </article>
  );
}
