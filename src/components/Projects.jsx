import { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import useScrollReveal from '../hooks/useScrollReveal';
import { OriginButton } from './ui/origin-button';

const AUTOPLAY_DELAY = 3500;

// Hoisted to stable module-level references — passing new array/object literals
// as Swiper props on every render makes its React wrapper treat params as
// "changed" and reinitialize, which was desyncing centeredSlides' active index.
const SWIPER_MODULES = [EffectCoverflow, Pagination, Navigation];
const COVERFLOW_EFFECT = {
  rotate: 35,
  stretch: 0,
  depth: 300,
  modifier: 1.2,
  slideShadows: false,
};
const PAGINATION_CONFIG = { clickable: true };

const PROJECTS = [
  {
    title: 'ASL Hand Sign Recognition System',
    dates: 'Jan 2026 – May 2026',
    tags: ['Python', 'OpenCV', 'MediaPipe'],
    bullets: [
      'Engineered a lightweight 10-dimensional geometric feature vector per hand (palm-normalized fingertip distances + joint angles) and trained a classifier achieving ~95% accuracy across a 60,000+ image dataset, using a hybrid pipeline: ML-based classification for 24 static letters with rolling-buffer temporal smoothing, plus a rule-based trajectory state machine for dynamic gestures (J, Z).',
      'Achieved real-time inference at ~30-45 FPS (<30ms latency) by keeping the feature vector lightweight, enabling smooth webcam-based interactive use.',
    ],
  },
  {
    title: 'SVKM EduConnect (Selective Cohort — Backend Developer)',
    dates: 'Feb 2026 – Present',
    tags: ['Node.js', 'Express', 'MongoDB', 'Socket.IO'],
    bullets: [
      'Architected a multitenant RBAC backend (Students, Parents, Teachers, Admins) with 20+ production API endpoints for messaging, logging, and administrative workflows.',
      'Migrated notification delivery from short-polling (5-10s delay) to Socket.IO, reducing update latency to ~10-50ms end-to-end, and decoupled notification dispatch from the request-response cycle using async offloading so the API returns instantly while push notifications fan out in the background.',
    ],
  },
  {
    title: 'Boundary Pose Sensitivity (BPS) Pipeline — AI Internship at COE-AI Lab, VJTI',
    dates: 'June 2026 – Present',
    tags: ['ROS 2', 'Gazebo Harmonic', 'Python', 'OpenCV', 'Depth Anything V2'],
    bullets: [
      'Engineering a Contact/Support/Separate relation classifier fusing boundary-preserving depth features with grasp-side perception, hardening a fixed 8-feature schema with a custom PRG edge-error metric.',
      'Validated the sim-side depth-to-pointcloud pipeline end-to-end across 6 Gazebo worlds, closing out feature-level verification against ground-truth and live camera frames, building toward a unified perception system for object-contact relations in cluttered scenes.',
    ],
  },
];

export default function Projects() {
  const revealRef = useScrollReveal();
  // swiper/react's onSwiper fires more than once during mount, and re-running the
  // interval-setup effect each time was creating multiple overlapping autoplay
  // timers — their combined, staggered ticks were what looked like a "random"
  // active-slide drift. Track the latest instance in a ref and set up exactly
  // one interval, triggered once via a boolean flip that React dedupes.
  const swiperRef = useRef(null);
  const [swiperReady, setSwiperReady] = useState(false);

  const handleSwiper = (instance) => {
    swiperRef.current = instance;
    setSwiperReady(true);
  };

  useEffect(() => {
    if (!swiperReady) return undefined;

    // Something in Swiper's own async init/layout settling for these
    // variable-width text slides intermittently leaves centeredSlides pointed
    // at the wrong slide for a few seconds after mount, independent of anything
    // in this component (confirmed across autoHeight on/off, stable vs. inline
    // prop references, and duplicate-interval elimination) — and the delay
    // varies enough under real-world timer scheduling that no fixed time/tick
    // budget reliably covers it. Poll-correct back to slide 0 until the first
    // *real* autoplay tick fires (whenever that actually happens), so this
    // can't give up too early or fight a legitimate advance.
    let resyncActive = true;
    const resyncFrame = () => {
      if (!resyncActive) return;
      const instance = swiperRef.current;
      if (instance && !instance.destroyed && instance.activeIndex !== 0) {
        instance.slideTo(0, 0);
      }
      requestAnimationFrame(resyncFrame);
    };
    requestAnimationFrame(resyncFrame);

    const autoplay = setInterval(() => {
      resyncActive = false;
      const instance = swiperRef.current;
      if (instance && !instance.destroyed) {
        instance.slideNext();
      }
    }, AUTOPLAY_DELAY);

    return () => {
      resyncActive = false;
      clearInterval(autoplay);
    };
  }, [swiperReady]);

  return (
    <section id="projects" className="projects section" data-module-name="Projects">
      <div className="container fade-up-scroll" ref={revealRef}>
        <h2 className="section-title">Projects</h2>
        <Swiper
          modules={SWIPER_MODULES}
          effect="coverflow"
          grabCursor
          centeredSlides
          rewind
          autoHeight
          initialSlide={0}
          onSwiper={handleSwiper}
          slidesPerView="auto"
          spaceBetween={48}
          coverflowEffect={COVERFLOW_EFFECT}
          pagination={PAGINATION_CONFIG}
          navigation
          className="projects-swiper"
        >
          {PROJECTS.map((project) => (
            <SwiperSlide key={project.title} className="projects-swiper-slide">
              <div className="project-card">
                <div className="project-info">
                  <h4 className="project-title">{project.title}</h4>
                  <p className="project-dates">{project.dates}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <ul className="project-bullets">
                    {project.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <OriginButton>View Project</OriginButton>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
