import type { IProject } from '../../../types/projectInterface';
import styles from './ProjectLinks.module.css';

interface ProjectLinksProps {
  project: IProject;
  className?: string;
}

export const ProjectLinks = ({ project, className }: ProjectLinksProps) => (
  <div className={[styles.wrap, className].filter(Boolean).join(' ')}>
    {project.liveUrl && (
      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live site in a new tab`}>
        Live site <span aria-hidden="true">↗</span>
      </a>
    )}
    {project.githubUrl && (
      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} source on GitHub in a new tab`}>
        Source <span aria-hidden="true">↗</span>
      </a>
    )}
  </div>
);
