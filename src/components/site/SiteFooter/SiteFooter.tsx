import { site } from '../../../content/portfolio';
import type { Theme } from '../../../hooks/useTheme';
import styles from './SiteFooter.module.css';

interface SiteFooterProps {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
}

const year = new Date().getFullYear();

export const SiteFooter = ({ theme, onThemeChange }: SiteFooterProps) => (
  <footer className={styles.footer}>
    <div className={`container ${styles.inner}`}>
      <div className={styles.identity}>
        <p className={styles.name}>{site.name}</p>
        <p className={styles.note}>{site.location} · Full-stack engineer</p>
      </div>

      <nav className={styles.links} aria-label="Elsewhere">
        <a href={site.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer">
          Resume
        </a>
        <a href={`mailto:${site.email}`}>Email</a>
      </nav>

      <div className={styles.theme}>
        <span id="theme-label">Dark mode</span>
        <button
          type="button"
          role="switch"
          aria-checked={theme === 'dark'}
          aria-labelledby="theme-label"
          className={styles.themeSwitch}
          onClick={() => onThemeChange(theme === 'dark' ? 'light' : 'dark')}
        >
          <span className={styles.switchThumb} aria-hidden="true" />
        </button>
      </div>
    </div>

    <div className={`container ${styles.legal}`}>
      <span>© {year} Mike Imi</span>
      <span>Designed around real work · Built with React and TypeScript</span>
    </div>
  </footer>
);
