// Rhys Williams Portfolio - Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu functionality
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('mobile-open');
            mobileMenuBtn.classList.toggle('active');
        });
    }

    // Smooth scrolling for ALL navigation links (including hero buttons)
    const allNavigationLinks = document.querySelectorAll('a[href^="#"]');
    allNavigationLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1); // Remove the #
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const navbarHeight = 80;
                const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navLinks && navLinks.classList.contains('mobile-open')) {
                    navLinks.classList.remove('mobile-open');
                }
                if (mobileMenuBtn && mobileMenuBtn.classList.contains('active')) {
                    mobileMenuBtn.classList.remove('active');
                }
            }
        });
    });

    // External links functionality
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    emailLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Let the default behavior handle mailto links
            const email = this.getAttribute('href').replace('mailto:', '');
            console.log('Opening email client for:', email);
        });
    });

    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Let the default behavior handle tel links
            const phone = this.getAttribute('href').replace('tel:', '');
            console.log('Dialing phone number:', phone);
        });
    });

    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Let the default behavior handle external links
            const url = this.getAttribute('href');
            console.log('Opening external link:', url);
        });
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Trigger skill bar animations when skills section is visible
                if (entry.target.id === 'skills') {
                    animateSkillBars();
                }
            }
        });
    }, observerOptions);

    // Observe sections for animations
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Observe individual elements for animations
    const animatedElements = document.querySelectorAll('.timeline-item, .metric-card, .about-item, .skills-category');
    animatedElements.forEach(element => {
        element.classList.add('fade-in-up');
        observer.observe(element);
    });

    // Skill bar animation function
    function animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        skillBars.forEach((bar, index) => {
            const progress = bar.getAttribute('data-progress');
            if (progress && !bar.classList.contains('animated')) {
                bar.classList.add('animated');
                setTimeout(() => {
                    bar.style.width = progress + '%';
                }, index * 150); // Stagger the animations
            }
        });
    }

    // Active navigation link highlighting
    const navLinkElements = document.querySelectorAll('.nav-link');
    
    function updateActiveNavLink() {
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                // Remove active class from all nav links
                navLinkElements.forEach(link => {
                    link.classList.remove('active');
                });
                
                // Add active class to current section's nav link
                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }

    // Navbar background opacity on scroll
    const navbar = document.querySelector('.navbar');
    
    function updateNavbarOpacity() {
        if (navbar) {
            const scrolled = window.scrollY;
            if (scrolled > 50) {
                navbar.style.background = `rgba(var(--color-slate-900-rgb), 0.98)`;
            } else {
                navbar.style.background = `rgba(var(--color-slate-900-rgb), 0.95)`;
            }
        }
    }

    // Scroll event listeners with throttling for performance
    let ticking = false;
    function updateOnScroll() {
        updateActiveNavLink();
        updateNavbarOpacity();
        ticking = false;
    }

    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateOnScroll);
            ticking = true;
        }
    }, { passive: true });

    // Flag to track if metrics have been animated
    let metricsAnimated = false;

    // Metric cards counter animation
    function animateMetricCounters() {
        if (metricsAnimated) return;
        
        const metricNumbers = document.querySelectorAll('.metric-number');
        
        metricNumbers.forEach((metric, index) => {
            const originalText = metric.textContent;
            const hasNumber = /\d/.test(originalText);
            
            if (hasNumber) {
                const matches = originalText.match(/(\d+)([+%A-Za-z€M]*)/);
                if (matches) {
                    const targetNumber = parseInt(matches[1]);
                    const suffix = matches[2] || '';
                    
                    let current = 0;
                    const increment = Math.ceil(targetNumber / 60);
                    
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= targetNumber) {
                            metric.textContent = targetNumber + suffix;
                            clearInterval(timer);
                        } else {
                            metric.textContent = current + suffix;
                        }
                    }, 50);
                }
            }
        });
        
        metricsAnimated = true;
    }

    // Trigger counter animation when achievements section is visible
    const achievementsSection = document.getElementById('achievements');
    if (achievementsSection) {
        const achievementsObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting && !metricsAnimated) {
                    setTimeout(animateMetricCounters, 300);
                    achievementsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        achievementsObserver.observe(achievementsSection);
    }

    // Timeline item stagger animation
    const timelineItems = document.querySelectorAll('.timeline-item');
    const timelineObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const items = Array.from(timelineItems);
                const index = items.indexOf(entry.target);
                
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 200);
                
                timelineObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    timelineItems.forEach(item => {
        item.classList.add('fade-in-up');
        timelineObserver.observe(item);
    });

    // Scroll-to-top button
    function createScrollToTopButton() {
        const scrollToTopBtn = document.createElement('button');
        scrollToTopBtn.innerHTML = '↑';
        scrollToTopBtn.className = 'scroll-to-top';
        scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');
        scrollToTopBtn.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: var(--color-primary);
            color: var(--color-btn-primary-text);
            border: none;
            font-size: 20px;
            cursor: pointer;
            z-index: 1000;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            box-shadow: var(--shadow-lg);
        `;
        
        document.body.appendChild(scrollToTopBtn);
        
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        window.addEventListener('scroll', function() {
            if (window.scrollY > 500) {
                scrollToTopBtn.style.opacity = '1';
                scrollToTopBtn.style.visibility = 'visible';
            } else {
                scrollToTopBtn.style.opacity = '0';
                scrollToTopBtn.style.visibility = 'hidden';
            }
        }, { passive: true });
    }
    
    createScrollToTopButton();

    // Add typing effect for hero title
    function typeWriter(element, text, speed = 50) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }

    // Initialize typing effect for hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 40);
        }, 800);
    }

    // Page loading animation
    document.body.style.opacity = '0';
    window.addEventListener('load', function() {
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.6s ease-in';
            document.body.style.opacity = '1';
        }, 100);
    });

    // Console messages for debugging
    console.log('🚀 Rhys Williams Portfolio - Loaded successfully');
    console.log('📧 Contact: rhrwill@outlook.com');
    console.log('💼 8+ years FP&A experience | Amsterdam, Netherlands');
    
    // Test navigation functionality
    console.log('Navigation sections found:', sections.length);
    console.log('Navigation links found:', allNavigationLinks.length);
});

// Utility function for scroll animations
function animateOnScroll() {
    const elements = document.querySelectorAll('.fade-in-up:not(.visible)');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight * 0.8) {
            element.classList.add('visible');
        }
    });
}

// Performance optimization
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll handlers
const throttledScrollHandler = throttle(animateOnScroll, 100);
window.addEventListener('scroll', throttledScrollHandler, { passive: true });