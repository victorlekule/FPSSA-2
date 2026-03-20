tailwind.config = {
    theme: {
        extend: {
            colors: {
                'fpso-dark': '#053f81',    // Deep Blue
                'fpso-utility': '#f3f4f6', // Light Gray
                'fpso-green': '#2C860B',   // Dark Green
                'fpso-yellow': '#fbbf24',  // Bright Yellow for hovers
            },
            fontFamily: {
                sans: ['Poppins', 'sans-serif'],
            }
        }
    }
}




document.addEventListener('DOMContentLoaded', () => {

// HEADER//
    const headerHTML = `
    <header id="main-header" class="fixed top-0 left-0 w-full z-50 transition-all duration-300 shadow-xl font-sans">
        
        <div class="bg-fpso-utility border-b border-gray-200">
            <div class="container mx-auto px-4 md:px-6 py-1.5 lg:py-2.5 flex flex-wrap justify-center sm:justify-end items-center gap-4 sm:gap-6 text-[10px] sm:text-xs font-semibold text-fpso-dark">
                
                        <span class="flex items-center space-x-1 sm:space-x-1.5 hover:text-fpso-green transition-colors cursor-pointer text-[10px] sm:text-sm">
                <i class="fa-solid fa-envelope text-xs sm:text-sm"></i>
                <span>info@fpssa.or.tz</span>
            </span>

            <span class="flex items-center space-x-1 sm:space-x-1.5 hover:text-fpso-green transition-colors cursor-pointer text-[10px] sm:text-sm">
                <i class="fa-solid fa-phone text-xs sm:text-sm"></i>
                <span>+255 672 743 065</span>
            </span>

            <span class="flex items-center space-x-1 sm:space-x-1.5 hover:text-fpso-green transition-colors cursor-pointer text-[10px] sm:text-sm">
                <i class="fa-solid fa-location-dot text-xs sm:text-sm"></i>
                <span class="hidden sm:inline">Dar es Salaam, Tanzania</span>
                <span class="sm:hidden">Dar, TZ</span> </span>

            </div>
        </div>

        <div class="bg-white/95 backdrop-blur-md">
            <div class="container mx-auto px-4 md:px-6 py-3 lg:py-5 flex items-center justify-between relative">
                <a href="#home" class="flex items-center space-x-3 flex-grow md:flex-grow-0 transition-transform hover:scale-105">
                    <img src="IMG/Coat_of_arms_of_Tanzania.svg.png" alt="TZ Logo" class="h-10 w-10 sm:h-12 sm:w-12 object-contain">
                </a>

                <div class="absolute left-1/2 transform -translate-x-1/2 text-center pointer-events-none px-2 z-20 w-full max-w-[70%] sm:max-w-none">
                    <div class="text-[10px] sm:text-sm md:text-lg text-fpso-dark leading-tight font-bold uppercase tracking-wide">
                        The United Republic of Tanzania <br>
                        <span class="block font-semibold text-gray-600 text-[8px] sm:text-[10px] md:text-sm mt-1">
                            Federation of Procurement and Supplies Student Association
                        </span>
                        <span class="block font-extrabold text-fpso-dark text-[10px] sm:text-xs md:text-base mt-0.5">
                            { FPSSA TANZANIA }
                        </span>
                    </div>
                </div>

                <a href="#home" class="hidden sm:flex items-center space-x-3 flex-grow md:flex-grow-0 transition-transform hover:scale-105">
                    <img src="IMG/FPSSA LOGO 1.png" alt="FPSSA Logo" class="h-10 w-10 sm:h-12 sm:w-12 object-contain">
                </a>
        
                <button id="mobile-menu-toggle" class="md:hidden p-2 text-fpso-dark hover:text-yellow-400 transition-colors">
                    <svg id="icon-open" class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
                    <svg id="icon-close" class="hidden w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
            </div>
        </div>

        <nav class="hidden md:block bg-fpso-dark/95 backdrop-blur-lg border-t border-blue-800 shadow-lg">
            <div class="container mx-auto px-4 md:px-6 flex items-center py-1 lg:py-3">
                
                <div class="flex space-x-3 lg:space-x-6 text-[11px] lg:text-sm font-medium lg:font-bold tracking-wide">
                    ${generateNavLinks()}
                </div>

                <div class="ml-auto flex items-center space-x-4">
                    <form action="#" method="GET" class="hidden lg:flex items-center">
                        <input type="search" placeholder="Search..." class="px-4 py-1.5 rounded-l-md bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 w-32 text-sm transition-all duration-300 focus:w-48">
                        <button type="submit" class="bg-yellow-400 hover:bg-yellow-500 text-fpso-dark px-3 py-1.5 rounded-r-md transition-colors duration-300">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        </button>
                    </form>
                    <div class="space-x-3 flex">
                        <a href="register.html" class="px-5 py-2 border border-yellow-400 text-yellow-400 text-xs lg:text-sm font-semibold rounded hover:bg-yellow-400 hover:text-fpso-dark transition-all duration-300">Register</a>
                        <a href="login.html" class="px-5 py-2 bg-yellow-400 text-fpso-dark text-xs lg:text-sm font-semibold rounded hover:bg-yellow-500 transition-all duration-300 shadow-md">Login</a>
                    </div>
                </div>
            </div>
        </nav>
    </header>

    <div id="mobile-menu-drawer" class="fixed top-[100px] left-0 z-40 bg-fpso-dark/95 backdrop-blur-xl w-3/4 max-w-sm h-auto pb-6 rounded-br-2xl transform -translate-x-full transition-transform duration-300 ease-in-out md:hidden shadow-2xl border-r border-b border-blue-800">
        <div class="p-6">
            <nav class="flex flex-col space-y-5 text-left">
                ${generateMobileLinks()}
                <div class="pt-6 border-t border-blue-800 flex flex-col space-y-4">
                    <a href="register.html" class="w-full py-3 border border-yellow-400 text-yellow-400 font-bold rounded-lg text-center hover:bg-yellow-400 hover:text-fpso-dark transition-all">Register</a>
                    <a href="login.html" class="w-full py-3 bg-yellow-400 text-fpso-dark font-bold rounded-lg text-center shadow-md hover:bg-yellow-500 transition-all">Login</a>
                </div>
            </nav>
        </div>
    </div>
    
    <div id="menu-overlay" class="fixed inset-0 bg-fpso-dark/50 backdrop-blur-sm z-30 hidden md:hidden"></div>
    `;

    // Inject into DOM
    document.getElementById('header-placeholder').innerHTML = headerHTML;

    // Mobile Menu Logic
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-menu-drawer');
    const overlay = document.getElementById('menu-overlay');
    const iconOpen = document.getElementById('icon-open');
    const iconClose = document.getElementById('icon-close');

    function toggleMenu() {
        const isOpen = drawer.classList.contains('translate-x-0');
        if (isOpen) {
            drawer.classList.remove('translate-x-0');
            drawer.classList.add('-translate-x-full');
            overlay.classList.add('hidden');
            iconOpen.classList.remove('hidden');
            iconClose.classList.add('hidden');
        } else {
            drawer.classList.remove('-translate-x-full');
            drawer.classList.add('translate-x-0');
            overlay.classList.remove('hidden');
            iconOpen.classList.add('hidden');
            iconClose.classList.remove('hidden');
        }
    }

    if(toggleBtn && overlay) {
        toggleBtn.addEventListener('click', toggleMenu);
        overlay.addEventListener('click', toggleMenu);
    }
});

