import { skillGroups } from '../../../content/career';
import styles from './StackMap.module.css';

export const StackMap = () => (
  <section id="stack" className={`section ${styles.section}`}>
    <div className="container">
      <div className={styles.header}>
        <span className="eyebrow">Stack</span>
        <h2 className="sectionTitle">What I build with</h2>
        <p className={styles.intro}>
          The tools behind my product work, organized by the problems they help me solve.
        </p>
      </div>

      <ul className={styles.grid}>
        {skillGroups.map((group) => (
          <li className={styles.group} key={group.title}>
            <h3>{group.title}</h3>
            <div className={styles.skills}>
              {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
            </div>
            <p className={styles.proof}>Related work: {group.relatedWork}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
