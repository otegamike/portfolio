import type { IProject } from '../../../types/projectInterface';
import { slugify } from '../../../utils/slugify';
import styles from './AlsoBuilt.module.css';

interface AlsoBuiltProps {
  projects: IProject[];
}

const firstSentence = (text: string) =>
  text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text;

export const AlsoBuilt = ({ projects }: AlsoBuiltProps) => {
  if (projects.length === 0) return null;

  return (
    <section id="also-built" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">Other work</span>
          <h2 className="sectionTitle">Also built</h2>
          <p className={styles.intro}>
            Smaller tools, prototypes and client work. Open a row for the
            details.
          </p>
        </div>

        <div className={styles.list}>
          {projects.map((project) => (
            <details
              key={project.title}
              id={`project-${slugify(project.title)}`}
              className={styles.details}
            >
              <summary className={styles.summary}>
                <span className={styles.summaryTitle}>{project.title}</span>
                <span className={styles.sentence}>
                  {firstSentence(project.description)}
                </span>
              </summary>

              <div className={styles.content}>
                <p className={styles.desc}>{project.description}</p>
                <p className={styles.meta}>{project.techStack.join(' · ')}</p>
                <div className={styles.links}>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} live site in a new tab`}
                  >
                    Live site
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} source on GitHub in a new tab`}
                  >
                    Source
                  </a>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
