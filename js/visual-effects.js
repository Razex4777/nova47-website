/* Advanced Visual Effects for Nova-47 Website */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize enhanced particles background
    initParticlesBackground();
    
    // Initialize 3D elements
    init3DElements();
    
    // Initialize glassmorphism effects
    initGlassmorphism();
    
    // Initialize micro-interactions
    initMicroInteractions();
    
    // Initialize scroll animations
    initScrollAnimations();
});

// Enhanced Particles Background with optimized performance
function initParticlesBackground() {
    // Check if particles-js is already initialized
    if (typeof particlesJS !== 'undefined') {
        // Optimized particles configuration for better performance
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 50, // Reduced particle count
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: ['#7289da', '#5865f2'] // Reduced color variations
                },
                shape: {
                    type: ['circle'], // Simplified shapes
                    stroke: {
                        width: 0,
                        color: '#000000'
                    },
                    polygon: {
                        nb_sides: 5
                    }
                },
                opacity: {
                    value: 0.5,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 0.8, // Reduced animation speed
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1.5, // Reduced animation speed
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#7289da',
                    opacity: 0.3,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1, // Reduced movement speed
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false,
                    attract: {
                        enable: false // Disabled attract for better performance
                    }
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'bubble'
                    },
                    onclick: {
                        enable: true,
                        mode: 'repulse'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 1
                        }
                    },
                    bubble: {
                        distance: 200,
                        size: 6,
                        duration: 2,
                        opacity: 0.8,
                        speed: 3
                    },
                    repulse: {
                        distance: 200,
                        duration: 0.4
                    },
                    push: {
                        particles_nb: 4
                    },
                    remove: {
                        particles_nb: 2
                    }
                }
            },
            retina_detect: true
        });
    }
}

// 3D Elements with Mouse Movement Effect
function init3DElements() {
    // Select all major elements on the page to apply 3D effect
    const cards = document.querySelectorAll('.feature-card, .command-category, .section-header, .hero-buttons a, .logo, .nav-links a, .view-more, .doc-text, .support-text, .footer-content, .footer-links a, .social-links a');
    const heroImage = document.querySelector('.hero-image');
    const docImage = document.querySelector('.doc-image');
    const supportImage = document.querySelector('.support-image');
    const floatingElements = document.querySelectorAll('.floating-element');
    
    // Add static perspective to hero image without mouse movement effect
    if (heroImage) {
        heroImage.style.transform = 'perspective(1000px)';
        // Add mouse movement effect for hero image container
        heroImage.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const xAxis = (x / rect.width - 0.5) * 10;
            const yAxis = (y / rect.height - 0.5) * 10;
            
            this.style.transform = `perspective(1000px) rotateY(${xAxis}deg) rotateX(${-yAxis}deg) translateZ(10px)`;
        });
        
        heroImage.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) translateZ(0)';
        });
    }
    
    // Add 3D effect to documentation image
    if (docImage) {
        docImage.style.transform = 'perspective(1000px)';
        docImage.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const xAxis = (x / rect.width - 0.5) * 15;
            const yAxis = (y / rect.height - 0.5) * 15;
            
            this.style.transform = `perspective(1000px) rotateY(${xAxis}deg) rotateX(${-yAxis}deg) translateZ(20px)`;
            this.style.transition = 'transform 0.1s ease';
        });
        
        docImage.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) translateZ(0)';
            this.style.transition = 'transform 0.5s ease';
        });
    }
    
    // Add 3D effect to support server image
    if (supportImage) {
        supportImage.style.transform = 'perspective(1000px)';
        supportImage.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const xAxis = (x / rect.width - 0.5) * 15;
            const yAxis = (y / rect.height - 0.5) * 15;
            
            this.style.transform = `perspective(1000px) rotateY(${xAxis}deg) rotateX(${-yAxis}deg) translateZ(20px)`;
            this.style.transition = 'transform 0.1s ease';
        });
        
        supportImage.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) translateZ(0)';
            this.style.transition = 'transform 0.5s ease';
        });
    }
    
    // Apply 3D effect to all cards and elements
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const xAxis = (x / rect.width - 0.5) * 10;
            const yAxis = (y / rect.height - 0.5) * 10;
            
            this.style.transform = `perspective(1000px) rotateY(${xAxis}deg) rotateX(${-yAxis}deg) translateZ(10px)`;
            this.style.transition = 'transform 0.1s ease';
            
            // Add shine effect
            const shine = this.querySelector('.card-shine') || document.createElement('div');
            if (!this.querySelector('.card-shine')) {
                shine.classList.add('card-shine');
                this.appendChild(shine);
            }
            
            shine.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 80%)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) translateZ(0)';
            this.style.transition = 'transform 0.5s ease';
            const shine = this.querySelector('.card-shine');
            if (shine) {
                shine.style.background = 'none';
            }
        });
    });
    
    // Apply 3D effect to floating elements
    floatingElements.forEach(element => {
        element.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const xAxis = (x / rect.width - 0.5) * 15;
            const yAxis = (y / rect.height - 0.5) * 15;
            
            this.style.transform = `perspective(1000px) rotateY(${xAxis}deg) rotateX(${-yAxis}deg) translateZ(15px)`;
            this.style.transition = 'transform 0.1s ease';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.transition = 'transform 0.5s ease';
        });
    });
}

