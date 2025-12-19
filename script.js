// Modern JavaScript for DIG Components Website
// Utilizing ES6+ features for optimal performance and user experience

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initLanguageToggle(); // Initialize language toggle first
    initNavbar();
    initSmoothScrolling();
    initAnimationObserver();
    initCounterAnimations();
    initFormHandling();
    initMobileMenu();
    initParallaxEffects();
    initTypingEffect();
    initCursorEffects();
    
    // Ensure hero text is immediately visible
    ensureHeroTextVisible();
});

// Language Toggle Functionality
function initLanguageToggle() {
    const langToggle = document.getElementById('lang-toggle');
    const langText = document.querySelector('.lang-text');
    
    // Get saved language preference or default to Portuguese
    let currentLang = localStorage.getItem('language') || 'pt';
    
    // Set initial language
    setLanguage(currentLang);
    
    // Toggle language on button click
    if (langToggle) {
        langToggle.addEventListener('click', function() {
            currentLang = currentLang === 'pt' ? 'en' : 'pt';
            setLanguage(currentLang);
            localStorage.setItem('language', currentLang);
        });
    }
}

function setLanguage(lang) {
    // Update HTML lang attribute
    document.documentElement.lang = lang;
    
    // Update language toggle button text
    const langText = document.querySelector('.lang-text');
    if (langText) {
        langText.textContent = lang === 'pt' ? 'PT' : 'EN';
    }
    
    // Get all elements with translation attributes
    const elementsWithData = document.querySelectorAll('[data-pt], [data-en]');
    
    elementsWithData.forEach(element => {
        const ptText = element.getAttribute('data-pt');
        const enText = element.getAttribute('data-en');
        
        if (ptText && enText) {
            element.textContent = lang === 'pt' ? ptText : enText;
        } else if (ptText) {
            // For elements that only have Portuguese text
            if (lang === 'en' && !enText) {
                // Keep Portuguese if no English translation
                element.textContent = ptText;
            } else {
                element.textContent = lang === 'pt' ? ptText : (enText || ptText);
            }
        }
    });
    
    // Handle placeholder attributes for form inputs
    const inputsWithPlaceholder = document.querySelectorAll('[data-placeholder-pt], [data-placeholder-en]');
    inputsWithPlaceholder.forEach(input => {
        const ptPlaceholder = input.getAttribute('data-placeholder-pt');
        const enPlaceholder = input.getAttribute('data-placeholder-en');
        
        if (ptPlaceholder && enPlaceholder) {
            input.placeholder = lang === 'pt' ? ptPlaceholder : enPlaceholder;
        }
    });
    
    // Handle select options
    const selectOptions = document.querySelectorAll('option[data-pt], option[data-en]');
    selectOptions.forEach(option => {
        const ptText = option.getAttribute('data-pt');
        const enText = option.getAttribute('data-en');
        
        if (ptText && enText) {
            option.textContent = lang === 'pt' ? ptText : enText;
        }
    });
    
    // Handle brand name
    const brandName = document.querySelector('.brand-name');
    if (brandName) {
        const ptBrand = brandName.getAttribute('data-pt');
        const enBrand = brandName.getAttribute('data-en');
        if (ptBrand && enBrand) {
            brandName.textContent = lang === 'pt' ? ptBrand : enBrand;
        }
    }
    
    // Handle footer links with translation attributes
    const footerLinks = document.querySelectorAll('.footer-section a[data-pt], .footer-section a[data-en]');
    footerLinks.forEach(link => {
        const ptText = link.getAttribute('data-pt');
        const enText = link.getAttribute('data-en');
        
        if (ptText && enText) {
            link.textContent = lang === 'pt' ? ptText : enText;
        }
    });
    
    // Handle footer section headings
    const footerHeadings = document.querySelectorAll('.footer-section h4[data-pt], .footer-section h4[data-en]');
    footerHeadings.forEach(heading => {
        const ptText = heading.getAttribute('data-pt');
        const enText = heading.getAttribute('data-en');
        
        if (ptText && enText) {
            heading.textContent = lang === 'pt' ? ptText : enText;
        }
    });
    
    // Handle WhatsApp tooltip
    const whatsappTooltip = document.querySelectorAll('.whatsapp-tooltip [data-pt], .whatsapp-tooltip [data-en]');
    whatsappTooltip.forEach(element => {
        const ptText = element.getAttribute('data-pt');
        const enText = element.getAttribute('data-en');
        
        if (ptText && enText) {
            element.textContent = lang === 'pt' ? ptText : enText;
        }
    });
}

