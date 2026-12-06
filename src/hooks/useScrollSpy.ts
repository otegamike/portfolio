import { useEffect, useState } from 'react';

export const useScrollSpy = (sectionIds: string[], fallback: string) => {
  const [active, setActive] = useState(fallback);
  const sectionKey = sectionIds.join('|');

  useEffect(() => {
    const ids = sectionKey.split('|');
    let frame = 0;

    const updateActiveSection = () => {
      const activationLine = Math.min(window.innerHeight * 0.4, 280);
      let current = fallback;

      ids.forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= activationLine) current = id;
      });

      setActive(current);
    };

    const scheduleUpdate = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [fallback, sectionKey]);

  return active;
};
