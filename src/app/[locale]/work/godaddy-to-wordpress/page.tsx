import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { CTA } from "@/components/CTA";
import { buildAlternates } from "@/lib/metadata";
import { getMigrationCopy, migrationCasePath, migrationPath } from "@/lib/migration";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { caseTitle, caseDescription } = getMigrationCopy(locale);
  return { title: caseTitle, description: caseDescription, ...buildAlternates(migrationCasePath, locale) };
}

export default async function WordPressMigrationCaseStudy({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getMigrationCopy(locale);

  return (
    <article className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl">{copy.caseTitle}</h1>
      <p className="mt-6 text-lg leading-relaxed text-muted">{copy.caseDescription}</p>
      {copy.caseSections.map(([title, text]) => (
        <section key={title} className="mt-10">
          <h2 className="text-2xl font-bold text-primary">{title}</h2>
          <p className="mt-3 leading-relaxed text-muted">{text}</p>
        </section>
      ))}
      <div className="mt-10"><CTA href={migrationPath}>{copy.seeService}</CTA></div>
    </article>
  );
}
