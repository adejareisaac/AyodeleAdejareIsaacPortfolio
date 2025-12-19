/**
 * Performance Optimization & Lazy Loading Script
 * Enhances page load time and user experience
 */

// 1. LAZY LOAD PROJECT IMAGES
document.addEventListener('DOMContentLoaded', function () {
    // Lazy load background images for project cards
    const projectCards = document.querySelectorAll('.front[data-bg]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bgImage = entry.target.dataset.bg;
                    entry.target.style.backgroundImage = `url(${bgImage})`;
                    observer.unobserve(entry.target);
                }
            });
        }, {
            rootMargin: '50px'
        });

        projectCards.forEach(card => imageObserver.observe(card));
    } else {
        // Fallback for browsers without IntersectionObserver
        projectCards.forEach(card => {
            const bgImage = card.dataset.bg;
            card.style.backgroundImage = `url(${bgImage})`;
        });
    }
});

// 2. ANIMATE ELEMENTS ON SCROLL (Reduce animations for performance)
const animateOnScroll = () => {
    const elements = document.querySelectorAll('[data-animate]');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });

        elements.forEach(el => observer.observe(el));
    }
};

// 3. OPTIMIZE TOUCH EVENTS
const optimizeTouchEvents = () => {
    const cols = document.querySelectorAll('.col');
    
    cols.forEach(col => {
        // Use passive event listeners for better performance
        col.addEventListener('touchstart', () => {
            col.classList.toggle('hover');
        }, { passive: true });
    });
};

// 4. PRELOAD CRITICAL CONTENT
const preloadCritical = () => {
    // Preload home image
    const homeImg = new Image();
    homeImg.src = 'img/Business\\ Meeting\\ -1-Photoroom.png';
};

// 5. DEFER NON-CRITICAL CSS
const deferNonCriticalCSS = () => {
    const sheets = document.querySelectorAll('link[rel="stylesheet"]');
    sheets.forEach(sheet => {
        if (sheet.getAttribute('data-defer')) {
            sheet.media = 'print';
            sheet.onload = function() {
                this.media = 'all';
            };
        }
    });
};

// 6. REDUCE MOTION FOR USERS WHO PREFER IT
const respectMotionPreference = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    if (prefersReducedMotion.matches) {
        document.documentElement.style.setProperty('--animation-duration', '0.01ms');
        const style = document.createElement('style');
        style.innerHTML = `
            * {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
        `;
        document.head.appendChild(style);
    }
};

// 7. OPTIMIZE FONT LOADING
const optimizeFonts = () => {
    if ('fonts' in document) {
        document.fonts.ready.then(() => {
            document.body.classList.add('fonts-loaded');
        });
    }
};

// 8. NETWORK INFORMATION API (Optional: Reduce quality on slow networks)
const adaptToNetworkSpeed = () => {
    if ('connection' in navigator) {
        const connection = navigator.connection || navigator.mozConnection;
        
        if (connection && connection.saveData) {
            document.body.classList.add('reduce-data');
            console.log('Low data mode detected');
        }
        
        if (connection && connection.effectiveType) {
            if (connection.effectiveType === '4g') {
                console.log('Fast connection: Load high-quality images');
            } else if (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
                console.log('Slow connection: Load low-quality images');
            }
        }
    }
};

// INITIALIZE ALL OPTIMIZATIONS
document.addEventListener('DOMContentLoaded', () => {
    animateOnScroll();
    optimizeTouchEvents();
    preloadCritical();
    respectMotionPreference();
    optimizeFonts();
    adaptToNetworkSpeed();
});

// Cleanup: Remove animations and heavy transitions when page is hidden
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        document.body.style.animation = 'none';
    }
});
