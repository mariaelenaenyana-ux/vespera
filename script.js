// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);


window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
        initAnimations();
    }, 1500);
});

// Custom Cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;
    
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;
    
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Hover effect for cursor
const interactiveElements = document.querySelectorAll('a, button, .card-3d, .img-zoom');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

// Navigation scroll behavior
let lastScroll = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        if (currentScroll > lastScroll) {
            navbar.classList.add('nav-hidden');
            navbar.classList.remove('nav-visible');
        } else {
            navbar.classList.remove('nav-hidden');
            navbar.classList.add('nav-visible');
        }
    } else {
        navbar.classList.add('nav-hidden');
        navbar.classList.remove('nav-visible');
    }
    
    lastScroll = currentScroll;
});

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
});

// Initialize Animations
function initAnimations() {
    // Hero animations
    gsap.to('#hero-title', {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.2
    });
    
    gsap.to('#hero-subtitle', {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.4
    });
    
    gsap.to('#hero-desc', {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.6
    });
    
    gsap.to('#hero-cta', {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: "back.out(1.7)",
        delay: 0.8
    });

    // Parallax effect for hero image
    gsap.to('.parallax-layer img', {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
            trigger: "header",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // Section reveal animations
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        ScrollTrigger.create({
            trigger: section,
            start: "top 80%",
            onEnter: () => section.classList.add('visible'),
            once: true
        });
    });

    // Stagger animations for cards
    gsap.from('.card-3d', {
        scrollTrigger: {
            trigger: '#rooms',
            start: "top 70%"
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
    });

    // Amenities animation
    gsap.from('#amenities .grid > div', {
        scrollTrigger: {
            trigger: '#amenities',
            start: "top 70%"
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out"
    });
}

// Room Selection
function selectRoom(type) {
    const select = document.getElementById('room-select');
    select.value = type;
    scrollToBooking();
    
    // Highlight effect
    select.style.backgroundColor = '#E07A5F20';
    setTimeout(() => {
        select.style.backgroundColor = '';
    }, 1000);
}

// Scroll to Booking
function scrollToBooking() {
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

// Handle Booking Form
function handleBooking(e) {
    e.preventDefault();
    const form = document.getElementById('booking-form');
    const success = document.getElementById('booking-success');
    
    form.style.display = 'none';
    success.classList.remove('hidden');
    
    // Confetti effect (simple CSS animation)
    createConfetti();
}

function resetForm() {
    const form = document.getElementById('booking-form');
    const success = document.getElementById('booking-success');
    
    form.reset();
    form.style.display = 'block';
    success.classList.add('hidden');
}

// Simple confetti effect
function createConfetti() {
    const colors = ['#E07A5F', '#2C5F6F', '#F5F1E8', '#4A8FA3'];
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';
        document.body.appendChild(confetti);
        
        gsap.to(confetti, {
            y: window.innerHeight + 20,
            x: (Math.random() - 0.5) * 200,
            rotation: Math.random() * 360,
            duration: 2 + Math.random() * 2,
            ease: "power1.out",
            onComplete: () => confetti.remove()
        });
    }
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
