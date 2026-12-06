import { useEffect, useState } from 'react';
import { fallbackProjects } from '../content/fallbackProjects';
import { getPublicProjects } from '../services/projectServices';
import type { IProject } from '../types/projectInterface';

export const useProjects = () => {
  const [projects, setProjects] = useState<IProject[]>(fallbackProjects);

  useEffect(() => {
    let active = true;

    getPublicProjects()
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setProjects(data);
        }
      })
      .catch(() => {
        // Keep the local fallback if the API is unavailable.
      });

    return () => {
      active = false;
    };
  }, []);

  return projects;
};
