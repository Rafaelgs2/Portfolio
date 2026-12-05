import { useLocale, useTranslations } from "next-intl";
import { projects } from "@/content/projects";
import ProjectCard from "./ProjectCard";
import styles from "./Projects.module.css";

export default function Projects() {
  const t = useTranslations();
  const locale = useLocale() as "pt" | "en";

  return (
    <section
      id="projects"
      className={`wrap screen ${styles.section}`}
      aria-labelledby="projects-title"
    >
      <h2 id="projects-title" className={styles.title} data-reveal="title">
        {t("projects.title")}
      </h2>

      <div className={styles.grid} data-count={projects.length}>
        {projects.map((p, i) => (
          <ProjectCard
            key={p.id}
            id={p.id}
            index={i}
            type={p.type[locale]}
            title={p.title}
            summary={p.summary[locale]}
            tech={p.tech}
            image={p.image}
            imageAlt={
              p.simulationNote
                ? p.details.gallery[0].caption[locale]
                : t("projects.screenshotAlt", { name: p.title })
            }
            simulationNote={p.simulationNote?.[locale]}
            status={p.status?.[locale]}
            related={
              p.related && { id: p.related.id, label: p.related.label[locale] }
            }
            extraLinks={p.extraLinks?.map((l) => ({
              label: l.label[locale],
              href: l.href,
            }))}
            live={p.live}
            github={p.github}
            viewLabel={p.liveLabel?.[locale] ?? t("projects.view")}
            caseStudy={
              p.caseStudy && {
                href: p.caseStudy.href,
                label: p.caseStudy.label[locale],
              }
            }
            githubLabel={t("projects.github")}
            newTabLabel={t("a11y.newTab")}
            details={{
              overview: p.details.overview[locale],
              features: p.details.features[locale],
              gallery: p.details.gallery.map((g) => ({
                src: g.src,
                caption: g.caption[locale],
              })),
            }}
            labels={{
              details: t("projects.details"),
              detailsOf: t("projects.detailsOf", { name: p.title }),
              close: t("projects.close"),
              about: t("projects.about"),
              features: t("projects.features"),
              techLabel: t("projects.techLabel"),
              gallery: t("projects.gallery"),
              prev: t("projects.prev"),
              next: t("projects.next"),
              pause: t("stack.pause"),
              play: t("stack.play"),
              // Modelos crus (com {n} e {total}) para o cliente preencher.
              pick: t.raw("projects.pick") as string,
              counter: t.raw("projects.counter") as string,
            }}
          />
        ))}
      </div>
    </section>
  );
}
