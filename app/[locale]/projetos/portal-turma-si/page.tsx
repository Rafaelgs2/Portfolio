import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import { CASE_PATH, CASE_STACK, casePortal } from "@/content/case-portal";
import { projects } from "@/content/projects";
import { Link } from "@/i18n/navigation";
import styles from "./page.module.css";

type Props = { params: Promise<{ locale: string }> };

const asLocale = (locale: string) => (locale === "en" ? "en" : "pt");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const c = casePortal[locale];
  const url = locale === "pt" ? CASE_PATH : `/en${CASE_PATH}`;
  const images = [{ url: `/og-${locale}.png`, width: 1200, height: 630, alt: c.metaTitle }];

  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: {
      canonical: url,
      languages: { "pt-BR": CASE_PATH, en: `/en${CASE_PATH}`, "x-default": CASE_PATH },
    },
    openGraph: { type: "article", title: c.metaTitle, description: c.metaDescription, url, images },
    twitter: {
      card: "summary_large_image",
      title: c.metaTitle,
      description: c.metaDescription,
      images,
    },
  };
}

export default async function PortalCaseStudy({ params }: Props) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations("a11y");
  const c = casePortal[locale];
  const project = projects.find((p) => p.id === "portal-turma-si")!;
  const { problem, solution, role } = c.summary;
  const newTab = <span className="sr-only"> ({t("newTab")})</span>;

  return (
    <main id="main" tabIndex={-1} className={`wrap wrap--narrow ${styles.page}`}>
      <header className={styles.head}>
        <Link href="/#projects" className={styles.back}>
          {c.back}
        </Link>
        <p className={styles.label}>{c.type}</p>
        <h1 className={styles.title}>{project.title}</h1>
        <p className={styles.lead}>{c.lead}</p>
      </header>

      <figure className={styles.figure}>
        <div className={styles.mat}>
          <Image
            src={project.image!}
            alt={c.mainAlt}
            width={1920}
            height={1200}
            sizes="(min-width: 920px) 840px, (min-width: 640px) 92vw, 200vw"
            className={`${styles.shot} ${styles.main}`}
            priority
          />
        </div>
        <figcaption className={styles.caption}>{c.mainCaption}</figcaption>
      </figure>

      {/* Os botões só existem quando a carta do projeto tem o link. */}
      {(project.live || project.github) && (
        <div className={styles.actions}>
          {project.live && (
            <a href={project.live} className="btn btn--primary" target="_blank" rel="noopener noreferrer">
              {project.liveLabel?.[locale]}
              {newTab}
            </a>
          )}
          {project.github && (
            <a href={project.github} className="btn btn--secondary" target="_blank" rel="noopener noreferrer">
              {c.code}
              {newTab}
            </a>
          )}
          {project.live && <p className={styles.hint}>{c.demoHint}</p>}
        </div>
      )}

      <section className={styles.section}>
        <dl className={styles.summary}>
          {[problem, solution, role].map((item) => (
            <div key={item.title} className={styles.row}>
              <dt className={styles.label}>{item.title}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.note}>{c.disclaimer}</p>
      </section>

      <section className={styles.section} aria-labelledby="features-title">
        <h2 id="features-title" className={styles.h2}>
          {c.featuresTitle}
        </h2>
        <ul className={styles.features}>
          {c.features.map((f) => (
            <li key={f.title}>
              <strong>{f.title}</strong>
              <span>{f.text}</span>
            </li>
          ))}
        </ul>

        <div className={styles.shots}>
          {c.shots.map((s) => (
            <figure key={s.src} className={s.phone ? styles.phone : styles.wide}>
              <div className={styles.mat}>
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={s.phone ? 780 : 1920}
                  height={s.phone ? 1688 : 1200}
                  sizes={s.phone ? "(min-width: 640px) 280px, 46vw" : "(min-width: 920px) 840px, 92vw"}
                  className={styles.shot}
                />
              </div>
              <figcaption className={styles.caption}>{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="under-title">
        <h2 id="under-title" className={styles.h2}>
          {c.underTitle}
        </h2>
        <ArchitectureDiagram {...c.diagram} />

        <div className={styles.decisions}>
          {c.decisions.map((d) => (
            <article key={d.title} className={styles.card}>
              <h3>{d.title}</h3>
              <dl>
                <dt className={styles.label}>{c.problemLabel}</dt>
                <dd>{d.problem}</dd>
                <dt className={styles.label}>{c.decisionLabel}</dt>
                <dd>{d.decision}</dd>
                <dt className={styles.label}>{c.whyLabel}</dt>
                <dd>{d.why}</dd>
              </dl>
            </article>
          ))}
        </div>

        <h3 className={`${styles.label} ${styles.stackLabel}`}>{c.stackTitle}</h3>
        <ul className={styles.stack}>
          {CASE_STACK.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </section>

      {[
        { id: "quality", title: c.qualityTitle, items: c.quality },
        { id: "learned", title: c.learnedTitle, items: c.learned },
        { id: "next", title: c.nextTitle, items: c.next },
      ].map((block) => (
        <section key={block.id} className={styles.section} aria-labelledby={`${block.id}-title`}>
          <h2 id={`${block.id}-title`} className={styles.h2}>
            {block.title}
          </h2>
          <ul className={styles.list}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}

      <Link href="/#projects" className={`${styles.back} ${styles.backEnd}`}>
        {c.back}
      </Link>
    </main>
  );
}
