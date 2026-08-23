import { useEffect, useState } from 'react';

const SECTIONS = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'];

/**
 * Tracks which section the user is currently reading using IntersectionObserver.
 * Returns the id of the active section.
 */
export function useActiveSection(): string {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      rootMargin: '-40% 0px -40% 0px',
      threshold: 0,
    });

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
        observers.push(observer);
      }
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return activeSection;
}
