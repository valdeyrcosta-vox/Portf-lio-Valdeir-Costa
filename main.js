// ===== GLOBAL VARIABLES =====
const header = document.getElementById('header');
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');
const filterBtns = document.querySelectorAll('.filter__btn');
const portfolioItems = document.querySelectorAll('.portfolio__item');
const portfolioViews = document.querySelectorAll('.portfolio__view');
const modal = document.getElementById('project-modal');
const modalClose = document.getElementById('modal-close');
const modalTitle = document.getElementById('modal-title');
const modalTags = document.getElementById('modal-tags');
const modalImage = document.getElementById('modal-image');
const modalDescription = document.getElementById('modal-description');
const modalProcess = document.getElementById('modal-process');
const contactForm = document.getElementById('contact-form');

// ===== PROJECT DATA =====
const projectsData = {
    'jp-info': {
        title: 'JP Info Cell',
        tags: ['Logo', 'Identidade Visual'],
        description: 'Desenvolvi a identidade visual para a loja de celulares e acessórios JP Info Cell, com uma logo que incorpora as letras "jp" no formato de um símbolo de "infinito", conferindo uma identidade única e memorável à marca.',
        process: [
            'Análise do briefing do cliente',
            'Pesquisa de mercado e concorrentes',
            'Criação de conceitos visuais',
            'Desenvolvimento da logo com símbolo do infinito',
            'Definição da paleta de cores (laranja como principal)',
            'Aplicação da identidade em materiais diversos'
        ]
    },
    'mr-servicos': {
        title: 'MR Serviços Contábeis',
        tags: ['Logo', 'Identidade Visual'],
        description: 'A identidade visual da MR Serviços Contábeis foi desenvolvida para refletir profissionalismo, foco e responsabilidade. O design tem como base as iniciais "MR", formando um símbolo que transmite harmonia e colaboração.',
        process: [
            'Estudo do setor contábil e suas necessidades',
            'Definição de conceitos: profissionalismo e confiança',
            'Criação de símbolo com as iniciais MR',
            'Desenvolvimento de tipografia moderna',
            'Seleção de paleta de cores equilibradas',
            'Criação do manual de identidade visual'
        ]
    },
    'du-pet': {
        title: 'DU Pet',
        tags: ['Logo', 'Identidade Visual'],
        description: 'A logo da DU Pet foi criada para transmitir acolhimento, cuidado e amor pelos animais, expressando a essência do pet shop. O design harmoniza elementos visuais que reforçam a conexão entre humanos e pets.',
        process: [
            'Pesquisa sobre branding pet-friendly',
            'Definição de conceitos: carinho e confiança',
            'Criação de elementos visuais representando pets',
            'Desenvolvimento de tipografia amigável e arredondada',
            'Aplicação da identidade em diversos materiais',
            'Teste de versatilidade da marca'
        ]
    },
    'pecas-graficas': {
        title: 'Peças Gráficas Digitais',
        tags: ['Design Digital', 'Marketing'],
        description: 'Desenvolvimento de materiais gráficos diversos para diferentes plataformas e mídias, incluindo posts para redes sociais, flyers, banners e outros materiais promocionais.',
        process: [
            'Briefing com cliente sobre necessidades',
            'Definição de diretrizes visuais',
            'Criação de layouts responsivos',
            'Otimização para diferentes plataformas',
            'Revisão e ajustes finais',
            'Entrega em formatos solicitados'
        ]
    }
};

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', function() {
    initializeLucideIcons();
    setupEventListeners();
    setupScrollEffects();
    setupAnimations();
});

// ===== ICONS INITIALIZATION =====
function initializeLucideIcons() {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// ===== EVENT LISTENERS SETUP =====
function setupEventListeners() {
    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', showMenu);
    }
    
    if (navClose) {
        navClose.addEventListener('click', hideMenu);
    }
    
    // Close menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', hideMenu);
    });
    
    // Portfolio filters
    filterBtns.forEach(btn => {
        btn.addEventListener('click', handleFilterClick);
    });
    
    // Portfolio item clicks
    portfolioItems.forEach(item => {
        item.addEventListener('click', handlePortfolioClick);
    });
    
    portfolioViews.forEach(view => {
        view.addEventListener('click', (e) => {
            e.stopPropagation();
            const projectId = e.target.closest('.portfolio__view').dataset.project;
            openModal(projectId);
        });
    });
    
    // Modal events
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.classList.contains('modal__overlay')) {
                closeModal();
            }
        });
    }
    
    // Contact form
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Scroll events
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
}

// ===== MOBILE MENU FUNCTIONS =====
function showMenu() {
    if (navMenu) {
        navMenu.classList.add('show-menu');
        document.body.style.overflow = 'hidden';
    }
}

function hideMenu() {
    if (navMenu) {
        navMenu.classList.remove('show-menu');
        document.body.style.overflow = '';
    }
}

// ===== PORTFOLIO FILTER FUNCTIONS =====
function handleFilterClick(e) {
    const filter = e.target.dataset.filter;
    
    // Update active button
    filterBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Filter portfolio items
    portfolioItems.forEach(item => {
        const categories = item.dataset.category.split(' ');
        
        if (filter === 'all' || categories.includes(filter)) {
            item.classList.remove('hidden');
            setTimeout(() => {
                item.style.display = '';
            }, 300);
        } else {
            item.classList.add('hidden');
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        }
    });
}

// ===== PORTFOLIO INTERACTIONS =====
function handlePortfolioClick(e) {
    const projectId = e.currentTarget.querySelector('.portfolio__view')?.dataset.project;
    if (projectId) {
        openModal(projectId);
    }
}