// ==========================================
// NAVIGATION LINKS GENERATOR
// ==========================================
const pages = [
    { name: 'Home', url: 'index.html' },
    { name: 'About Us', url: 'about.html' },
    { name: 'Our Services', url: 'services.html' },
    { name: 'Gallery', url: 'gallery.html' },
    { name: 'Clubs', url: 'club.html' },
    { name: 'News', url: 'news.html' },
    { name: 'Jobs', url: 'Job.html' },
    { name: 'Contact Us', url: 'contact.html' }
];

function generateNavLinks() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    return pages.map(page => {
        const isActive = currentPath.toLowerCase() === page.url.toLowerCase();
        const activeClass = isActive ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-200 hover:text-yellow-400';
        // Reduced py-4 to py-2 here so the container padding handles the spacing instead
        return `<a href="${page.url}" class="py-2 transition-colors duration-300 ${activeClass}">${page.name}</a>`;
    }).join('');
}

function generateMobileLinks() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    return pages.map(page => {
        const isActive = currentPath.toLowerCase() === page.url.toLowerCase();
        const activeClass = isActive ? 'text-yellow-400 pl-2 border-l-4 border-yellow-400' : 'text-gray-200 hover:text-yellow-400';
        return `<a href="${page.url}" class="block text-lg font-medium transition-all duration-300 ${activeClass}">${page.name}</a>`;
    }).join('');
}