// Function to ensure hero text is always visible
function ensureHeroTextVisible() {
    const heroTitle = document.querySelector('.hero-title');
    const heroDescription = document.querySelector('.hero-description');
    const heroButtons = document.querySelector('.hero-buttons');
    
    if (heroTitle) {
        heroTitle.style.cssText = 'opacity: 1 !important; transform: translateY(0) !important; visibility: visible !important; display: block !important;';
        
        // Make all child elements visible
        const titleElements = heroTitle.querySelectorAll('*');
        titleElements.forEach(el => {
            el.style.cssText = 'opacity: 1 !important; visibility: visible !important; display: inline !important;';
        });
    }
    
    if (heroDescription) {
        heroDescription.style.cssText = 'opacity: 1 !important; transform: translateY(0) !important; visibility: visible !important; display: block !important;';
    }
    
    if (heroButtons) {
        heroButtons.style.cssText = 'opacity: 1 !important; transform: translateY(0) !important; visibility: visible !important; display: flex !important;';
    }
}

// Navbar functionality with scroll effects
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add/remove scrolled class for styling
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Auto-hide navbar on scroll down (optional enhancement)
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        lastScrollTop = scrollTop;
    });
    
    // Active link highlighting
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', function() {
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navMenu = document.getElementById('nav-menu');
                const navToggle = document.getElementById('nav-toggle');
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    });
}

// Intersection Observer for animations
function initAnimationObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
                
                // Special handling for staggered animations
                if (entry.target.hasAttribute('data-aos-delay')) {
                    const delay = parseInt(entry.target.getAttribute('data-aos-delay'));
                    setTimeout(() => {
                        entry.target.style.transform = 'translateY(0)';
                        entry.target.style.opacity = '1';
                    }, delay);
                } else {
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.style.opacity = '1';
                }
            }
        });
    }, observerOptions);
    
    // Observe all elements with data-aos attributes
    const animatedElements = document.querySelectorAll('[data-aos]');
    animatedElements.forEach(el => observer.observe(el));
    
    // Also observe cards for hover effects
    const cards = document.querySelectorAll('.tech-card, .service-card, .about-card, .contact-card');
    cards.forEach(card => observer.observe(card));
}

// Counter animations for statistics
function initCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number');
    const counterOptions = {
        threshold: 0.7
    };
    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 2000; // 2 seconds
                const step = target / (duration / 16); // 60fps
                let current = 0;
                
                const updateCounter = () => {
                    current += step;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };
                
                updateCounter();
                counterObserver.unobserve(counter);
            }
        });
    }, counterOptions);
    
    counters.forEach(counter => counterObserver.observe(counter));
}

// Form handling with validation
function initFormHandling() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            // Basic validation
            if (validateForm(data)) {
                // Show loading state
                const submitBtn = this.querySelector('.form-btn');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
                submitBtn.disabled = true;
                
                // Simulate form submission (replace with actual API call)
                setTimeout(() => {
                    showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
                    contactForm.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            }
        });
        
        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    validateField(this);
                }
            });
        });
    }
}

// Form validation functions
function validateForm(data) {
    let isValid = true;
    
    // Name validation
    if (!data.name || data.name.trim().length < 2) {
        showFieldError('name', 'Nome deve ter pelo menos 2 caracteres');
        isValid = false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        showFieldError('email', 'Email inválido');
        isValid = false;
    }
    
    // Service selection
    if (!data.service) {
        showFieldError('service', 'Selecione um serviço');
        isValid = false;
    }
    
    // Message validation
    if (!data.message || data.message.trim().length < 10) {
        showFieldError('message', 'Mensagem deve ter pelo menos 10 caracteres');
        isValid = false;
    }
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    
    // Remove existing error state
    field.classList.remove('error');
    const errorMsg = field.parentNode.querySelector('.error-message');
    if (errorMsg) errorMsg.remove();
    
    switch (field.name) {
        case 'name':
            if (value.length < 2) {
                showFieldError(field.id, 'Nome deve ter pelo menos 2 caracteres');
                isValid = false;
            }
            break;
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showFieldError(field.id, 'Email inválido');
                isValid = false;
            }
            break;
        case 'message':
            if (value.length < 10) {
                showFieldError(field.id, 'Mensagem deve ter pelo menos 10 caracteres');
                isValid = false;
            }
            break;
    }
    
    return isValid;
}

function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    field.classList.add('error');
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.color = '#ff6b6b';
    errorDiv.style.fontSize = '0.8rem';
    errorDiv.style.marginTop = '5px';
    
    field.parentNode.appendChild(errorDiv);
}

// Mobile menu functionality
function initMobileMenu() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
        
        // Close menu on window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    }
}

// Parallax effects for hero section
function initParallaxEffects() {
    const shapes = document.querySelectorAll('.shape');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        shapes.forEach((shape, index) => {
            const speed = 0.2 + (index * 0.1);
            shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
        });
    });
    
    // Mouse movement parallax for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.addEventListener('mousemove', function(e) {
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;
            
            shapes.forEach((shape, index) => {
                const speed = 10 + (index * 5);
                const x = (mouseX - 0.5) * speed;
                const y = (mouseY - 0.5) * speed;
                
                shape.style.transform += ` translate(${x}px, ${y}px)`;
            });
        });
    }
}

