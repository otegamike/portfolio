import { bloomeCaseStudy } from '../../../content/career';
import styles from './BloomeCaseStudy.module.css';

export const BloomeCaseStudy = () => (
  <section className={`section ${styles.section}`} aria-labelledby="bloome-heading">
    <div className="container">
      <div className={styles.layout}>
        <div className={styles.gallery} aria-label="Bloome product screenshots">
          <div className={`${styles.shotSlot} ${styles.primaryShot}`}>
            <figure className={styles.shot}>
              <img src="/images/bloome/home-calendar.png" alt="Bloome home view showing a cycle calendar, taken and missed day statuses, and medication pack progress" />
              <figcaption>Home · cycle calendar and pack progress</figcaption>
            </figure>
          </div>
          <div className={styles.shotSlot}>
            <figure className={styles.shot}>
              <img src="/images/bloome/packs-settings.png" alt="Bloome pack settings showing current and previous packs" />
              <figcaption>Packs · manage cycle history</figcaption>
            </figure>
          </div>
          <div className={styles.shotSlot}>
            <figure className={styles.shot}>
              <img src="/images/bloome/appearance-settings.png" alt="Bloome appearance settings with Blush, Rose, and Peach themes" />
              <figcaption>Appearance · switchable themes</figcaption>
            </figure>
          </div>
        </div>

        <div className={styles.copy}>
          <span className="eyebrow">Contract case study · 2026</span>
          <h2 id="bloome-heading" className="sectionTitle">A cycle tracker built around real-world timing</h2>
          <p className={styles.description}>{bloomeCaseStudy.description}</p>
          <ul className={styles.highlights}>
            {bloomeCaseStudy.highlights.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className={styles.tags} aria-label="Technologies">
            {bloomeCaseStudy.tech.map((item) => <span key={item}>{item}</span>)}
          </div>
        </div>
      </div>
    </div>
  </section>
);