//HOME PAGE//
// ADD THIS TO YOUR JAVASCRIPT

document.addEventListener('DOMContentLoaded', () => {

    // --- ADVANCED "PUSH" SLIDESHOW ENGINE ---
    const textSlides = document.querySelectorAll('.text-slide');
    const imageSlides = document.querySelectorAll('.hero-img');
    
    if(textSlides.length > 0 && imageSlides.length > 0) {
        let currentSlide = 0;

        // 1. Initial Setup: Put the first slide in the center, and hide all others on the right.
        // IMPORTANT: Set transition to 'none' initially to prevent animation on page load
        textSlides.forEach((slide, index) => {
            // Temporarily disable transitions for initial setup
            slide.style.transition = 'none';
            imageSlides[index].style.transition = 'none';
            
            if (index === 0) {
                // Active slide (Center) - visible immediately
                slide.style.transform = 'translateX(0)';
                slide.style.opacity = '1';
                imageSlides[index].style.transform = 'translateX(0)';
                imageSlides[index].style.opacity = '1';
            } else {
                // Waiting slides (Hidden to the Right without animation)
                slide.style.transform = 'translateX(100%)';
                slide.style.opacity = '0';
                imageSlides[index].style.transform = 'translateX(100%)';
                imageSlides[index].style.opacity = '0';
            }
        });

        // Force browser reflow to ensure styles are applied
        void textSlides[0].offsetWidth;

        // NOW enable smooth transitions for actual animations
        const transitionStyle = 'transform 1.2s cubic-bezier(0.25, 1, 0.5, 1), opacity 1s ease-out';
        textSlides.forEach((slide, index) => {
            slide.style.transition = transitionStyle;
            imageSlides[index].style.transition = transitionStyle;
        });

        // 2. The Sliding Loop
        setInterval(() => {
            let nextSlide = (currentSlide + 1) % textSlides.length;

            // Step A: Push Current Slide OUT to the Left
            textSlides[currentSlide].style.transform = 'translateX(-100%)';
            textSlides[currentSlide].style.opacity = '0';
            imageSlides[currentSlide].style.transform = 'translateX(-100%)';
            imageSlides[currentSlide].style.opacity = '0';

            // Step B: Push Next Slide IN from the Right
            textSlides[nextSlide].style.transform = 'translateX(0)';
            textSlides[nextSlide].style.opacity = '1';
            imageSlides[nextSlide].style.transform = 'translateX(0)';
            imageSlides[nextSlide].style.opacity = '1';

            // Step C: Sneaky Reset. 
            // Grab the slide that was pushed out PREVIOUSLY, and instantly teleport it 
            // from the Left back to the Right so it's ready for its next turn.
            let prevSlide = (currentSlide - 1 + textSlides.length) % textSlides.length;
            
            // Disable transition temporarily so it teleports invisibly
            textSlides[prevSlide].style.transition = 'none';
            imageSlides[prevSlide].style.transition = 'none';
            
            textSlides[prevSlide].style.transform = 'translateX(100%)';
            imageSlides[prevSlide].style.transform = 'translateX(100%)';
            
            // Force the browser to register the teleport before turning transitions back on
            void textSlides[prevSlide].offsetWidth;
            
            const transitionStyle = 'transform 1.2s cubic-bezier(0.25, 1, 0.5, 1), opacity 1s ease-out';
            textSlides[prevSlide].style.transition = transitionStyle;
            imageSlides[prevSlide].style.transition = transitionStyle;

            // Update tracker
            currentSlide = nextSlide;
            
        }, 5500); // Triggers the push every 5.5 seconds
    }
    
    // --- 1. SLIDESHOW LOGIC (For Hero & About sections) ---
    function setupSlideshow(selector, intervalTime) {
        const images = document.querySelectorAll(selector);
        if (images.length === 0) return;
        
        let currentIndex = 0;
        
        setInterval(() => {
            // Fade out current image
            images[currentIndex].classList.remove('opacity-100');
            images[currentIndex].classList.add('opacity-0');
            
            // Move to next image (loop back to start if at the end)
            currentIndex = (currentIndex + 1) % images.length;
            
            // Fade in new image
            images[currentIndex].classList.remove('opacity-0');
            images[currentIndex].classList.add('opacity-100');
        }, intervalTime);
    }

    // Start Hero Slideshow (Changes every 5 seconds)
    setupSlideshow('.hero-img', 5000);
    
    // Start About Slideshow (Changes every 4 seconds)
    setupSlideshow('.about-img', 4000);


    // --- 2. SCROLL REVEAL ANIMATION (Intersection Observer) ---
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    
    // Create the observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the visible class when element scrolls into view
                entry.target.classList.add('is-visible');
                // Stop observing once it has been revealed (so it doesn't animate every time you scroll up and down)
                observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.15, // Triggers when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px" // Triggers slightly before the element hits the bottom of the screen
    });

    // Tell observer to watch all our reveal elements
    revealElements.forEach(element => {
        observer.observe(element);
    });
});



