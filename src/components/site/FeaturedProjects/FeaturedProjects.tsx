import type { CSSProperties } from 'react';
import type { IProject } from '../../../types/projectInterface';
import { slugify } from '../../../utils/slugify';
import { ProjectLinks } from '../ProjectLinks/ProjectLinks';
import styles from './FeaturedProjects.module.css';

interface FeaturedProjectsProps {
  projects: IProject[];
}

export const FeaturedProjects = ({ projects }: FeaturedProjectsProps) => {
  if (projects.length === 0) return null;

  return (
    <section className={`section ${styles.section}`} aria-labelledby="featured-heading">
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">Featured products</span>
          <h2 id="featured-heading" className="sectionTitle">
            More products
          </h2>
          <p className={styles.intro}>
            Noterrific captures a thought from a phone. FarmCast turns weather
            into a farm decision. Different constraints, same end-to-end
            ownership.
          </p>
        </div>

        <div className={styles.grid}>
          {projects.map((project) => (
            <article
              key={project.title}
              id={`project-${slugify(project.title)}`}
              className={styles.card}
              style={{ '--project-accent': project.color } as CSSProperties}
            >
              <div className={styles.media}>
                <img
                  src={project.previews[0]}
                  alt={`${project.title} screen`}
                  loading="lazy"
                  decoding="async"
                />
                <span className={styles.accent} aria-hidden="true" />
              </div>

              <div className={styles.body}>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.desc}>{project.description}</p>
                {project.features.length > 0 && (
                  <p className={styles.featureLine}>
                    {project.features.slice(0, 4).join(' · ')}
                  </p>
                )}
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
