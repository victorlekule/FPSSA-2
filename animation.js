// ========================================================
// FPSSA GLOBAL ANIMATION ENGINE (animation.js)
// ========================================================

document.addEventListener('DOMContentLoaded', () => {

    // 1. CONFIGURATION FOR SCROLL REVEALS
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px', // Triggers slightly before the element hits the bottom of the screen
        threshold: 0.15 // Triggers when 15% of the element is visible
    };

    // 2. CREATE THE OBSERVER
    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the visible class to trigger CSS transitions
                entry.target.classList.add('is-visible');
                
                // STAGGER FEATURE: If the element is a container for multiple items, animate them one by one
                if(entry.target.classList.contains('stagger-group')) {
                    const children = entry.target.querySelectorAll('.stagger-item');
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('is-visible');
                        }, index * 150); // 150ms delay between each item
                    });
                }
                
                // Stop observing once revealed (prevents repeating animation when scrolling back up)
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // 3. SELECT ALL ELEMENTS TO ANIMATE
    // This grabs your existing reveal-on-scroll elements, plus all our new advanced animation classes
    const animatedElements = document.querySelectorAll(`
        .reveal-on-scroll, 
        .animate-fade-up, 
        .animate-fade-in, 
        .animate-scale, 
        .animate-slide-left, 
        .animate-slide-right,
        .stagger-group
    `);

    // Command the observer to watch every selected element
    animatedElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // 4. PARALLAX SCROLLING ENGINE (Optional Premium Effect)
    // Add class 'parallax-bg' and attribute 'data-speed="0.5"' to an image to make it move slower than the scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        document.querySelectorAll('.parallax-bg').forEach(el => {
            const speed = el.dataset.speed || 0.3;
            el.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

});