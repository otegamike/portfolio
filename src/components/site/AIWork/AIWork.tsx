import { aiProjects } from '../../../content/career';
import styles from './AIWork.module.css';

export const AIWork = () => (
  <section className={`section ${styles.section}`} aria-labelledby="ai-work-heading">
    <div className="container">
      <div className={styles.header}>
        <span className="eyebrow">AI systems</span>
        <h2 id="ai-work-heading" className="sectionTitle">Useful AI, built around real workflows</h2>
        <p className={styles.intro}>Two projects that show different parts of my AI work: shaping long-form output and building a personal, review-first reply workflow.</p>
      </div>
      <div className={styles.grid}>
        {aiProjects.map((project, index) => (
          <article className={styles.card} key={project.title}>
            <div className={styles.cardHeader}>
              <span className={styles.index}>0{index + 1}</span>
              <span className={styles.kind}>{project.kind}</span>
            </div>
            <h3>{project.title}</h3>
            <p className={styles.description}>{project.description}</p>
            <div className={styles.flow} aria-label={`${project.title} workflow`}>
              {project.flow.map((step, stepIndex) => (
                <div className={styles.flowStep} key={step}>
                  <span>{stepIndex + 1}</span>
                  <strong>{step}</strong>
                  {stepIndex < project.flow.length - 1 && <i aria-hidden="true">→</i>}
                </div>
              ))}
            </div>
            <div className={styles.tags}>
              {project.stack.map((item) => <span key={item}>{item}</span>)}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
