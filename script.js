/* ==========================================================================
   NAVIGATION & MOBILE MENU
   ========================================================================== */

const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTopBtn = document.getElementById('back-to-top');

// Scroll handler for Navbar background change and Back to Top Button
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    if (window.scrollY > 500) {
        backToTopBtn.classList.add('active');
    } else {
        backToTopBtn.classList.remove('active');
    }

    highlightNavLink();
});

// Mobile menu toggle
mobileMenuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu on clicking any navigation link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    });
});

// Highlight Active Nav Link on Scroll
function highlightNavLink() {
    const scrollPosition = window.scrollY + 150; // offset for nav header height

    document.querySelectorAll('section').forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPosition >= top && scrollPosition < top + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

/* ==========================================================================
   THEME TOGGLE MECHANISM (DARK / LIGHT)
   ========================================================================== */

const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = themeToggleBtn.querySelector('i');

// Check local storage or system preference
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'light' || (!savedTheme && !prefersDark)) {
    document.body.classList.remove('dark-theme');
    document.body.classList.add('light-theme');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
} else {
    document.body.classList.remove('light-theme');
    document.body.classList.add('dark-theme');
    themeIcon.classList.remove('fa-sun');
    themeIcon.classList.add('fa-moon');
}

// Toggle logic
themeToggleBtn.addEventListener('click', () => {
    if (document.body.classList.contains('dark-theme')) {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        localStorage.setItem('theme', 'light');
    } else {
        document.body.classList.remove('light-theme');
        document.body.classList.add('dark-theme');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        localStorage.setItem('theme', 'dark');
    }
});

/* ==========================================================================
   TYPING ANIMATION (HERO SECTION)
   ========================================================================== */

const textElement = document.getElementById('typed-text');
const roles = ["Software Engineer", "Project Manager", "Mathematics Tutor"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeEffect() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        // Backspacing
        textElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
    } else {
        // Typing
        textElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 150;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        // Full word typed, pause before deleting
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        // Word cleared, move to next role
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
}

// Start typing animation once DOM loaded
document.addEventListener('DOMContentLoaded', () => {
    typeEffect();
});

/* ==========================================================================
   SKILLS GRID FILTER MECHANISM
   ========================================================================== */

function filterSkills(category) {
    // Update active tab button style
    const tabButtons = document.querySelectorAll('.skills-tabs .tab-btn');
    tabButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('onclick').includes(category)) {
            btn.classList.add('active');
        }
    });

    // Animate skill card visibility
    const cards = document.querySelectorAll('.skill-card');
    cards.forEach(card => {
        if (category === 'all' || card.classList.contains(category)) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(15px)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}

/* ==========================================================================
   EXPERIENCE TAB SWITCHING
   ========================================================================== */

const expTabButtons = document.querySelectorAll('.exp-tab-btn');
const expTabContents = document.querySelectorAll('.exp-tab-content');

expTabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active from all buttons & contents
        expTabButtons.forEach(b => b.classList.remove('active'));
        expTabContents.forEach(c => c.classList.remove('active'));

        // Add active to current elements
        btn.classList.add('active');
        const targetId = btn.getAttribute('data-tab');
        document.getElementById(targetId).classList.add('active');
    });
});

/* ==========================================================================
   INTERSECTION OBSERVER FOR SCROLL ANIMATIONS & COUNTERS
   ========================================================================== */

// Scroll Reveal
const revealElements = document.querySelectorAll('.scroll-reveal');
const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Stop observing after animate
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(el => revealObserver.observe(el));

// Number Counter Animation
const statNumbers = document.querySelectorAll('.stat-number');
let countersStarted = false;

function startCounters() {
    statNumbers.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current) + "+";
                setTimeout(updateCounter, 15);
            } else {
                counter.textContent = target + "+";
            }
        };
        updateCounter();
    });
}

const statsSection = document.querySelector('.stats-section');
const statsObserver = new IntersectionObserver((entries) => {
    const [entry] = entries;
    if (entry.isIntersecting && !countersStarted) {
        startCounters();
        countersStarted = true;
        statsObserver.unobserve(entry.target);
    }
}, {
    threshold: 0.5
});

if (statsSection) {
    statsObserver.observe(statsSection);
}

/* ==========================================================================
   CONTACT FORM SUBMISSION LOGIC
   ========================================================================== */

function handleContactSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const subject = document.getElementById('contact-subject').value;
    const message = document.getElementById('contact-message').value;

    if (!name || !email || !subject || !message) {
        alert("Please fill in all details!");
        return;
    }

    // Modern styled confirmation alert
    const formPanel = document.querySelector('.contact-form-panel');
    const originalContent = formPanel.innerHTML;

    formPanel.innerHTML = `
        <div style="text-align: center; padding: 40px 20px; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%;">
            <div style="width: 70px; height: 70px; border-radius: 50%; background: rgba(0, 242, 254, 0.1); border: 2px solid var(--accent-primary); display: flex; align-items: center; justify-content: center; margin-bottom: 24px; font-size: 2rem; color: var(--accent-primary); animation: pulse 2s infinite;">
                <i class="fa-solid fa-check"></i>
            </div>
            <h3 style="font-family: var(--font-heading); font-size: 1.6rem; margin-bottom: 12px;">Message Sent!</h3>
            <p style="color: var(--text-secondary); max-width: 350px; margin-bottom: 24px; font-size: 0.95rem;">Thank you, <strong>${name}</strong>. Your message regarding "${subject}" has been successfully simulation-sent. I will respond to you at <strong>${email}</strong> shortly.</p>
            <button onclick="resetContactForm()" class="btn btn-secondary" style="font-size: 0.85rem; padding: 8px 20px;">Send another message</button>
        </div>
    `;
}

function resetContactForm() {
    const formPanel = document.querySelector('.contact-form-panel');
    formPanel.innerHTML = `
        <form id="contact-form" onsubmit="handleContactSubmit(event)">
            <div class="form-row">
                <div class="form-group">
                    <input type="text" id="contact-name" required placeholder=" ">
                    <label for="contact-name">Your Name</label>
                </div>
                <div class="form-group">
                    <input type="email" id="contact-email" required placeholder=" ">
                    <label for="contact-email">Your Email</label>
                </div>
            </div>
            <div class="form-group">
                <input type="text" id="contact-subject" required placeholder=" ">
                <label for="contact-subject">Subject</label>
            </div>
            <div class="form-group">
                <textarea id="contact-message" rows="5" required placeholder=" "></textarea>
                <label for="contact-message">Message</label>
            </div>
            <button type="submit" class="btn btn-primary btn-block">Send Message <i class="fa-solid fa-paper-plane"></i></button>
        </form>
    `;
}
window.resetContactForm = resetContactForm;
window.filterSkills = filterSkills;
