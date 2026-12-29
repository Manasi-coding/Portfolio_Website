import { useEffect, useState } from 'react';

export default function Preloader({ onFinish }) {
  const [loaded, setLoaded] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setLoaded(true), 1500);
    return () => clearTimeout(t1);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const t2 = setTimeout(() => {
      setRemoved(true);
      onFinish();
    }, 500);
    return () => clearTimeout(t2);
  }, [loaded, onFinish]);

  if (removed) return null;

  return (
    <div className={`preloader${loaded ? ' loaded' : ''}`}>
      <div className="preloader-content">
        <img src="/logo.png" alt="System Logo" className="preloader-logo" />
        <div className="preloader-progress">
          <div className="progress-bar"></div>
        </div>
        <div className="preloader-text">INITIALIZING SYSTEM...</div>
      </div>
    </div>
  );
}
