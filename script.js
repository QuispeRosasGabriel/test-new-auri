// ===== UTILITIES =====
function $(selector) {
    return document.querySelector(selector);
}

function $$(selector) {
    return document.querySelectorAll(selector);
}

// ===== HEADER SCROLL EFFECT =====
const header = $('#header');
const navToggle = $('#navToggle');
const navMenu = $('#navMenu');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ===== MOBILE MENU TOGGLE =====
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Close menu when clicking nav links
$$('.nav-link, .nav-cta').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ===== SMOOTH SCROLL =====
$$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = $(this.getAttribute('href'));
        if (target) {
            const headerHeight = header.offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== HERO SLIDER =====
class HeroSlider {
    constructor() {
        this.slides = $$('.hero-slide');
        this.indicators = $$('.hero-indicator');
        this.prevBtn = $('.hero-prev');
        this.nextBtn = $('.hero-next');
        this.currentIndex = 0;
        this.autoplayInterval = null;
        this.autoplayDelay = 6000;

        this.init();
    }

    init() {
        // Button events
        this.prevBtn.addEventListener('click', () => this.prev());
        this.nextBtn.addEventListener('click', () => this.next());

        // Indicator events
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index));
        });

        // Start autoplay
        this.startAutoplay();

        // Pause on hover
        $('.hero').addEventListener('mouseenter', () => this.stopAutoplay());
        $('.hero').addEventListener('mouseleave', () => this.startAutoplay());
    }

    goToSlide(index) {
        // Remove active class from current slide
        this.slides[this.currentIndex].classList.remove('active');
        this.indicators[this.currentIndex].classList.remove('active');

        // Update index
        this.currentIndex = index;

        // Add active class to new slide
        this.slides[this.currentIndex].classList.add('active');
        this.indicators[this.currentIndex].classList.add('active');

        // Reset autoplay
        this.resetAutoplay();
    }

    next() {
        const nextIndex = (this.currentIndex + 1) % this.slides.length;
        this.goToSlide(nextIndex);
    }

    prev() {
        const prevIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        this.goToSlide(prevIndex);
    }

    startAutoplay() {
        this.autoplayInterval = setInterval(() => this.next(), this.autoplayDelay);
    }

    stopAutoplay() {
        if (this.autoplayInterval) {
            clearInterval(this.autoplayInterval);
            this.autoplayInterval = null;
        }
    }

    resetAutoplay() {
        this.stopAutoplay();
        this.startAutoplay();
    }
}

// Initialize hero slider
const heroSlider = new HeroSlider();

// ===== PROJECTS SLIDER =====
class ProjectsSlider {
    constructor() {
        this.slides = $$('.project-slide');
        this.dots = $$('.project-dot');
        this.prevBtn = $('.project-prev');
        this.nextBtn = $('.project-next');
        this.currentIndex = 0;

        this.init();
    }

    init() {
        // Show first slide
        this.slides[0].classList.add('active');

        // Button events
        this.prevBtn.addEventListener('click', () => this.prev());
        this.nextBtn.addEventListener('click', () => this.next());

        // Dot events
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prev();
            if (e.key === 'ArrowRight') this.next();
        });
    }

    goToSlide(index) {
        // Remove active class
        this.slides[this.currentIndex].classList.remove('active');
        this.dots[this.currentIndex].classList.remove('active');

        // Update index
        this.currentIndex = index;

        // Add active class
        this.slides[this.currentIndex].classList.add('active');
        this.dots[this.currentIndex].classList.add('active');
    }

    next() {
        const nextIndex = (this.currentIndex + 1) % this.slides.length;
        this.goToSlide(nextIndex);
    }

    prev() {
        const prevIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        this.goToSlide(prevIndex);
    }
}

// Initialize projects slider
const projectsSlider = new ProjectsSlider();

// ===== TESTIMONIALS SLIDER =====
class TestimonialsSlider {
    constructor() {
        this.slides = $$('.testimonial-slide');
        this.dots = $$('.testimonial-dot');
        this.currentIndex = 0;
        this.autoplayInterval = null;
        this.autoplayDelay = 5000;

        this.init();
    }

    init() {
        // Dot events
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });

        // Start autoplay
        this.startAutoplay();

        // Pause on hover
        $('.testimonials-slider').addEventListener('mouseenter', () => this.stopAutoplay());
        $('.testimonials-slider').addEventListener('mouseleave', () => this.startAutoplay());
    }

    goToSlide(index) {
        // Remove active class
        this.slides[this.currentIndex].classList.remove('active');
        this.dots[this.currentIndex].classList.remove('active');

        // Update index
        this.currentIndex = index;

        // Add active class
        this.slides[this.currentIndex].classList.add('active');
        this.dots[this.currentIndex].classList.add('active');

        // Reset autoplay
        this.resetAutoplay();
    }

    next() {
        const nextIndex = (this.currentIndex + 1) % this.slides.length;
        this.goToSlide(nextIndex);
    }

    startAutoplay() {
        this.autoplayInterval = setInterval(() => this.next(), this.autoplayDelay);
    }

    stopAutoplay() {
        if (this.autoplayInterval) {
            clearInterval(this.autoplayInterval);
            this.autoplayInterval = null;
        }
    }

    resetAutoplay() {
        this.stopAutoplay();
        this.startAutoplay();
    }
}

// Initialize testimonials slider
const testimonialsSlider = new TestimonialsSlider();

