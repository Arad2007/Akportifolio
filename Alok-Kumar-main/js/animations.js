(function () {
    "use strict";

    // Wait for DOM to be fully loaded
    document.addEventListener('DOMContentLoaded', function() {
        // Initialize GSAP with ScrollTrigger
        gsap.registerPlugin(ScrollTrigger);

        // Set up smooth scrolling with GSAP
        function initSmoothScrolling() {
            // Smooth scroll for navigation links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        gsap.to(window, {
                            duration: 1.2,
                            scrollTo: {
                                y: target,
                                offsetY: 80
                            },
                            ease: "power2.inOut"
                        });
                    }
                });
            });
        }

        // Enhanced hero section animations
        function initHeroAnimations() {
            const heroTitle = document.querySelector('.hero-title');
            const heroSubtitle = document.querySelector('.hero-subtitle');
            const heroDescription = document.querySelector('.hero-description');
            const heroButtons = document.querySelector('.hero-buttons');
            const heroImage = document.querySelector('.hero-image');

            if (heroTitle && heroSubtitle && heroDescription && heroButtons && heroImage) {
                // Create master timeline for hero section
                const heroTimeline = gsap.timeline();

                heroTimeline
                    .fromTo(heroTitle, 
                        { opacity: 0, y: 50, scale: 0.9 },
                        { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "back.out(1.7)" }
                    )
                    .fromTo(heroSubtitle,
                        { opacity: 0, y: 30 },
                        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
                        "-=0.6"
                    )
                    .fromTo(heroDescription,
                        { opacity: 0, y: 30 },
                        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
                        "-=0.4"
                    )
                    .fromTo(heroButtons,
                        { opacity: 0, y: 30 },
                        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
                        "-=0.4"
                    )
                    .fromTo(heroImage,
                        { opacity: 0, x: 50, rotationY: 15 },
                        { opacity: 1, x: 0, rotationY: 0, duration: 1.2, ease: "power2.out" },
                        "-=0.6"
                    );

                // Add floating animation to hero image
                gsap.to(heroImage, {
                    y: -10,
                    duration: 3,
                    ease: "sine.inOut",
                    yoyo: true,
                    repeat: -1
                });
            }
        }

        // Enhanced skill bars animation with GSAP
        function initSkillAnimations() {
            const skillBars = document.querySelectorAll('.skill-progress');
            
            skillBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                
                ScrollTrigger.create({
                    trigger: bar,
                    start: "top 80%",
                    onEnter: () => {
                        gsap.to(bar, {
                            width: width,
                            duration: 1.5,
                            ease: "power2.out",
                            overwrite: true
                        });
                    }
                });
            });
        }

        // Enhanced project cards animation
        function initProjectAnimations() {
            const projectCards = document.querySelectorAll('.project-card');
            
            projectCards.forEach((card, index) => {
                gsap.fromTo(card,
                    {
                        opacity: 0,
                        y: 50,
                        rotationY: -5
                    },
                    {
                        opacity: 1,
                        y: 0,
                        rotationY: 0,
                        duration: 0.8,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: card,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        },
                        delay: index * 0.1
                    }
                );

                // Enhanced hover effects
                card.addEventListener('mouseenter', () => {
                    gsap.to(card, {
                        y: -15,
                        rotationY: 2,
                        rotationX: 2,
                        duration: 0.6,
                        ease: "power2.out"
                    });
                });

                card.addEventListener('mouseleave', () => {
                    gsap.to(card, {
                        y: 0,
                        rotationY: 0,
                        rotationX: 0,
                        duration: 0.6,
                        ease: "power2.out"
                    });
                });
            });
        }

        // Enhanced timeline animations
        function initTimelineAnimations() {
            const timelineItems = document.querySelectorAll('.timeline-item');
            
            timelineItems.forEach((item, index) => {
                gsap.fromTo(item,
                    {
                        opacity: 0,
                        x: index % 2 === 0 ? -50 : 50,
                        scale: 0.9
                    },
                    {
                        opacity: 1,
                        x: 0,
                        scale: 1,
                        duration: 0.8,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: item,
                            start: "top 80%",
                            toggleActions: "play none none none"
                        },
                        delay: index * 0.2
                    }
                );
            });
        }

        // Enhanced navigation animations
        function initNavigationAnimations() {
            const navLinks = document.querySelectorAll('.nav-link');
            const navbar = document.querySelector('.navbar');
            
            // Animate nav links on hover
            navLinks.forEach(link => {
                link.addEventListener('mouseenter', () => {
                    gsap.to(link, {
                        y: -2,
                        duration: 0.3,
                        ease: "power2.out"
                    });
                });

                link.addEventListener('mouseleave', () => {
                    gsap.to(link, {
                        y: 0,
                        duration: 0.3,
                        ease: "power2.out"
                    });
                });
            });

            // Enhanced navbar scroll effect
            ScrollTrigger.create({
                start: "top -100",
                end: 99999,
                onUpdate: (self) => {
                    if (self.direction === 1) {
                        // Scrolling down
                        gsap.to(navbar, {
                            y: -20,
                            opacity: 0.9,
                            duration: 0.3,
                            ease: "power2.out"
                        });
                    } else {
                        // Scrolling up
                        gsap.to(navbar, {
                            y: 0,
                            opacity: 1,
                            duration: 0.3,
                            ease: "power2.out"
                        });
                    }
                }
            });
        }

        // Enhanced contact form animations
        function initContactAnimations() {
            const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
            
            formInputs.forEach(input => {
                input.addEventListener('focus', () => {
                    gsap.to(input, {
                        scale: 1.02,
                        y: -2,
                        duration: 0.3,
                        ease: "power2.out"
                    });
                });

                input.addEventListener('blur', () => {
                    gsap.to(input, {
                        scale: 1,
                        y: 0,
                        duration: 0.3,
                        ease: "power2.out"
                    });
                });
            });
        }

        // Particle background effect for hero section
        function initParticleBackground() {
            const heroSection = document.querySelector('.hero');
            if (!heroSection) return;

            const canvas = document.createElement('canvas');
            canvas.className = 'particle-canvas';
            canvas.style.position = 'absolute';
            canvas.style.top = '0';
            canvas.style.left = '0';
            canvas.style.width = '100%';
            canvas.style.height = '100%';
            canvas.style.zIndex = '-1';
            heroSection.appendChild(canvas);

            const ctx = canvas.getContext('2d');
            let particles = [];
            const particleCount = 50;

            function resizeCanvas() {
                canvas.width = heroSection.offsetWidth;
                canvas.height = heroSection.offsetHeight;
            }

            function createParticles() {
                particles = [];
                for (let i = 0; i < particleCount; i++) {
                    particles.push({
                        x: Math.random() * canvas.width,
                        y: Math.random() * canvas.height,
                        size: Math.random() * 3 + 1,
                        speedX: Math.random() * 1 - 0.5,
                        speedY: Math.random() * 1 - 0.5,
                        color: `rgba(37, 99, 235, ${Math.random() * 0.3 + 0.1})`
                    });
                }
            }

            function animateParticles() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                
                particles.forEach(particle => {
                    particle.x += particle.speedX;
                    particle.y += particle.speedY;

                    // Wrap around edges
                    if (particle.x > canvas.width) particle.x = 0;
                    if (particle.x < 0) particle.x = canvas.width;
                    if (particle.y > canvas.height) particle.y = 0;
                    if (particle.y < 0) particle.y = canvas.height;

                    ctx.beginPath();
                    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                    ctx.fillStyle = particle.color;
                    ctx.fill();
                });

                requestAnimationFrame(animateParticles);
            }

            // Initialize
            resizeCanvas();
            createParticles();
            animateParticles();

            window.addEventListener('resize', () => {
                resizeCanvas();
                createParticles();
            });
        }

        // Enhanced loading screen
        function initLoadingScreen() {
            const loadingOverlay = document.createElement('div');
            loadingOverlay.className = 'loading-overlay';
            loadingOverlay.innerHTML = '<div class="loading-spinner"></div>';
            document.body.appendChild(loadingOverlay);

            // Simulate loading
            setTimeout(() => {
                gsap.to(loadingOverlay, {
                    opacity: 0,
                    duration: 0.8,
                    ease: "power2.out",
                    onComplete: () => {
                        loadingOverlay.remove();
                        document.body.classList.add('page-loaded');
                    }
                });
            }, 2000);
        }

        // Initialize all animations
        function initAllAnimations() {
            initSmoothScrolling();
            initHeroAnimations();
            initSkillAnimations();
            initProjectAnimations();
            initTimelineAnimations();
            initNavigationAnimations();
            initContactAnimations();
            initParticleBackground();
            initLoadingScreen();

            // Add class to body when animations are ready
            document.body.classList.add('animations-ready');
        }

        // Start animations
        initAllAnimations();

        // Enhanced error handling
        window.addEventListener('error', (e) => {
            console.error('Animation error:', e.error);
        });

        console.log('Enhanced animations initialized successfully! 🎨');
    });

})();

// Utility functions for external use
window.portfolioAnimations = {
    // Function to trigger custom animations
    animateElement: function(element, animationProps) {
        return gsap.to(element, animationProps);
    },

    // Function to create scroll triggers
    createScrollTrigger: function(config) {
        return ScrollTrigger.create(config);
    },

    // Function to reset animations
    resetAnimations: function() {
        ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        gsap.globalTimeline.clear();
    }
};
