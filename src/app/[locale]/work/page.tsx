import type { Metadata } from "next";
import { buildAlternates } from "@/lib/metadata";
import { setRequestLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { products, standaloneUrl } from "@/lib/products";
import { AppIcon } from "@/components/AppIcon";
import { getMigrationCopy, migrationCasePath } from "@/lib/migration";

const productIcons: Record<string, string> = {
  "vendrex-pos": "/images/icons/vendrex-pos.webp",
  "tally-cart": "/images/icons/tally-cart.webp",
  "solar-align": "/images/icons/solar-align.webp",
  "receet-pro": "/images/icons/receet-pro.webp",
  "gqrly": "/images/icons/gqrly.webp",
  "next-up": "/images/icons/next-up.webp",
  "boyomart": "/images/icons/boyomart.webp",
  "solar-merge": "/images/icons/solar-merge-original.png",
  "powerwave": "/images/icons/powerwave.png",
  "duct-tape-protocol": "/images/icons/duct-tape-protocol.svg",
  "ti-pwen-ti-kwa": "/images/icons/ti-pwen-ti-kwa.webp",
};

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "work" });

  return {
    title: t("meta.title"),
    description: t("meta.description"),
    ...buildAlternates("/work/", locale),
  };
}

export default async function Work({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("work");
  const p = await getTranslations("products");

  return (
    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl">
        {t("title")}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        {t("description")}
      </p>

      <section className="mt-10 rounded-2xl border border-border bg-white p-6">
        <h2 className="text-xl font-semibold text-primary">{getMigrationCopy(locale).caseTitle}</h2>
        <p className="mt-2 text-muted">{getMigrationCopy(locale).caseDescription}</p>
        <Link href={migrationCasePath} className="mt-4 inline-flex font-semibold text-accent underline underline-offset-4">
          {getMigrationCopy(locale).readCase}
        </Link>
      </section>

      <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <article
            key={product.slug}
            className="group rounded-2xl border border-border bg-white p-8 transition-all hover:-translate-y-1 hover:border-accent/30 hover:shadow-xl"
          >
            {productIcons[product.slug] ? (
              <Image
                src={productIcons[product.slug]}
                alt={`${p(`${product.slug}.name`)} app icon`}
                width={64}
                height={64}
                className="h-14 w-14 object-contain"
              />
            ) : (
              <AppIcon name={p(`${product.slug}.name`)} color={product.iconColor} />
            )}
            <p className="mt-4 text-xs font-semibold tracking-wider text-muted">
              {p(`${product.slug}.category`)}
            </p>
            <h2 className="mt-1.5 text-xl font-semibold text-primary group-hover:text-accent">
              {p(`${product.slug}.name`)}
            </h2>
            {product.status !== "live" && (
              <span className="mt-2 inline-block rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                {product.status === "development"
                  ? t("statusBadges.inDevelopment")
                  : t("statusBadges.concept")}
              </span>
            )}
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {p(`${product.slug}.shortDescription`)}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
              {(product.externalOnly || product.standaloneWebsite) ? (
                <a href={standaloneUrl(product, locale) ?? product.website} className="font-semibold text-accent underline underline-offset-4">{t("website")}</a>
              ) : (
                <Link href={`/work/${product.slug}/`} className="font-semibold text-accent underline underline-offset-4">{t("viewDetails")}</Link>
              )}
              {product.googlePlay && product.status === "live" && (
                <a href={product.googlePlay} className="text-sm font-medium text-accent underline underline-offset-4">{t("googlePlay")}</a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
