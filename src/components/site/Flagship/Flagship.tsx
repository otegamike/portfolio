import { useState } from 'react';
import type { IProject } from '../../../types/projectInterface';
import { ProjectLinks } from '../ProjectLinks/ProjectLinks';
import styles from './Flagship.module.css';

interface FlagshipProps {
  project?: IProject;
}

export const Flagship = ({ project }: FlagshipProps) => {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!project) return null;

  const previews = project.previews;
  const activePreview = previews[activeIndex] ?? previews[0];

  return (
    <section id="work" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">Flagship product</span>
          <h2 className={styles.title}>{project.title}</h2>
          <p className={styles.lede}>{project.description}</p>
        </div>

        <div className={styles.grid}>
          <div className={styles.details}>
            {project.features.length > 0 && (
              <>
                <h3 className={styles.subhead}>What I built</h3>
                <ul className={styles.features}>
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </>
            )}

            <h3 className={styles.subhead}>Stack</h3>
            <ul className={styles.stack}>
              {project.techStack.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>

            <ProjectLinks project={project} />
          </div>

          <div className={styles.mediaColumn}>
            <div className={styles.frame}>
              <span
                className={styles.accent}
                style={{ background: project.color }}
                aria-hidden="true"
              />
              {activePreview && (
                <img
                  className={styles.mainImage}
                  src={activePreview}
                  alt={`${project.title} screen ${activeIndex + 1}`}
                  loading="lazy"
                  decoding="async"
                />
              )}
            </div>

            {previews.length > 1 && (
              <div className={styles.thumbs} aria-label={`${project.title} screens`}>
                {previews.map((preview, index) => (
                  <button
                    type="button"
                    key={preview}
                    className={`${styles.thumb} ${
                      activeIndex === index ? styles.thumbActive : ''
                    }`}
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show ${project.title} screen ${index + 1}`}
                    aria-pressed={activeIndex === index}
                  >
                    <img
                      src={preview}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
