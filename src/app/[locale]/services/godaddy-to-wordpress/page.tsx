import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { CTA } from "@/components/CTA";
import { buildAlternates, siteConfig } from "@/lib/metadata";
import { getMigrationCopy, migrationCasePath, migrationPath } from "@/lib/migration";
import { ContactForm } from "../../contact/ContactForm";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { title, description } = getMigrationCopy(locale);
  return { title, description, ...buildAlternates(migrationPath, locale) };
}

export default async function WordPressMigration({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getMigrationCopy(locale);

  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
      <p className="mb-4 text-sm font-semibold tracking-widest text-accent uppercase">WordPress</p>
      <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-primary sm:text-5xl">{copy.heading}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{copy.description}</p>
      <p className="mt-6 text-lg font-semibold text-primary">{copy.price}</p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a href="#migration-quote" className="inline-flex rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">{copy.request}</a>
        <CTA href={migrationCasePath} variant="outline">{copy.readCase}</CTA>
      </div>
      <section className="mt-12 rounded-2xl border border-border bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-primary">{copy.details}</h2>
        <ul className="mt-5 list-disc space-y-3 pl-5 leading-relaxed text-muted">
          {copy.included.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p className="mt-6 border-t border-border pt-5 text-sm text-muted">{copy.scope}</p>
      </section>
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-primary">{copy.faqHeading}</h2>
        <dl className="mt-6 space-y-6">
          {copy.faqs.map(([question, answer]) => (
            <div key={question}>
              <dt className="font-semibold text-primary">{question}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{answer}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section id="migration-quote" aria-labelledby="quote-heading" className="mt-12 scroll-mt-24 border-t border-border pt-10">
        <h2 id="quote-heading" className="text-2xl font-bold text-primary">{copy.request}</h2>
        <p className="mt-3 leading-relaxed text-muted">{copy.quoteIntro}</p>
        <ContactForm migration={{ siteLabel: copy.siteLabel, notesLabel: copy.notesLabel, notesPlaceholder: copy.notesPlaceholder, request: copy.request }} />
        <p className="mt-6 text-sm text-muted">{copy.emailFallback} <a href={`mailto:${siteConfig.email}`} className="text-accent underline">{siteConfig.email}</a>.</p>
      </section>
    </div>
  );
}