// footer//
// --- DYNAMIC FOOTER INJECTION ---
function injectFooter() {
    const footerContainer = document.getElementById("footer-placeholder");
    
    // If the page doesn't have the placeholder, stop running the function
    if (!footerContainer) return; 

    // Inject the HTML (reveal-on-scroll removed so it displays instantly)
    footerContainer.innerHTML = `
        <footer class="bg-fpso-dark text-gray-400 py-12 lg:py-16 font-sans text-sm overflow-hidden border-t border-slate-800">
            <div class="container mx-auto px-4 lg:px-6">
                
                <div class="grid grid-cols-2 lg:grid-cols-5 gap-x-2 gap-y-8 lg:gap-2 items-start mb-12">
                    
                    <div class="col-span-2 lg:col-span-1 space-y-4 lg:pr-20">
                        <h3 class="text-lg font-bold text-white mb-2">FPSSA Tanzania</h3>
                        <p class="leading-relaxed text-left  text-fpso-utility pr-2 lg:pr-0">
                            We deliver excellence in procurement leadership, enhancing skills, ensuring ethics, and establishing a powerful professional presence for students across Tanzania.
                        </p>
                    </div>

                    <div class="col-span-1">
                        <h3 class="text-base lg:text-lg font-bold text-white mb-4">Quick Links</h3>
                        <ul class="space-y-1.5">
                            <li><a href="index.html" class="text-fpso-utility hover:text-fpso-yellow hover:translate-x-1 transition-all duration-300 block py-0.5">Home</a></li>
                            <li><a href="about.html" class="text-fpso-utility hover:text-fpso-yellow hover:translate-x-1 transition-all duration-300 block py-0.5">About Us</a></li>
                            <li><a href="services.html" class="text-fpso-utility hover:text-fpso-yellow hover:translate-x-1 transition-all duration-300 block py-0.5">Our Services</a></li>
                            <li><a href="club.html" class="text-fpso-utility hover:text-fpso-yellow hover:translate-x-1 transition-all duration-300 block py-0.5">Student Clubs</a></li>
                            <li><a href="contact.html" class="text-fpso-utility hover:text-fpso-yellow hover:translate-x-1 transition-all duration-300 block py-0.5">Contact</a></li>
                        </ul>
                    </div>

                    <div class="col-span-1">
                        <h3 class="text-base lg:text-lg font-bold text-white mb-4">Relevant Links</h3>
                        <ul class="space-y-1.5">
                            <li><a href="https://registration.psptb.go.tz" target="_blank" class=" text-fpso-utility hover:text-fpso-yellow hover:translate-x-1 transition-all duration-300 flex items-center py-0.5"><i class="fa-solid fa-link mr-2 text-xs"></i> PSPTB</a></li>
                            <li><a href="https://www.ppra.go.tz" target="_blank" class=" text-fpso-utility hover:text-fpso-yellow hover:translate-x-1 transition-all duration-300 flex items-center py-0.5"><i class="fa-solid fa-link mr-2 text-xs"></i> PPRA</a></li>
                            <li><a href="https://www.gpsa.go.tz" target="_blank" class= "text-fpso-utility hover:text-fpso-yellow hover:translate-x-1 transition-all duration-300 flex items-center py-0.5"><i class="fa-solid fa-link mr-2 text-xs"></i> GPSA</a></li>
                            <li><a href="https://www.ppaa.go.tz/" target="_blank" class="text-fpso-utility hover:text-fpso-yellow hover:translate-x-1 transition-all duration-300 flex items-center py-0.5"><i class="fa-solid fa-link mr-2 text-xs"></i> PPAA</a></li>
                            <li><a href="https://training.nest.go.tz/" target="_blank" class="text-fpso-utility hover:text-fpso-yellow hover:translate-x-1 transition-all duration-300 flex items-center py-0.5"><i class="fa-solid fa-link mr-2 text-xs"></i> NeST</a></li>
                        </ul>
                    </div>

                    <div class="col-span-1">
                        <h3 class="text-base lg:text-lg font-bold text-white mb-4">Social Media</h3>
                        
                        <div class="flex flex-row lg:flex-col gap-5 lg:gap-2 flex-wrap">
                            <a href="https://www.instagram.com/fpssatanzania?igsh=MTQwbDMwY2N0azJiYQ==" target="_blank" class=" text-fpso-utility flex items-center gap-2 hover:text-fpso-yellow transition-all duration-300 group">
                                <i class="fa-brands fa-instagram text-2xl lg:text-lg lg:w-5 transform group-hover:scale-110 transition-transform"></i> 
                                <span class="hidden lg:inline group-hover:translate-x-1 transition-transform">Instagram</span>
                            </a>
                            
                            <a href="#" class="text-fpso-utility flex items-center gap-2 hover:text-fpso-yellow transition-all duration-300 group">
                                <i class="fa-brands fa-x-twitter text-2xl lg:text-lg lg:w-5 transform group-hover:scale-110 transition-transform"></i> 
                                <span class="hidden lg:inline group-hover:translate-x-1 transition-transform">X (Twitter)</span>
                            </a>
                            
                            <a href="#" class="text-fpso-utility flex items-center gap-2 hover:text-fpso-yellow transition-all duration-300 group">
                                <i class="fa-brands fa-linkedin text-2xl lg:text-lg lg:w-5 transform group-hover:scale-110 transition-transform"></i> 
                                <span class="hidden lg:inline group-hover:translate-x-1 transition-transform">LinkedIn</span>
                            </a>

                            <a href="#" class="text-fpso-utility flex items-center gap-2 hover:text-fpso-yellow transition-all duration-300 group">
                                <i class="fa-brands fa-tiktok text-2xl lg:text-lg lg:w-5 transform group-hover:scale-110 transition-transform"></i> 
                                <span class="hidden lg:inline group-hover:translate-x-1 transition-transform">TikTok</span>
                            </a>
                        </div>
                    </div>

                    <div class="col-span-1">
                        <h3 class="text-base lg:text-lg font-bold text-white mb-4">Get In Touch</h3>
                        
                        <div class="flex flex-row lg:flex-col gap-4 lg:gap-1.5">
                            <a href="https://wa.me/255672743065" target="_blank" class="flex items-center gap-3 group cursor-pointer rounded lg:-ml-2 lg:p-2 lg:hover:bg-white/5 transition-all duration-300">
                                <div class="w-10 h-10 lg:w-8 lg:h-8 rounded-lg bg-fpso-utility flex-shrink-0 flex items-center justify-center text-fpso-dark text-lg lg:text-sm shadow-md transform group-hover:scale-110 transition-transform duration-300">
                                    <i class="fa-brands fa-whatsapp"></i>
                                </div>
                                <div class="hidden lg:block">
                                    <div class="text-[9px] font-bold text-fpso-yellow  uppercase tracking-wider">WhatsApp</div>
                                    <div class="text-fpso-utility font-medium text-xs group-hover:text-fpso-yellow transition-colors">(+255) 672 743 065</div>
                                </div>
                            </a>

                            <a href="mailto:fpssatanzania@gmail.com" class="flex items-center gap-3 group cursor-pointer rounded lg:-ml-2 lg:p-2 lg:hover:bg-white/5 transition-all duration-300">
                                <div class="w-10 h-10 lg:w-8 lg:h-8 rounded-lg bg-fpso-utility flex-shrink-0 flex items-center justify-center text-fpso-dark text-lg lg:text-sm shadow-md transform group-hover:scale-110 transition-transform duration-300">
                                    <i class="fa-regular fa-envelope"></i>
                                </div>
                                <div class="hidden lg:block">
                                    <div class="text-[9px] font-bold text-fpso-yellow  uppercase tracking-wider">Email Us</div>
                                    <div class="text-fpso-utility font-medium text-xs group-hover:text-fpso-yellow transition-colors">fpssatanzania@gmail.com</div>
                                </div>
                            </a>

                            <div class="flex items-center gap-3 group rounded lg:-ml-2 lg:p-2 lg:hover:bg-white/5 transition-all duration-300">
                                <div class="w-10 h-10 lg:w-8 lg:h-8 rounded-lg bg-fpso-utility flex-shrink-0 flex items-center justify-center text-fpso-dark text-lg lg:text-sm shadow-md transform group-hover:scale-110 transition-transform duration-300">
                                    <i class="fa-solid fa-location-dot"></i>
                                </div>
                                <div class="hidden lg:block">
                                    <div class="text-[9px] font-bold text-fpso-yellow  uppercase tracking-wider">Location</div>
                                    <div class="text-fpso-utility font-medium text-xs group-hover:text-fpso-yellow transition-colors">Dodoma, Tanzania</div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                <div class="border-t border-white/10 pt-8 text-center">
                    <p class="text-xs lg:text-sm text-fpso-utility">&copy; 2026 FPSSA Tanzania. All rights reserved.</p>
                </div>
                
            </div>
        </footer>
    `;
}

