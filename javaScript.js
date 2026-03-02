/**
 * PrestaFlow - Main JavaScript File
 * Interactive functionality for the loan management system website
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== NAVBAR SCROLL EFFECT =====
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ===== MOBILE MENU TOGGLE =====
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileClose = document.getElementById('mobileClose');
    const mobileMenu = document.getElementById('mobileMenu');
    
    mobileToggle?.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    mobileClose?.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.mobile-nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== ANIMATED COUNTERS =====
    const animateCounters = () => {
        const counters = document.querySelectorAll('.stat-number[data-target]');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const step = target / (duration / 16); // 60fps
            let current = 0;
            
            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.textContent = Math.floor(current).toLocaleString('es-DO');
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target.toLocaleString('es-DO') + (target > 1000 ? '+' : '');
                }
            };
            
            // Start animation when element is in viewport
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    updateCounter();
                    observer.disconnect();
                }
            }, { threshold: 0.5 });
            
            observer.observe(counter);
        });
    };
    animateCounters();

    // ===== APP DEMO SCREEN NAVIGATION =====
    const screens = document.querySelectorAll('.screen');
    const navDots = document.querySelectorAll('.nav-dot');
    const prevBtn = document.querySelector('.prev-screen');
    const nextBtn = document.querySelector('.next-screen');
    let currentScreen = 0;
    
    function showScreen(index) {
        screens.forEach(screen => screen.classList.remove('active'));
        navDots.forEach(dot => dot.classList.remove('active'));
        
        screens[index].classList.add('active');
        navDots[index].classList.add('active');
        currentScreen = index;
    }
    
    // Dot navigation
    navDots.forEach(dot => {
        dot.addEventListener('click', () => {
            const screenIndex = parseInt(dot.getAttribute('data-screen')) - 1;
            showScreen(screenIndex);
        });
    });
    
    // Arrow navigation
    prevBtn?.addEventListener('click', () => {
        const newIndex = currentScreen > 0 ? currentScreen - 1 : screens.length - 1;
        showScreen(newIndex);
    });
    
    nextBtn?.addEventListener('click', () => {
        const newIndex = currentScreen < screens.length - 1 ? currentScreen + 1 : 0;
        showScreen(newIndex);
    });
    
    // Auto-rotate screens every 8 seconds
    setInterval(() => {
        const newIndex = (currentScreen + 1) % screens.length;
        showScreen(newIndex);
    }, 8000);

    // ===== FAQ ACCORDION =====
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(i => i.classList.remove('active'));
            
            // Toggle clicked item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ===== PRICING TOGGLE =====
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            toggleBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Here you would typically update prices
            // For demo, we'll just show a toast
            showToast(`Mostrando precios para ${btn.textContent.trim()} meses`);
        });
    });

    // ===== CONTACT FORM SUBMISSION =====
    const contactForm = document.getElementById('contactForm');
    
    contactForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            plan: document.getElementById('plan').value,
            message: document.getElementById('message').value
        };
        
        // Simulate form submission
        showToast('¡Mensaje enviado! Nos contactaremos contigo pronto.');
        
        // Reset form
        contactForm.reset();
        
        // Log for demo purposes
        console.log('Form submitted:', formData);
    });

    // ===== BUTTON ACTIONS =====
    document.getElementById('startFreeBtn')?.addEventListener('click', () => {
        showToast('¡Redirigiendo a registro gratuito!');
        // In production: window.location.href = '/register?plan=trial';
    });
    
    document.getElementById('downloadAppBtn')?.addEventListener('click', () => {
        showToast('Iniciando descarga de PrestaFlow APK...');
        // In production: trigger actual download
    });
    
    document.getElementById('signupBtn')?.addEventListener('click', () => {
        showToast('¡Comienza tu prueba gratis de 30 días!');
    });
    
    document.getElementById('loginBtn')?.addEventListener('click', () => {
        showToast('Redirigiendo al panel de inicio de sesión...');
    });

    // ===== APP BADGE CLICKS =====
    document.querySelectorAll('.badge-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const store = this.querySelector('strong').textContent;
            showToast(`Redirigiendo a ${store}...`);
        });
    });

    // ===== TOAST NOTIFICATION SYSTEM =====
    function showToast(message) {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        
        toastMessage.textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }
    
    // Make showToast available globally for demo purposes
    window.showToast = showToast;

    // ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const animateOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Apply animation to feature cards
    document.querySelectorAll('.feature-card, .pricing-card, .testimonial-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        animateOnScroll.observe(card);
    });

    // ===== LAZY LOAD IMAGES (Placeholder for production) =====
    // In production, replace with actual lazy loading implementation
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    }

    // ===== SERVICE WORKER REGISTRATION (PWA) =====
    // Uncomment in production for PWA support
    /*
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('SW registered:', registration);
                })
                .catch(error => {
                    console.log('SW registration failed:', error);
                });
        });
    }
    */

    // ===== CONSOLE WELCOME MESSAGE =====
    console.log('%c🚀 PrestaFlow', 'font-size: 24px; font-weight: bold; color: #2563eb;');
    console.log('%cSistema de Gestión de Préstamos', 'font-size: 14px; color: #64748b;');
    console.log('%c© 2024 PrestaFlow. Todos los derechos reservados.', 'font-size: 12px; color: #94a3b8;');
});