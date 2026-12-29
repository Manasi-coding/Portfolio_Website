import { useEffect, useRef, useState } from 'react';

export default function ModuleStatusOverlay() {
  const [active, setActive] = useState(false);
  const [moduleName, setModuleName] = useState('init');
  const timeoutRef = useRef(null);

  useEffect(() => {
    const sections = document.querySelectorAll('section');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (!id || id === 'home') return;

            const name = entry.target.dataset.moduleName || (id.charAt(0).toUpperCase() + id.slice(1));
            setModuleName(name);

            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            setActive(true);

            timeoutRef.current = setTimeout(() => setActive(false), 1000);
          }
        });
      },
      { root: null, rootMargin: '-30% 0px -30% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div className={`module-status${active ? ' active' : ''}`} id="module-status-overlay">
      Module Loaded: <span id="module-name">{moduleName}</span>
    </div>
  );
}