// ===== SCROLL REVEAL ANIMATIONS =====
const revealElements = $$('.reveal-fade, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ===== BACK TO TOP BUTTON =====
const backToTop = $('#backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== CONTACT FORM HANDLING =====
const contactForm = $('#contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form data
    const formData = new FormData(contactForm);
    const data = {
        name: $('#name').value,
        email: $('#email').value,
        phone: $('#phone').value,
        project: $('#project').value,
        message: $('#message').value
    };

    // Show loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Enviando...</span>';
    submitBtn.disabled = true;

    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        // Show success message
        alert('¡Gracias por tu consulta! Nos pondremos en contacto contigo pronto.');

        // Reset form
        contactForm.reset();

        // Restore button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        // In a real scenario, you would send data to a server:
        // fetch('/api/contact', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(data)
        // })
        // .then(response => response.json())
        // .then(result => {
        //     alert('¡Gracias por tu consulta!');
        //     contactForm.reset();
        // })
        // .catch(error => {
        //     alert('Error al enviar. Por favor intenta de nuevo.');
        // });
    }, 1500);
});

// ===== LAZY LOADING FOR IMAGES =====
const lazyImages = $$('img[data-src]');

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
        }
    });
});

lazyImages.forEach(img => imageObserver.observe(img));

// ===== GALLERY LIGHTBOX (Optional Enhancement) =====
const galleryItems = $$('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const src = img.src;

        // Create lightbox
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-overlay"></div>
            <div class="lightbox-content">
                <button class="lightbox-close">&times;</button>
                <img src="${src}" alt="Galería">
            </div>
        `;

        // Add styles
        lightbox.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        `;

        const overlay = lightbox.querySelector('.lightbox-overlay');
        overlay.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.95);
        `;

        const content = lightbox.querySelector('.lightbox-content');
        content.style.cssText = `
            position: relative;
            z-index: 1;
            max-width: 1200px;
            width: 100%;
        `;

        const closeBtn = lightbox.querySelector('.lightbox-close');
        closeBtn.style.cssText = `
            position: absolute;
            top: -40px;
            right: 0;
            width: 40px;
            height: 40px;
            background: none;
            border: none;
            color: white;
            font-size: 40px;
            cursor: pointer;
            line-height: 1;
        `;

        const lightboxImg = lightbox.querySelector('img');
        lightboxImg.style.cssText = `
            width: 100%;
            height: auto;
            border-radius: 8px;
        `;

        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';

        // Animate in
        setTimeout(() => {
            lightbox.style.opacity = '1';
        }, 10);

        // Close handlers
        const closeLightbox = () => {
            lightbox.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(lightbox);
                document.body.style.overflow = '';
            }, 300);
        };

        closeBtn.addEventListener('click', closeLightbox);
        overlay.addEventListener('click', closeLightbox);

        document.addEventListener('keydown', function escHandler(e) {
            if (e.key === 'Escape') {
                closeLightbox();
                document.removeEventListener('keydown', escHandler);
            }
        });
    });
});

// ===== WHATSAPP TRACKING (Optional) =====
const whatsappBtn = $('.whatsapp-float');

whatsappBtn.addEventListener('click', () => {
    // Track WhatsApp click event
    console.log('WhatsApp button clicked');

    // You can add analytics tracking here:
    // gtag('event', 'click', { event_category: 'WhatsApp', event_label: 'Float Button' });
});

// ===== PERFORMANCE OPTIMIZATION =====
// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimize scroll event handlers
const optimizedScroll = debounce(() => {
    // Any additional scroll-based logic can go here
}, 100);

window.addEventListener('scroll', optimizedScroll);

// ===== PRELOAD CRITICAL IMAGES =====
const criticalImages = [
    'https://auriaconstructora.com/wp-content/uploads/2025/09/fisher-one-3-scaled-e1758844187892.jpg',
    'https://auriaconstructora.com/wp-content/uploads/2025/08/Casuarianas.jpg',
    'https://auriaconstructora.com/wp-content/uploads/2025/09/paderesky-e1758860987177-767x1024.jpg'
];

function preloadImages(urls) {
    urls.forEach(url => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = url;
        document.head.appendChild(link);
    });
}

// Preload on page load
if ('requestIdleCallback' in window) {
    requestIdleCallback(() => preloadImages(criticalImages));
} else {
    setTimeout(() => preloadImages(criticalImages), 1);
}

// ===== ANALYTICS & SEO HELPERS =====
// Track page engagement
let startTime = Date.now();

window.addEventListener('beforeunload', () => {
    const timeSpent = Math.round((Date.now() - startTime) / 1000);
    console.log(`Time spent on page: ${timeSpent} seconds`);

    // You can send this to analytics:
    // gtag('event', 'timing_complete', { name: 'page_engagement', value: timeSpent });
});

// Track section views
const sections = $$('section[id]');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            console.log(`Section viewed: ${sectionId}`);

            // You can send this to analytics:
            // gtag('event', 'section_view', { section_name: sectionId });
        }
    });
}, {
    threshold: 0.5
});

sections.forEach(section => sectionObserver.observe(section));

// ===== CONSOLE EASTER EGG =====
console.log('%c¡Hola Developer! 👋', 'font-size: 20px; font-weight: bold; color: #d9b459;');
console.log('%c¿Buscando unirse a nuestro equipo? Envíanos tu CV a: jobs@auriaconstructora.com', 'font-size: 14px; color: #0c1c2d;');

// ===== INITIALIZATION MESSAGE =====
console.log('✓ Auria Constructora Website Loaded Successfully');
console.log('✓ Hero Slider Initialized');
console.log('✓ Projects Slider Initialized');
console.log('✓ Testimonials Slider Initialized');
console.log('✓ Scroll Animations Ready');
console.log('✓ All Systems Operational');
