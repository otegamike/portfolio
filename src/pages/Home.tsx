import '@fontsource-variable/bricolage-grotesque/opsz.css';
import '@fontsource-variable/instrument-sans';
import '../styles/portfolio.css';
import { useMemo } from 'react';
import { featuredTitles, flagshipTitle } from '../content/portfolio';
import { useProjects } from '../hooks/useProjects';
import { useTheme } from '../hooks/useTheme';
import type { IProject } from '../types/projectInterface';
import { SiteNav } from '../components/site/SiteNav/SiteNav';
import { Hero } from '../components/site/Hero/Hero';
import { Flagship } from '../components/site/Flagship/Flagship';
import { FeaturedProjects } from '../components/site/FeaturedProjects/FeaturedProjects';
import { AlsoBuilt } from '../components/site/AlsoBuilt/AlsoBuilt';
import { StackMap } from '../components/site/StackMap/StackMap';
import { About } from '../components/site/About/About';
import { Contact } from '../components/site/Contact/Contact';
import { SiteFooter } from '../components/site/SiteFooter/SiteFooter';
import { BloomeCaseStudy } from '../components/site/BloomeCaseStudy/BloomeCaseStudy';
import { AIWork } from '../components/site/AIWork/AIWork';

const Home = () => {
  const projects = useProjects();
  const { theme, setTheme } = useTheme();

  const { flagship, featured, alsoBuilt } = useMemo(() => {
    const findProject = (title: string) =>
      projects.find(
        (project) => project.title.toLowerCase() === title.toLowerCase(),
      );

    const flagship = findProject(flagshipTitle) ?? projects[0];
    const featured = featuredTitles
      .map((title) => findProject(title))
      .filter((project): project is IProject => Boolean(project));
    const alsoBuilt = projects.filter(
      (project) =>
        project !== flagship &&
        !featured.some((item) => item.title === project.title),
    );

    return { flagship, featured, alsoBuilt };
  }, [projects]);

  return (
    <div className="site" data-theme={theme}>
      <a className="skipLink" href="#main">
        Skip to content
      </a>
      <SiteNav />
      <main id="main">
        <Hero projects={projects} />
        <Flagship project={flagship} />
        <BloomeCaseStudy />
        <FeaturedProjects projects={featured} />
        <AIWork />
        <AlsoBuilt projects={alsoBuilt} />
        <StackMap />
        <About />
        <Contact />
      </main>
      <SiteFooter theme={theme} onThemeChange={setTheme} />
    </div>
  );
};

export default Home;