// Ensure the function runs automatically
document.addEventListener("DOMContentLoaded", injectFooter);
window.addEventListener('load', injectFooter);

// ========================================================
// MOBILE HORIZONTAL SCROLL FUNCTIONS
// ========================================================

function scrollContainer(containerId, direction) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const scrollAmount = 300;
    const maxScroll = container.scrollWidth - container.clientWidth;
    const newPosition = container.scrollLeft + (direction * scrollAmount);
    
    container.scrollTo({
        left: Math.max(0, Math.min(newPosition, maxScroll)),
        behavior: 'smooth'
    });
    
    // Update button states
    updateScrollButtons(containerId);
}

function updateScrollButtons(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const leftBtn = document.getElementById(`${containerId}-left`);
    const rightBtn = document.getElementById(`${containerId}-right`);
    
    if (leftBtn) {
        leftBtn.disabled = container.scrollLeft <= 0;
    }
    if (rightBtn) {
        rightBtn.disabled = container.scrollLeft >= (container.scrollWidth - container.clientWidth - 10);
    }
}

function scrollServices(direction) {
    scrollContainer('services-scroll-container', direction);
}

function scrollClubs(direction) {
    scrollContainer('clubs-scroll-container', direction);
}

function scrollJobs(direction) {
    scrollContainer('jobs-scroll-container', direction);
}

