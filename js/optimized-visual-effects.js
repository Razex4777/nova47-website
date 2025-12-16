/* Optimized Visual Effects for Nova-47 Website */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize optimized particles background
    initParticlesBackground();
    
    // Initialize glassmorphism effects
    initGlassmorphism();
    
    // Initialize micro-interactions
    initMicroInteractions();
    
    // Initialize scroll animations
    initScrollAnimations();
});

// Optimized Particles Background with reduced particle count
function initParticlesBackground() {
    // Check if particles-js is already initialized
    if (typeof particlesJS !== 'undefined') {
        // Optimized particles configuration with fewer particles and less intensive animations
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 50, // Reduced from 150
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: ['#7289da', '#5865f2', '#99aab5']
                },
                shape: {
                    type: ['circle', 'triangle'],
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
                    value: 4,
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
                    speed: 1.5, // Reduced movement speed
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false,
                    attract: {
                        enable: false // Disabled attract to reduce calculations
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
            retina_detect: false // Disabled retina detection to improve performance
        });
    }
}

// Glassmorphism Effects
function initGlassmorphism() {
    // Apply glassmorphism effects to elements with the 'glass' class
    const glassElements = document.querySelectorAll('.glass');
    
    if (glassElements.length > 0) {
        glassElements.forEach(element => {
            element.style.backdropFilter = 'blur(10px)';
            element.style.backgroundColor = 'rgba(42, 45, 53, 0.3)';
            element.style.border = '1px solid rgba(255, 255, 255, 0.1)';
        });
    }
}

// Optimized Micro-interactions with throttling
function initMicroInteractions() {
    // Throttle function to limit execution frequency
    function throttle(callback, limit) {
        let waiting = false;
        return function() {
            if (!waiting) {
                callback.apply(this, arguments);
                waiting = true;
                setTimeout(function() {
                    waiting = false;
                }, limit);
            }
        };
    }
    
    // Button hover effects
    const buttons = document.querySelectorAll('.primary-btn, .secondary-btn, .view-more');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
            this.style.boxShadow = '0 7px 14px rgba(0, 0, 0, 0.2)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        });
    });
    
    // Feature card hover effects with throttling
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', throttle(function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.3)';
        }, 100));
        
        card.addEventListener('mouseleave', throttle(function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.2)';
        }, 100));
    });
    
    // Disable bot preview image movement with cursor
    // This ensures the image stays stationary regardless of cursor movement
    const botPreview = document.querySelector('.bot-preview');
    if (botPreview) {
        botPreview.style.transform = 'none';
    }
}

// Optimized Scroll Animations with IntersectionObserver
function initScrollAnimations() {
    // Use IntersectionObserver for more efficient scroll animations
    const animatedElements = document.querySelectorAll('.feature-card, .command-category, .section-header');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    observer.unobserve(entry.target); // Stop observing once animated
                }
            });
        }, { threshold: 0.1 });
        
        animatedElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        animatedElements.forEach(element => {
            element.classList.add('animate');
        });
    }
}