document.addEventListener('DOMContentLoaded', () => {
    initScrollObserver();
    initNavbarState();
    initMobileMenu();
    initParticles();
    initModuleObserver();
    initInteractiveGlow();
});

/* ==========================================================================
   Preloader Sequence
   ========================================================================== */
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('loaded');
            setTimeout(() => {
                preloader.remove();
                initHeroAnimation();
            }, 500);
        }, 1500); // 1.5 seconds loading precisely
    } else {
        initHeroAnimation();
    }
});

/* ==========================================================================
   Particle Settings
   ========================================================================== */
function initParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;

    const particleCount = 15;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        // Randomize starting properties
        const leftPos = Math.random() * 100; // 0 to 100vw
        const size = Math.random() * 4 + 2; // 2px to 6px
        const opacity = Math.random() * 0.5 + 0.2; // 0.2 to 0.7
        const animDuration = Math.random() * 15 + 10; // 10s to 25s
        const animDelay = Math.random() * -20; // Start at random progress point

        particle.style.left = `${leftPos}%`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.setProperty('--particle-opacity', opacity);
        particle.style.animationDuration = `${animDuration}s`;
        particle.style.animationDelay = `${animDelay}s`;

        container.appendChild(particle);
    }
}

/* ==========================================================================
   Scroll Observer for Fade-Up Animations
   ========================================================================== */
function initScrollObserver() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');

                // If it's a grid containing staggered items, trigger them sequentially
                const staggerItems = entry.target.querySelectorAll('.stagger-item');
                if (staggerItems.length > 0) {
                    staggerItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add('is-visible');
                        }, index * 100); // 100ms stagger
                    });
                }

                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-up-scroll');
    fadeElements.forEach(el => {
        observer.observe(el);
    });
}

/* ==========================================================================
   Initial Hero Load Animation
   ========================================================================== */
function initHeroAnimation() {
    // Add page load class to body for global fade-in
    document.body.classList.add('page-loaded');

    const label = document.querySelector('.hero-label');
    const title = document.querySelector('.hero-title');
    const tagline = document.querySelector('.hero-tagline');
    const actions = document.querySelector('.hero-actions');
    const diagnostic = document.querySelector('.diagnostic-strip');

    // Sequence the entrance cleanly
    if (label) setTimeout(() => label.classList.add('is-visible'), 300);

    // Blur-focus starts 450ms and takes 1200ms
    if (title) setTimeout(() => title.classList.add('is-visible'), 450);

    // Tagline appears exactly 150ms after the name 1.2s blur focus completes
    if (tagline) setTimeout(() => tagline.classList.add('is-visible'), 1800);

    // Remaining system components follow immediately
    if (actions) setTimeout(() => actions.classList.add('is-visible'), 2000);
    if (diagnostic) setTimeout(() => diagnostic.classList.add('is-visible'), 2200);
}

/* ==========================================================================
   Interactive Hero Glow
   ========================================================================== */
function initInteractiveGlow() {
    const hero = document.querySelector('.hero');
    const heroBg = document.querySelector('.hero-gradient');
    if (!hero || !heroBg) return;

    hero.addEventListener('mousemove', (e) => {
        // Calculate percentages
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;

        // Update CSS variables for radial gradient offset
        heroBg.style.setProperty('--mouse-x', `${x}%`);
        heroBg.style.setProperty('--mouse-y', `${y}%`);
    });
}

/* ==========================================================================
   Navbar State & Scroll Smoothness
   ========================================================================== */
function initNavbarState() {
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Blur / dark background on scroll
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(li => {
            li.classList.remove('active');
            if (li.getAttribute('href').includes(current)) {
                li.classList.add('active');
            }
        });
    });
}

/* ==========================================================================
   Mobile Menu Toggle
   ========================================================================== */
function initMobileMenu() {
    const btn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-link');

    if (!btn || !navLinks) return;

    btn.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        btn.classList.toggle('active');
    });

    // Close menu when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            btn.classList.remove('active');
        });
    });
}

/* ==========================================================================
   Module System Status Observer
   ========================================================================== */
function initModuleObserver() {
    const overlay = document.getElementById('module-status-overlay');
    const moduleNameObj = document.getElementById('module-name');
    if (!overlay || !moduleNameObj) return;

    let timeoutId;

    const moduleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Get the section name from dataset, fallback to id
                const id = entry.target.id;
                if (!id || id === 'home') return; // Skip hero or missing IDs

                const moduleName = entry.target.dataset.moduleName;
                const formattedName = moduleName || (id.charAt(0).toUpperCase() + id.slice(1));
                moduleNameObj.textContent = formattedName;

                // Clear any existing timeout to prevent conflicts
                if (timeoutId) clearTimeout(timeoutId);

                // Activate overlay
                overlay.classList.add('active');

                // Persist for precisely 1.0 seconds, then fade out
                timeoutId = setTimeout(() => {
                    overlay.classList.remove('active');
                }, 1000);
            }
        });
    }, {
        root: null,
        rootMargin: '-30% 0px -30% 0px', // Trigger when section hits middle
        threshold: 0
    });

    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        moduleObserver.observe(section);
    });
}
