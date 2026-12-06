import { navItems, site } from '../../../content/portfolio';
import { useScrollSpy } from '../../../hooks/useScrollSpy';
import styles from './SiteNav.module.css';

const scrollToSection = (value: string) => {
  document.getElementById(value)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export const SiteNav = () => {
  const active = useScrollSpy(navItems.map(({ value }) => value), 'work');

  return (
    <>
      <header className={styles.desktopWrap}>
        <nav className={styles.desktopNav} aria-label="Main navigation">
          <a className={styles.brand} href="#main" aria-label={`${site.name}, home`}>
            <span className={styles.brandMark}>mi</span>
            <span>{site.name}</span>
          </a>
          <div className={styles.links}>
            {navItems.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                className={styles.link}
                aria-current={active === value ? 'location' : undefined}
                onClick={() => scrollToSection(value)}
              >
                {label}
              </button>
            ))}
          </div>
          <a className={styles.contact} href={`mailto:${site.email}`}>
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <nav className={styles.mobileNav} aria-label="Main navigation">
        {navItems.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={styles.mobileLink}
            aria-current={active === value ? 'location' : undefined}
            onClick={() => scrollToSection(value)}
          >
            {label}
          </button>
        ))}
      </nav>
    </>
  );
};
