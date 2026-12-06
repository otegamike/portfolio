import { stackMap } from '../../../content/portfolio';
import styles from './StackMap.module.css';

export const StackMap = () => (
  <section id="stack" className={`section ${styles.section}`}>
    <div className="container">
      <div className={styles.header}>
        <span className="eyebrow">Stack</span>
        <h2 className="sectionTitle">What I build with</h2>
        <p className={styles.intro}>
          Technologies I can go deep on, and the project that proves each one.
        </p>
      </div>

      <ul className={styles.grid}>
        {stackMap.map((item) => (
          <li key={item.name}>
            <a className={styles.item} href={item.href}>
              <span className={styles.name}>{item.name}</span>
              <span className={styles.project}>{item.project}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