// Glassmorphism Effects
function initGlassmorphism() {
    const glassElements = document.querySelectorAll('nav, .feature-card, .command-category');
    
    glassElements.forEach(element => {
        // Add glassmorphism class for styling
        element.classList.add('glassmorphism');
    });
}

// Micro-interactions - Optimized for performance
function initMicroInteractions() {
    // Throttle function to limit event handler execution
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
    
    // Button hover effects - with throttling
    const buttons = document.querySelectorAll('.primary-btn, .secondary-btn, .add-bot-btn-small');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', throttle(function() {
            this.classList.add('pulse');
            setTimeout(() => {
                this.classList.remove('pulse');
            }, 600);
        }, 300));
    });
    
    // Feature icon hover effects - with throttling
    const featureIcons = document.querySelectorAll('.feature-icon, .category-icon');
    
    featureIcons.forEach(icon => {
        icon.addEventListener('mouseenter', throttle(function() {
            this.classList.add('icon-pulse');
            setTimeout(() => {
                this.classList.remove('icon-pulse');
            }, 800);
        }, 300));
    });
    
    // Add limited floating elements to the hero section
    const floatingContainer = document.querySelector('.floating-elements');
    if (floatingContainer) {
        // Reduced number of floating elements
        const newFloatingIcons = [
            'fa-wand-magic-sparkles',
            'fa-brain',
            'fa-code'
        ];
        
        newFloatingIcons.forEach((icon, index) => {
            const newElement = document.createElement('div');
            newElement.className = `floating-element fe-${index + 6}`; // Start from fe-6
            newElement.innerHTML = `<i class="fas ${icon}"></i>`;
            
            // Set random initial positions
            newElement.style.top = `${Math.random() * 80}%`;
            newElement.style.left = `${Math.random() * 80}%`;
            newElement.style.animationDelay = `${Math.random() * 2}s`;
            newElement.style.animationDuration = `${5 + Math.random() * 5}s`;
            
            floatingContainer.appendChild(newElement);
        });
    }
    
    // Floating elements interaction - with throttling
    const floatingElements = document.querySelectorAll('.floating-element');
    
    floatingElements.forEach(element => {
        element.addEventListener('mouseenter', throttle(function() {
            this.style.transform = 'scale(1.2) translateY(-10px)';
            this.style.boxShadow = '0 0 25px var(--glow-color)';
        }, 100));
        
        element.addEventListener('mouseleave', throttle(function() {
            this.style.transform = '';
            this.style.boxShadow = '0 0 15px var(--glow-color)';
        }, 100));
    });
    
    // Add fewer floating particles to other sections
    const sections = document.querySelectorAll('.features, .commands, .documentation, .support');
    sections.forEach(section => {
        const particleContainer = document.createElement('div');
        particleContainer.className = 'section-particles';
        
        // Reduced from 5 to 3 particles per section
        for (let i = 0; i < 3; i++) {
            const particle = document.createElement('div');
            particle.className = 'floating-particle';
            
            // Random styling
            particle.style.top = `${Math.random() * 100}%`;
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.width = `${5 + Math.random() * 10}px`;
            particle.style.height = particle.style.width;
            particle.style.opacity = `${0.3 + Math.random() * 0.4}`;
            particle.style.animationDuration = `${15 + Math.random() * 20}s`; // Slower animations
            particle.style.animationDelay = `${Math.random() * 5}s`;
            
            particleContainer.appendChild(particle);
        }
        
        section.appendChild(particleContainer);
    });
}

// Enhanced Scroll Animations
function initScrollAnimations() {
    // Create observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            } else {
                // Optional: Remove animation when out of view
                // entry.target.classList.remove('animate');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    // Observe all elements that should animate on scroll
    const elements = document.querySelectorAll(
        '.feature-card, .command-category, .doc-image, .doc-text, .support-text, .support-image, .section-header'
    );
    
    elements.forEach(element => {
        observer.observe(element);
    });
    
    // Add staggered animation to grid items
    const gridItems = document.querySelectorAll('.features-grid > *, .commands-container > *');
    
    gridItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
}