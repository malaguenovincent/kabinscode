// ==========================================
// NAVIGATION
// ==========================================

function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            document.getElementById('navMenu').classList.remove('active');
        }
    });
});

// ==========================================
// TYPING ANIMATION
// ==========================================

const typingText = document.querySelector('.typing-text');
const words = ['Modern Web Design', 'Interactive Web Development', 'Intuitive UI/UX', 'Digital Arts'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentWord.length) {
        setTimeout(() => isDeleting = true, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    const typingSpeed = isDeleting ? 50 : 100;
    setTimeout(type, typingSpeed);
}

setTimeout(type, 1000);

// ==========================================
// PARTICLES.JS
// ==========================================

particlesJS('particles-js', {
    particles: {
        number: { 
            value: 80, 
            density: { enable: true, value_area: 800 } 
        },
        color: { value: '#1a3a5c' },
        shape: { type: 'circle' },
        opacity: { value: 0.5, random: false },
        size: { value: 3, random: true },
        line_linked: {
            enable: true,
            distance: 150,
            color: '#1a3a5c',
            opacity: 0.4,
            width: 1
        },
        move: {
            enable: true,
            speed: 2,
            direction: 'none',
            random: false,
            straight: false,
            out_mode: 'out',
            bounce: false
        }
    },
    interactivity: {
        detect_on: 'canvas',
        events: {
            onhover: { enable: true, mode: 'repulse' },
            onclick: { enable: true, mode: 'push' },
            resize: true
        }
    },
    retina_detect: true
});

// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================

ScrollReveal().reveal('.hero-content', {
    origin: 'left',
    distance: '80px',
    duration: 1000,
    delay: 200,
    easing: 'ease-in-out',
    reset: true
});

ScrollReveal().reveal('.hero-image-container', {
    origin: 'right',
    distance: '80px',
    duration: 1000,
    delay: 400,
    easing: 'ease-in-out',
    reset: true
});

ScrollReveal().reveal('.section', {
    origin: 'bottom',
    distance: '60px',
    duration: 800,
    delay: 200,
    interval: 200,
    easing: 'ease-in-out',
    reset: true
});

ScrollReveal().reveal('.skill-item', {
    origin: 'bottom',
    distance: '40px',
    duration: 600,
    delay: 100,
    interval: 150,
    easing: 'ease-in-out',
    reset: true
});

ScrollReveal().reveal('.project-card', {
    origin: 'bottom',
    distance: '50px',
    duration: 700,
    delay: 200,
    interval: 200,
    easing: 'ease-in-out',
    scale: 0.9,
    reset: true
});

ScrollReveal().reveal('.cert-card', {
    origin: 'left',
    distance: '50px',
    duration: 700,
    delay: 150,
    interval: 150,
    easing: 'ease-in-out',
    reset: true
});

ScrollReveal().reveal('.education-item', {
    origin: 'right',
    distance: '50px',
    duration: 700,
    delay: 200,
    interval: 200,
    easing: 'ease-in-out',
    reset: true
});

// ==========================================
// NAVIGATION HIDE/SHOW ON SCROLL
// ==========================================

let lastScrollTop = 0;
const nav = document.querySelector('nav');
const navHeight = nav.offsetHeight;

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > navHeight) {
        nav.classList.add('nav-hidden');
    } else {
        nav.classList.remove('nav-hidden');
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// Show nav when mouse is near the top
document.addEventListener('mousemove', function(e) {
    if (e.clientY < 100) {
        nav.classList.remove('nav-hidden');
    }
});

nav.addEventListener('mouseenter', function() {
    nav.classList.remove('nav-hidden');
});

// ==========================================
// ABOUT SECTION SHRINK EFFECT - MOBILE FIX
// Replace the existing about section code in script.js with this
// ==========================================

const aboutSection = document.querySelector('.about');

// Only enable shrink effect on desktop (width > 768px)
function initAboutSectionEffect() {
    if (window.innerWidth > 768) {
        const aboutObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    aboutSection.classList.remove('shrink');
                } else if (entry.boundingClientRect.top < 0) {
                    aboutSection.classList.add('shrink');
                }
            });
        }, {
            threshold: [0, 0.1],
            rootMargin: '-80px 0px 0px 0px'
        });

        aboutObserver.observe(aboutSection);

        aboutSection.addEventListener('mouseenter', function() {
            this.classList.remove('shrink');
        });

        aboutSection.addEventListener('mouseleave', function() {
            const rect = this.getBoundingClientRect();
            if (rect.top < 0) {
                this.classList.add('shrink');
            }
        });
    } else {
        // Remove shrink class on mobile
        aboutSection.classList.remove('shrink');
    }
}

// Initialize on load
initAboutSectionEffect();

// Re-initialize on window resize
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        // Remove all event listeners by cloning the element
        const newAboutSection = aboutSection.cloneNode(true);
        aboutSection.parentNode.replaceChild(newAboutSection, aboutSection);
        
        // Re-initialize
        initAboutSectionEffect();
    }, 250);
});

// ==========================================
// CERTIFICATIONS SEE MORE/LESS
// ==========================================

document.addEventListener("DOMContentLoaded", function() {
    const btn = document.getElementById("seeMoreBtn");
    const more = document.getElementById("more-certs");

    btn.addEventListener("click", function() {
        more.classList.toggle("show");
        btn.textContent = more.classList.contains("show") ? "See less..." : "See more...";
    });
});

// ==========================================
// CUSTOM TOAST NOTIFICATION SYSTEM
// ==========================================

// Create toast notification function
function showToast(message, type = 'success') {
    // Create toast container if it doesn't exist
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
    }
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    // Set icon based on type
    const icon = type === 'success' 
        ? '<i class="fas fa-check-circle"></i>' 
        : '<i class="fas fa-exclamation-circle"></i>';
    
    toast.innerHTML = `
        ${icon}
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add toast to container
    toastContainer.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 5000);
}

// ==========================================
// CONTACT FORM SUBMISSION
// ==========================================

document.querySelector('.contact-right form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const form = this;
    const formData = new FormData(form);
    const submitBtn = form.querySelector('.send-btn');
    
    // Disable button and show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    
    fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => {
        if (response.ok) {
            form.reset();
            showToast('Message sent successfully! I\'ll get back to you soon. 🎉', 'success');
        } else {
            showToast('Oops! There was a problem submitting your form. Please try again.', 'error');
        }
    })
    .catch(error => {
        showToast('Network error! Please check your connection and try again.', 'error');
    })
    .finally(() => {
        // Reset button
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    });
});

// ==========================================
// DARK MODE TOGGLE
// ==========================================

// Create Theme Toggle Button
const themeToggle = document.createElement('button');
themeToggle.className = 'theme-toggle';
themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
themeToggle.setAttribute('aria-label', 'Toggle dark mode');
document.body.appendChild(themeToggle);

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', currentTheme);
updateToggleIcon(currentTheme);

// Prevent transition flash on page load
document.body.classList.add('no-transition');
setTimeout(() => {
    document.body.classList.remove('no-transition');
}, 100);

// Toggle theme on button click
themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateToggleIcon(next);
});

function updateToggleIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}
