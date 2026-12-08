import { about, site } from '../../../content/portfolio';
import { education, experience } from '../../../content/career';
import styles from './About.module.css';

export const About = () => (
  <section id="about" className={`section ${styles.section}`}>
    <div className="container">
      <div className={styles.header}>
        <span className="eyebrow">About</span>
        <h2 className="sectionTitle">I build and run the whole thing</h2>
      </div>

      <div className={styles.layout}>
        <div className={styles.body}>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <div className={styles.links}>
            <a
              href={site.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Mike Imi's resume in a new tab"
            >
              Resume (PDF)
            </a>
          </div>

          <div className={styles.education}>
            <span className="eyebrow">Education</span>
            <strong>{education.degree}</strong>
            <span>{education.school} · {education.dates}</span>
          </div>
        </div>

        <div className={styles.experience} id="experience">
          <div className={styles.experienceHeader}>
            <span className="eyebrow">Experience</span>
            <p>Product ownership, engineering work and delivery across independent products and teams.</p>
          </div>
          <ol className={styles.timeline}>
            {experience.map((item) => (
              <li className={styles.role} key={item.organization}>
                <div className={styles.roleHeading}>
                  <div>
                    <h3>{item.organization}</h3>
                    <span>{item.role}</span>
                  </div>
                  <time>{item.dates}</time>
                </div>
                <p>{item.summary}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  </section>
);
