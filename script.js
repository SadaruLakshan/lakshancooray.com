document.addEventListener('DOMContentLoaded', () => {

    // ============================================
    // PAGE LOADER
    // ============================================
    const loader = document.getElementById('page-loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 800);
    });
    // Fallback: hide loader after 3s max
    setTimeout(() => loader.classList.add('hidden'), 3000);

    // ============================================
    // CUSTOM CURSOR
    // ============================================
    const cursor = document.getElementById('custom-cursor');
    const follower = document.getElementById('custom-cursor-follower');

    if (window.matchMedia("(pointer: fine)").matches && cursor && follower) {
        let mouseX = 0, mouseY = 0;
        let followerX = 0, followerY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
        });

        const updateFollower = () => {
            followerX += (mouseX - followerX) * 0.12;
            followerY += (mouseY - followerY) * 0.12;
            follower.style.left = followerX + 'px';
            follower.style.top = followerY + 'px';
            requestAnimationFrame(updateFollower);
        };
        updateFollower();

        // Hover effects on interactive elements
        const interactables = document.querySelectorAll('a, button, .portfolio-item, input, textarea, select');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
        });
    }

    // ============================================
    // NAVBAR
    // ============================================
    const navbar = document.getElementById('main-nav');
    const navToggle = document.getElementById('nav-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    // Show navbar after a short delay
    setTimeout(() => navbar.classList.add('visible'), 600);

    // Scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        if (currentScroll > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    });

    // Active nav link tracking
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-link');

    const observerNavOptions = {
        threshold: 0.3,
        rootMargin: '-80px 0px 0px 0px'
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerNavOptions);

    sections.forEach(section => {
        if (section.id) navObserver.observe(section);
    });

    // Mobile toggle
    if (navToggle && mobileMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close mobile menu on link click
        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ============================================
    // HERO PARTICLES
    // ============================================
    const particlesContainer = document.getElementById('hero-particles');
    if (particlesContainer) {
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 6 + 's';
            particle.style.animationDuration = (4 + Math.random() * 4) + 's';
            particle.style.width = (2 + Math.random() * 3) + 'px';
            particle.style.height = particle.style.width;
            particlesContainer.appendChild(particle);
        }
    }

    // ============================================
    // INTERSECTION OBSERVER — FADE-IN ANIMATIONS
    // ============================================
    const fadeElements = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px'
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add('appear');

            // Trigger stat counters
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(num => {
                if (!num.classList.contains('counted')) {
                    num.classList.add('counted');
                    const target = parseInt(num.getAttribute('data-target'));
                    animateCounter(num, 0, target, 2000);
                }
            });

            // Trigger experience badge counter
            const expNum = entry.target.querySelector('.exp-num');
            if (expNum && !expNum.classList.contains('counted')) {
                expNum.classList.add('counted');
                const target = parseInt(expNum.getAttribute('data-target'));
                animateCounter(expNum, 0, target, 1500);
            }

            observer.unobserve(entry.target);
        });
    }, appearOptions);

    fadeElements.forEach(el => appearOnScroll.observe(el));

    // ============================================
    // COUNTER ANIMATION
    // ============================================
    function animateCounter(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // Ease-out curve
            const eased = 1 - Math.pow(1 - progress, 3);
            element.textContent = Math.floor(eased * (end - start) + start);
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                element.textContent = end;
            }
        };
        requestAnimationFrame(step);
    }

    // ============================================
    // PORTFOLIO FILTER
    // ============================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            portfolioItems.forEach((item, index) => {
                const category = item.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    item.classList.remove('hidden');
                    item.style.animationDelay = (index * 0.08) + 's';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // ============================================
    // ORBIT INFOGRAPHIC
    // ============================================
    const orbitInfographic = document.getElementById('orbit-infographic');
    const orbitNodes = document.querySelectorAll('.orbit-node');

    function positionOrbitNodes() {
        const orbitSystem = document.getElementById('orbit-system');
        if (!orbitSystem) return;
        
        const systemSize = orbitSystem.offsetWidth;
        const center = systemSize / 2;
        // Radii proportional to system size (base: 280px)
        const scale = systemSize / 280;
        const ringRadii = { 1: 70 * scale, 2: 100 * scale, 3: 130 * scale };
        const nodeSize = Math.max(26, 36 * scale); // Responsive node size

        orbitNodes.forEach(node => {
            const angle = parseFloat(node.style.getPropertyValue('--angle')) || 0;
            const ring = parseInt(node.style.getPropertyValue('--ring')) || 1;
            const radius = ringRadii[ring];
            const halfNode = nodeSize / 2;

            const rad = (angle * Math.PI) / 180;
            const x = center + radius * Math.cos(rad) - halfNode;
            const y = center + radius * Math.sin(rad) - halfNode;

            node.style.left = x + 'px';
            node.style.top = y + 'px';
        });
    }

    positionOrbitNodes();
    window.addEventListener('resize', positionOrbitNodes);

    // Animate orbit nodes on scroll
    if (orbitInfographic) {
        const orbitObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    orbitNodes.forEach((node, index) => {
                        setTimeout(() => {
                            node.classList.add('visible');
                        }, index * 120);
                    });
                    orbitObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        orbitObserver.observe(orbitInfographic);
    }

    // ============================================
    // TIMELINE INFOGRAPHIC
    // ============================================
    const timeline = document.getElementById('timeline');
    const timelineNodes = document.querySelectorAll('.timeline-node');

    if (timeline) {
        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    timeline.classList.add('animated');
                    timelineNodes.forEach((node, index) => {
                        setTimeout(() => {
                            node.classList.add('visible');
                        }, 200 + index * 200);
                    });
                    timelineObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        timelineObserver.observe(timeline);
    }

    // ============================================
    // DISCIPLINE RINGS INFOGRAPHIC
    // ============================================
    const disciplineInfographic = document.getElementById('discipline-infographic');

    if (disciplineInfographic) {
        const ringObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const rings = entry.target.querySelectorAll('.ring-progress');
                    rings.forEach(ring => {
                        const percent = parseInt(ring.getAttribute('data-percent'));
                        const circumference = 2 * Math.PI * 52; // r=52
                        const offset = circumference - (circumference * percent / 100);
                        ring.style.strokeDashoffset = offset;
                    });
                    ringObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        ringObserver.observe(disciplineInfographic);
    }

    // ============================================
    // CONTACT FORM
    // ============================================
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple visual feedback
            const btnSpan = submitBtn.querySelector('span');
            const originalText = btnSpan.textContent;
            btnSpan.textContent = 'Message Sent!';
            submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';

            setTimeout(() => {
                btnSpan.textContent = originalText;
                submitBtn.style.background = '';
                contactForm.reset();
            }, 3000);
        });
    }

    // ============================================
    // SMOOTH SCROLL FOR ALL ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const pos = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: pos, behavior: 'smooth' });
            }
        });
    });

    // ============================================
    // PARALLAX EFFECT ON HERO
    // ============================================
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');

    if (hero && heroContent) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
                heroContent.style.opacity = 1 - (scrolled / (window.innerHeight * 0.8));
            }
        });
    }

    // ============================================
    // TEXT SCRAMBLE ON SECTION TAGS (MICRO-EFFECT)
    // ============================================
    const sectionTags = document.querySelectorAll('.section-tag');
    const chars = '!@#$%^&*()_+-={}[]|:;<>?,./~`';

    sectionTags.forEach(tag => {
        const originalText = tag.textContent;
        let isAnimating = false;

        const tagObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !isAnimating) {
                    isAnimating = true;
                    scrambleText(tag, originalText);
                    tagObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        tagObserver.observe(tag);
    });

    function scrambleText(element, finalText) {
        let iteration = 0;
        const interval = setInterval(() => {
            element.textContent = finalText
                .split('')
                .map((char, index) => {
                    if (index < iteration) return finalText[index];
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join('');

            if (iteration >= finalText.length) {
                clearInterval(interval);
            }
            iteration += 1 / 2;
        }, 40);
    }

    // ============================================
    // BACK TO TOP BUTTON
    // ============================================
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        backToTop.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

});
