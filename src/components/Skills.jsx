import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import useScrollReveal from '../hooks/useScrollReveal';
import { Carousel, CarouselContent, CarouselItem, useCarousel } from './ui/carousel';

const wheelGestures = [WheelGesturesPlugin({ forceWheelAxis: 'x' })];

const MODULES = [
  {
    title: 'Programming',
    skills: ['Python', 'Java', 'C', 'SQL'],
    icon: (
      <>
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </>
    ),
  },
  {
    title: 'Machine Learning',
    skills: ['Scikit-learn', 'PyTorch', 'Feature Engineering', 'Federated Learning'],
    icon: (
      <path d="M12 2v20 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    ),
  },
  {
    title: 'Backend & Databases',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'Socket.IO'],
    icon: (
      <>
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </>
    ),
  },
  {
    title: 'Computer Vision & Robotics',
    skills: ['OpenCV', 'MediaPipe', 'YOLO', 'ROS 2', 'Gazebo', 'Pose Estimation'],
    icon: (
      <>
        <path d="M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
  {
    title: 'AI Tools',
    skills: ['Claude', 'Gemini', 'ChatGPT', 'GitHub Copilot'],
    icon: (
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    ),
  },
];

function ModuleIcon({ path }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {path}
    </svg>
  );
}

function SkillsCarouselArrows() {
  const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } = useCarousel();

  return (
    <div className="skills-carousel-arrows">
      <button
        type="button"
        className="skills-carousel-arrow"
        onClick={scrollPrev}
        disabled={!canScrollPrev}
        aria-label="Previous category"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        className="skills-carousel-arrow"
        onClick={scrollNext}
        disabled={!canScrollNext}
        aria-label="Next category"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
    </div>
  );
}

export default function Skills() {
  const revealRef = useScrollReveal();

  return (
    <section id="skills" className="skills section bg-alt" data-module-name="Technical Core">
      <div className="container fade-up-scroll" ref={revealRef}>
        <h2 className="section-title">Technical Proficiency</h2>
        <Carousel
          opts={{ loop: false, align: 'start', containScroll: 'trimSnaps' }}
          plugins={wheelGestures}
          className="skills-carousel"
        >
          <CarouselContent className="skills-carousel-track">
            {MODULES.map((mod) => (
              <CarouselItem key={mod.title} className="skills-carousel-item">
                <div className="technical-module">
                  <div className="module-header">
                    <div className="module-icon">
                      <ModuleIcon path={mod.icon} />
                    </div>
                    <h3 className="module-title">{mod.title}</h3>
                  </div>
                  <div className="module-skills">
                    {mod.skills.map((skill) => (
                      <span key={skill} className="module-skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="skills-carousel-controls">
            <SkillsCarouselArrows />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