// Initialize scroll buttons on page load
document.addEventListener('DOMContentLoaded', () => {
    updateScrollButtons('services-scroll-container');
    updateScrollButtons('clubs-scroll-container');
    updateScrollButtons('jobs-scroll-container');
    
    // Update on scroll
    document.getElementById('services-scroll-container')?.addEventListener('scroll', () => updateScrollButtons('services-scroll-container'));
    document.getElementById('clubs-scroll-container')?.addEventListener('scroll', () => updateScrollButtons('clubs-scroll-container'));
    document.getElementById('jobs-scroll-container')?.addEventListener('scroll', () => updateScrollButtons('jobs-scroll-container'));
});

// ========================================================
// SERVICE PAGE SPECIFIC SCROLL HANDLERS
// ========================================================

function scrollServicePageTrack(direction) {
    const track = document.getElementById('services-page-track');
    if (!track) return;
    
    const scrollAmount = 300;
    const maxScroll = track.scrollWidth - track.clientWidth;
    const newPosition = track.scrollLeft + (direction * scrollAmount);
    
    track.scrollTo({
        left: Math.max(0, Math.min(newPosition, maxScroll)),
        behavior: 'smooth'
    });
    
    updateServicePageButtons();
}

function updateServicePageButtons() {
    const track = document.getElementById('services-page-track');
    if (!track) return;
    
    const prevBtn = document.getElementById('prev-service-page');
    const nextBtn = document.getElementById('next-service-page');
    
    if (prevBtn) {
        prevBtn.disabled = track.scrollLeft <= 0;
        prevBtn.style.opacity = track.scrollLeft <= 0 ? '0.5' : '1';
    }
    if (nextBtn) {
        nextBtn.disabled = track.scrollLeft >= (track.scrollWidth - track.clientWidth - 10);
        nextBtn.style.opacity = track.scrollLeft >= (track.scrollWidth - track.clientWidth - 10) ? '0.5' : '1';
    }
}

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    // Add event listeners to service page buttons
    const prevServiceBtn = document.getElementById('prev-service-page');
    const nextServiceBtn = document.getElementById('next-service-page');
    const serviceTrack = document.getElementById('services-page-track');
    
    if (prevServiceBtn) {
        prevServiceBtn.addEventListener('click', () => scrollServicePageTrack(-1));
    }
    if (nextServiceBtn) {
        nextServiceBtn.addEventListener('click', () => scrollServicePageTrack(1));
    }
    if (serviceTrack) {
        serviceTrack.addEventListener('scroll', updateServicePageButtons);
        updateServicePageButtons(); // Initialize on load
    }
});

