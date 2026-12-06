import { about, site } from '../../../content/portfolio';
import styles from './About.module.css';

export const About = () => (
  <section id="about" className={`section ${styles.section}`}>
    <div className="container">
      <div className={styles.header}>
        <span className="eyebrow">About</span>
        <h2 className="sectionTitle">I build and run the whole thing</h2>
      </div>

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
          <span className={styles.separator} aria-hidden="true">
            /
          </span>
          <span className={styles.location}>{site.location}</span>
        </div>
      </div>
    </div>
  </section>
);
