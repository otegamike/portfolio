import { useState } from 'react';
import { contact, mailtoHref, site } from '../../../content/portfolio';
import styles from './Contact.module.css';

export const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">Contact</span>
          <h2 className="sectionTitle">Tell me what you&rsquo;re building</h2>
          <p className={styles.intro}>{contact.intro}</p>
        </div>

        <div className={styles.actions}>
          <a className={styles.primary} href={mailtoHref}>Email me <span aria-hidden="true">↗</span></a>
          <button type="button" className={styles.copy} onClick={copyEmail}>
            Copy email
          </button>
          <span className={styles.status} role="status" aria-live="polite">
            {copied ? 'Email copied' : ''}
          </span>
        </div>

        <a className={styles.email} href={mailtoHref}>
          {site.email}
        </a>
      </div>
    </section>
  );
};