// Typing effect for hero title
function initTypingEffect() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        // Ensure hero title is visible with proper animation
        heroTitle.style.opacity = '1';
        heroTitle.style.transform = 'translateY(0)';
        heroTitle.style.visibility = 'visible';
        heroTitle.style.display = 'block';
        
        // Ensure all child elements are visible
        const titleElements = heroTitle.querySelectorAll('*');
        titleElements.forEach(el => {
            el.style.opacity = '1';
            el.style.visibility = 'visible';
            el.style.display = 'inline';
        });
        
        // Force gradient text to be visible
        const gradientText = heroTitle.querySelector('.gradient-text');
        if (gradientText) {
            gradientText.style.opacity = '1';
            gradientText.style.visibility = 'visible';
            gradientText.style.display = 'inline';
            gradientText.style.color = '#007CFF';
            gradientText.style.webkitTextFillColor = '#007CFF';
        }
    }
}

// Custom cursor effects
function initCursorEffects() {
    if (window.innerWidth > 768) { // Only on desktop
        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: var(--primary-color);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            mix-blend-mode: difference;
            transition: transform 0.2s ease;
        `;
        document.body.appendChild(cursor);
        
        const cursorFollower = document.createElement('div');
        cursorFollower.className = 'cursor-follower';
        cursorFollower.style.cssText = `
            position: fixed;
            width: 40px;
            height: 40px;
            border: 2px solid var(--primary-color);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9998;
            transition: all 0.3s ease;
            opacity: 0.5;
        `;
        document.body.appendChild(cursorFollower);
        
        document.addEventListener('mousemove', function(e) {
            cursor.style.left = e.clientX - 10 + 'px';
            cursor.style.top = e.clientY - 10 + 'px';
            
            cursorFollower.style.left = e.clientX - 20 + 'px';
            cursorFollower.style.top = e.clientY - 20 + 'px';
        });
        
        // Hover effects
        const hoverElements = document.querySelectorAll('a, button, .btn, .tech-card, .service-card');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', function() {
                cursor.style.transform = 'scale(1.5)';
                cursorFollower.style.transform = 'scale(1.5)';
            });
            
            el.addEventListener('mouseleave', function() {
                cursor.style.transform = 'scale(1)';
                cursorFollower.style.transform = 'scale(1)';
            });
        });
    }
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
        font-weight: 500;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Utility functions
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

function throttle(func, limit) {
    let lastFunc;
    let lastRan;
    return function() {
        const context = this;
        const args = arguments;
        if (!lastRan) {
            func.apply(context, args);
            lastRan = Date.now();
        } else {
            clearTimeout(lastFunc);
            lastFunc = setTimeout(function() {
                if ((Date.now() - lastRan) >= limit) {
                    func.apply(context, args);
                    lastRan = Date.now();
                }
            }, limit - (Date.now() - lastRan));
        }
    };
}

// Performance optimizations
const debouncedResize = debounce(function() {
    // Recalculate any position-dependent elements
    initAnimationObserver();
}, 250);

const throttledScroll = throttle(function() {
    // Handle scroll-based animations
    initParallaxEffects();
}, 16); // ~60fps

window.addEventListener('resize', debouncedResize);
window.addEventListener('scroll', throttledScroll);

// Service Worker for caching (Progressive Web App features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js').then(function(registration) {
            console.log('ServiceWorker registration successful');
        }, function(err) {
            console.log('ServiceWorker registration failed');
        });
    });
}

// Dark mode toggle (optional feature)
function initDarkMode() {
    const darkModeToggle = document.createElement('button');
    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    darkModeToggle.className = 'dark-mode-toggle';
    darkModeToggle.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        border: none;
        background: var(--primary-color);
        color: white;
        cursor: pointer;
        box-shadow: var(--shadow-large);
        z-index: 1000;
        transition: var(--transition);
    `;
    
    // Check for saved dark mode preference
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    darkModeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDark);
        this.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });
    
    document.body.appendChild(darkModeToggle);
}

// Initialize dark mode (uncomment to enable)
// initDarkMode();

// Add error boundary for JavaScript errors
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // Could send error to analytics service
});

// Add CSS for form validation errors
const style = document.createElement('style');
style.textContent = `
    .form-group input.error,
    .form-group select.error,
    .form-group textarea.error {
        border-color: #ff6b6b;
        box-shadow: 0 0 0 3px rgba(255, 107, 107, 0.1);
    }
    
    .error-message {
        color: #ff6b6b;
        font-size: 0.8rem;
        margin-top: 5px;
    }
    
    .custom-cursor,
    .cursor-follower {
        transition: transform 0.2s ease;
    }
    
    .notification {
        font-family: 'Inter', sans-serif;
    }
    
    @media (max-width: 768px) {
        .custom-cursor,
        .cursor-follower {
            display: none;
        }
    }
`;
document.head.appendChild(style);