// ===== MODAL FUNCTIONS =====
function openModal(projectId) {
    const project = projectsData[projectId];
    
    if (!project) return;
    
    // Update modal content
    if (modalTitle) {
        modalTitle.textContent = project.title;
    }
    
    if (modalTags) {
        modalTags.innerHTML = project.tags.map(tag => 
            `<span class="tag">${tag}</span>`
        ).join('');
    }
    
    if (modalDescription) {
        modalDescription.textContent = project.description;
    }
    
    if (modalProcess) {
        modalProcess.innerHTML = `
            <h4 style="margin-bottom: 1rem; color: var(--neutral-900);">Processo Criativo:</h4>
            <ol style="padding-left: 1.5rem; line-height: 1.6;">
                ${project.process.map(step => `<li style="margin-bottom: 0.5rem;">${step}</li>`).join('')}
            </ol>
        `;
    }
    
    // Show modal
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        initializeLucideIcons();
    }
}

function closeModal() {
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ===== CONTACT FORM FUNCTIONS =====
function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Basic validation
    if (!data.name || !data.email || !data.subject || !data.message) {
        showNotification('Por favor, preencha todos os campos.', 'error');
        return;
    }
    
    if (!isValidEmail(data.email)) {
        showNotification('Por favor, insira um e-mail válido.', 'error');
        return;
    }
    
    // Simulate form submission
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<span>Enviando...</span>';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        showNotification('Mensagem enviada com sucesso! Retornarei em breve.', 'success');
        e.target.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
        <div class="notification__content">
            <span>${message}</span>
            <button class="notification__close">
                <i data-lucide="x"></i>
            </button>
        </div>
    `;
    
    // Add styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 2rem;
                right: 2rem;
                background: white;
                border-radius: 0.5rem;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                z-index: 3000;
                transform: translateX(400px);
                transition: transform 0.3s ease;
                max-width: 400px;
            }
            .notification.show {
                transform: translateX(0);
            }
            .notification--success {
                border-left: 4px solid var(--success);
            }
            .notification--error {
                border-left: 4px solid var(--error);
            }
            .notification__content {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 1rem;
                gap: 1rem;
            }
            .notification__close {
                background: none;
                border: none;
                cursor: pointer;
                color: var(--neutral-600);
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Close button event
    const closeBtn = notification.querySelector('.notification__close');
    closeBtn.addEventListener('click', () => {
        hideNotification(notification);
    });
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        hideNotification(notification);
    }, 5000);
    
    // Initialize icons
    initializeLucideIcons();
}

function hideNotification(notification) {
    notification.classList.remove('show');
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// ===== SCROLL EFFECTS =====
function handleScroll() {
    const scrollTop = window.pageYOffset;
    
    // Header background opacity
    if (header && scrollTop > 100) {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
    }
    
    // Update active navigation link
    updateActiveNavLink();
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.pageYOffset + 100;
    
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
}

function handleResize() {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768 && navMenu) {
        navMenu.classList.remove('show-menu');
        document.body.style.overflow = '';
    }
}

// ===== ANIMATIONS =====
function setupScrollEffects() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll(
        '.portfolio__item, .skill__item, .experience__item, .contact__item'
    );
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

function setupAnimations() {
    // Add CSS for animations
    const animationStyles = document.createElement('style');
    animationStyles.textContent = `
        .portfolio__item,
        .skill__item,
        .experience__item,
        .contact__item {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .portfolio__item.animate-in,
        .skill__item.animate-in,
        .experience__item.animate-in,
        .contact__item.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .portfolio__item:nth-child(1) { transition-delay: 0.1s; }
        .portfolio__item:nth-child(2) { transition-delay: 0.2s; }
        .portfolio__item:nth-child(3) { transition-delay: 0.3s; }
        .portfolio__item:nth-child(4) { transition-delay: 0.4s; }
    `;
    document.head.appendChild(animationStyles);
}

// ===== SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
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

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
    // Close modal with Escape key
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
        closeModal();
    }
    
    // Close mobile menu with Escape key
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('show-menu')) {
        hideMenu();
    }
});

// ===== PERFORMANCE OPTIMIZATION =====
// Debounce scroll events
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

// Apply debouncing to scroll events
const debouncedScroll = debounce(handleScroll, 10);
window.removeEventListener('scroll', handleScroll);
window.addEventListener('scroll', debouncedScroll);

// ===== UTILITY FUNCTIONS =====
function isMobile() {
    return window.innerWidth <= 768;
}

function isTablet() {
    return window.innerWidth > 768 && window.innerWidth <= 1024;
}

function isDesktop() {
    return window.innerWidth > 1024;
}

// ===== ACCESSIBILITY IMPROVEMENTS =====
function setupAccessibility() {
    // Focus management for modal
    if (modal) {
        modal.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                const focusableElements = modal.querySelectorAll(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];
                
                if (e.shiftKey) {
                    if (document.activeElement === firstElement) {
                        lastElement.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        firstElement.focus();
                        e.preventDefault();
                    }
                }
            }
        });
    }
}

// Initialize accessibility features
setupAccessibility();

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
    // You could send this to an analytics service in production
});

// ===== UNLOAD HANDLING =====
window.addEventListener('beforeunload', () => {
    // Clean up any running processes if needed
    if (navMenu && navMenu.classList.contains('show-menu')) {
        hideMenu();
    }
});

// ===== EXPORT FOR TESTING (if needed) =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showNotification,
        openModal,
        closeModal,
        handleFilterClick,
        projectsData
    };
}