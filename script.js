// ============================================
// TAXERRA PROPERTY - VANILLA JAVASCRIPT
// ============================================

// ============ MOBILE MENU TOGGLE ============
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navbar = document.querySelector('.navbar');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navbar.classList.toggle('active');
    });

    // Close menu when a link is clicked
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('active');
        });
    });
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-content')) {
        navbar?.classList.remove('active');
    }
});

// ============ STICKY NAVBAR ============
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar?.classList.add('active');
    } else {
        navbar?.classList.remove('active');
    }
});

// ============ SMOOTH SCROLL ============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============ SCROLL ANIMATIONS ============
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.remove('fade-in-up');
            entry.target.offsetHeight; // Trigger reflow
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe fade-in-up elements
document.querySelectorAll('.fade-in-up').forEach(el => {
    observer.observe(el);
});

// ============ ANIMATED COUNTER ============
const animateCounter = (element, target) => {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 30);
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counterElements = entry.target.querySelectorAll('.stat-number');
            counterElements.forEach(element => {
                const target = parseInt(element.getAttribute('data-target'));
                animateCounter(element, target);
            });
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    counterObserver.observe(statsSection);
}

// ============ FAQ TOGGLE ============
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
        question.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            // Toggle current item
            item.classList.toggle('active');
        });
    }
});

// ============ CONTACT FORM VALIDATION & SUBMISSION ============
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    // Form validation
    const validateForm = (form) => {
        let isValid = true;
        const formGroups = form.querySelectorAll('.form-group');

        formGroups.forEach(group => {
            const input = group.querySelector('input, select, textarea');
            const errorMessage = group.querySelector('.error-message');

            if (!input) return;

            let error = '';

            if (input.type === 'checkbox') {
                if (!input.checked) {
                    error = 'Please accept the terms and conditions';
                }
            } else if (input.value.trim() === '') {
                error = 'This field is required';
            } else if (input.type === 'email' && !isValidEmail(input.value)) {
                error = 'Please enter a valid email address';
            } else if (input.name === 'phone' && !isValidPhone(input.value)) {
                error = 'Please enter a valid phone number';
            }

            if (error) {
                group.classList.add('error');
                if (errorMessage) {
                    errorMessage.textContent = error;
                }
                isValid = false;
            } else {
                group.classList.remove('error');
                if (errorMessage) {
                    errorMessage.textContent = '';
                }
            }
        });

        return isValid;
    };

    const isValidEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const isValidPhone = (phone) => {
        const phoneRegex = /^[\d\s+\-()]{10,}$/;
        return phoneRegex.test(phone);
    };

    // Form submission
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formMessage = document.getElementById('formMessage');

        if (validateForm(contactForm)) {
            // Simulate form submission (in real scenario, this would send to a server)
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            setTimeout(() => {
                // Success message
                formMessage.textContent = '✓ Thank you! We will contact you soon.';
                formMessage.classList.remove('error');
                formMessage.classList.add('success');

                // Reset form
                contactForm.reset();

                // Remove message after 5 seconds
                setTimeout(() => {
                    formMessage.classList.remove('success');
                    formMessage.textContent = '';
                }, 5000);

                // Restore button
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;

                // Log form data (in production, this would be sent to a server)
                const formData = new FormData(contactForm);
                console.log('Form submitted with data:', Object.fromEntries(formData));
            }, 1500);
        } else {
            // Error message
            formMessage.textContent = '✕ Please fix the errors above';
            formMessage.classList.remove('success');
            formMessage.classList.add('error');
        }
    });

    // Real-time validation on input
    contactForm.querySelectorAll('input, select, textarea').forEach(input => {
        input.addEventListener('blur', () => {
            const formGroup = input.closest('.form-group');
            const errorMessage = formGroup.querySelector('.error-message');
            let error = '';

            if (input.type === 'checkbox') {
                if (!input.checked) {
                    error = 'Please accept the terms and conditions';
                }
            } else if (input.value.trim() === '') {
                error = 'This field is required';
            } else if (input.type === 'email' && !isValidEmail(input.value)) {
                error = 'Please enter a valid email address';
            } else if (input.name === 'phone' && !isValidPhone(input.value)) {
                error = 'Please enter a valid phone number';
            }

            if (error) {
                formGroup.classList.add('error');
                if (errorMessage) {
                    errorMessage.textContent = error;
                }
            } else {
                formGroup.classList.remove('error');
                if (errorMessage) {
                    errorMessage.textContent = '';
                }
            }
        });

        input.addEventListener('focus', () => {
            input.closest('.form-group').classList.remove('error');
        });
    });
}

// ============ ACTIVE NAV LINK ============
const setActiveNavLink = () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
};

setActiveNavLink();

// ============ SMOOTH PAGE LOAD ANIMATION ============
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ============ SCROLL TO TOP BUTTON (Optional) ============
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #00b4a6, #00d4c4);
    border: none;
    border-radius: 50%;
    color: white;
    font-size: 1.2rem;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    box-shadow: 0 5px 20px rgba(0, 180, 166, 0.4);
    z-index: 998;
    transition: all 0.3s ease;
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.style.display = 'flex';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollTopBtn.addEventListener('mouseenter', () => {
    scrollTopBtn.style.transform = 'scale(1.1)';
});

scrollTopBtn.addEventListener('mouseleave', () => {
    scrollTopBtn.style.transform = 'scale(1)';
});

// ============ LAZY LOADING FOR IMAGES ============
if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.src = entry.target.getAttribute('data-src');
                entry.target.removeAttribute('data-src');
                imageObserver.unobserve(entry.target);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));
}

// ============ PERFORMANCE OPTIMIZATION ============
// Debounce function for resize and scroll events
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Throttle function
const throttle = (func, interval) => {
    let lastCall = Date.now();
    return function (...args) {
        const now = Date.now();
        if (now - lastCall >= interval) {
            lastCall = now;
            func(...args);
        }
    };
};

// ============ CONSOLE LOG WELCOME MESSAGE ============
console.log('%cTaxerra Property', 'font-size: 20px; font-weight: bold; color: #00b4a6;');
console.log('%cModern, Responsive, Professional Website', 'font-size: 14px; color: #1a2a4e;');
console.log('%cBuilt with HTML5, CSS3, and Vanilla JavaScript', 'font-size: 12px; color: #666;');

// ============ ACCESSIBILITY IMPROVEMENTS ============
// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    // Skip to main content with Alt+S
    if (e.altKey && e.code === 'KeyS') {
        const mainContent = document.querySelector('section');
        if (mainContent) {
            mainContent.focus();
            mainContent.scrollIntoView({ behavior: 'smooth' });
        }
    }

    // Close mobile menu with Escape
    if (e.key === 'Escape') {
        navbar?.classList.remove('active');
    }
});

// ============ UTILITY FUNCTIONS ============

// Format currency
const formatCurrency = (amount, currency = 'INR') => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: currency,
    }).format(amount);
};

// Format phone number
const formatPhoneNumber = (phone) => {
    const cleaned = phone.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{2})(\d{5})(\d{5})$/);
    if (match) {
        return `+${match[1]} ${match[2]}-${match[3]}`;
    }
    return phone;
};

// Generate unique ID
const generateId = () => {
    return '_' + Math.random().toString(36).substr(2, 9);
};

// ============ INITIALIZATION ============
// Run initialization on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('Page loaded and ready!');

    // Add any additional initialization code here
    // For example, load data from API, initialize plugins, etc.
});

// ============ ERROR HANDLING ============
window.addEventListener('error', (e) => {
    console.error('Error:', e.error);
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled rejection:', e.reason);
});
