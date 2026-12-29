import { useEffect, useRef, useState } from 'react';
import SplitText from './SplitText';
import { OriginButton } from './ui/origin-button';

const PARTICLE_COUNT = 15;

function createParticle() {
  return {
    left: Math.random() * 100,
    size: Math.random() * 4 + 2,
    opacity: Math.random() * 0.5 + 0.2,
    duration: Math.random() * 15 + 10,
    delay: Math.random() * -20,
  };
}

export default function Hero({ appLoaded }) {
  const heroRef = useRef(null);
  const heroGradientRef = useRef(null);
  const [nameDone, setNameDone] = useState(false);
  const [particles] = useState(() => Array.from({ length: PARTICLE_COUNT }, createParticle));

  useEffect(() => {
    const hero = heroRef.current;
    const heroBg = heroGradientRef.current;
    if (!hero || !heroBg) return;

    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      heroBg.style.setProperty('--mouse-x', `${x}%`);
      heroBg.style.setProperty('--mouse-y', `${y}%`);
    };

    hero.addEventListener('mousemove', handleMouseMove);
    return () => hero.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" ref={heroRef} className="hero section" data-module-name="Init">
      <div className="hero-bg">
        <div className="hero-gradient" ref={heroGradientRef}></div>
        <div className="particles-container">
          {particles.map((p, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${p.left}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                '--particle-opacity': p.opacity,
                animationDuration: `${p.duration}s`,
                animationDelay: `${p.delay}s`,
              }}
            />
          ))}
        </div>
      </div>
      <div className="container hero-content">
        <div className="hero-text-wrapper">
          {/* A same-text, same-class placeholder reserves the real (possibly wrapped) line-box
              height from the first frame, so the browser computes it exactly rather than us
              guessing an em value — swapping to SplitText once appLoaded never reflows. */}
          {appLoaded ? (
            <SplitText
              tag="h1"
              text="Manasi Sawant"
              className="hero-title"
              splitType="chars"
              delay={40}
              duration={1}
              ease="power3.out"
              threshold={0.1}
              textAlign="center"
              onLetterAnimationComplete={() => setNameDone(true)}
            />
          ) : (
            <h1
              className="split-parent hero-title"
              aria-hidden="true"
              style={{
                textAlign: 'center',
                overflow: 'hidden',
                display: 'inline-block',
                whiteSpace: 'normal',
                wordWrap: 'break-word',
                visibility: 'hidden',
              }}
            >
              Manasi Sawant
            </h1>
          )}

          {/* Always mounted (reserves its layout space from t=0); only opacity changes
              once the name finishes, via a plain CSS transition. FadeContent can't do this
              — its reveal fires once at mount via ScrollTrigger, with no prop to defer it
              to an external flag, so mounting it late (like here) is the only way it was
              ever starting on cue, which is exactly what caused the layout shift. */}
          <div className={`hero-rest${nameDone ? ' is-visible' : ''}`}>
            <span className="hero-label">AI • Systems • Engineering</span>
            <p className="hero-tagline">Engineering what lasts.</p>
            <div className="hero-actions">
              <OriginButton href="#projects">View My Work</OriginButton>
            </div>
          </div>
        </div>

        <div className={`diagnostic-strip${nameDone ? ' is-visible' : ''}`}>
          ML Focus: Active | Backend Systems: Scaling | Current Mode: Building | Next Objective: Optimization
        </div>
      </div>
    </section>
  );
}
