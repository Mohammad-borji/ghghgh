// KarDars Platform - Advanced JavaScript with Mobile Support
// Handles all interactive functionality across the platform

// Global variables
let currentUser = null;
let platformData = null;
let mobileMenuOpen = false;

// Initialize the platform
document.addEventListener('DOMContentLoaded', function() {
    initializePlatform();
    setupGlobalEventListeners();
    loadUserData();
    initializeMobileMenu();
    initializeScrollAnimations();
    initializeParticles();
});

// Platform initialization
function initializePlatform() {
    // Load platform data
    loadPlatformData();
    
    // Setup navigation
    setupNavigation();
    
    // Initialize animations
    initializeAnimations();
    
    // Setup mobile menu
    setupMobileMenu();
    
    // Initialize tooltips and popovers
    initializeTooltips();
    
    // Initialize page-specific features
    initializePageFeatures();
}

// Load platform data from JSON
function loadPlatformData() {
    // In a real application, this would be an API call
    // For now, we'll use the data loaded in individual pages
    platformData = {
        users: [],
        projects: [],
        courses: [],
        messages: []
    };
}

// Navigation setup
function setupNavigation() {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        // Add scroll effect to navbar
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
        
        // Add active state to current page
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav-links a');
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                link.classList.add('active');
            }
        });
    }
}

// Mobile menu setup
function setupMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    const mobileMenuPanel = document.getElementById('mobileMenuPanel');
    const mobileMenuClose = document.getElementById('mobileMenuClose');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }
    
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', closeMobileMenu);
    }
    
    if (mobileMenuOverlay) {
        mobileMenuOverlay.addEventListener('click', closeMobileMenu);
    }
    
    // Close mobile menu when clicking on links
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Handle escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenuOpen) {
            closeMobileMenu();
        }
    });
}

// Initialize mobile menu
function initializeMobileMenu() {
    // Create mobile menu elements if they don't exist
    if (!document.getElementById('mobileMenuOverlay')) {
        createMobileMenuElements();
    }
}

// Create mobile menu elements
function createMobileMenuElements() {
    const body = document.body;
    
    // Create overlay
    const overlay = document.createElement('div');
    overlay.id = 'mobileMenuOverlay';
    overlay.className = 'mobile-menu-overlay';
    body.appendChild(overlay);
    
    // Create panel
    const panel = document.createElement('div');
    panel.id = 'mobileMenuPanel';
    panel.className = 'mobile-menu-panel';
    
    // Get current navigation links
    const navLinks = document.querySelector('.nav-links');
    const links = navLinks ? navLinks.innerHTML : `
        <li><a href="index.html">خانه</a></li>
        <li><a href="auth.html">ورود/ثبت‌نام</a></li>
        <li><a href="projects.html">پروژه‌ها</a></li>
        <li><a href="dashboard-student.html">داشبورد</a></li>
        <li><a href="chat.html">پیام‌ها</a></li>
        <li><a href="profile.html">پروفایل</a></li>
        <li><a href="admin.html">پشتیبانی</a></li>
    `;
    
    panel.innerHTML = `
        <div class="mobile-menu-header">
            <a href="index.html" class="logo" style="color: white;">کاردرس</a>
            <button class="mobile-menu-close" id="mobileMenuClose">×</button>
        </div>
        <ul class="mobile-nav-links">
            ${links}
        </ul>
    `;
    
    body.appendChild(panel);
    
    // Setup event listeners
    setupMobileMenu();
}

// Toggle mobile menu
function toggleMobileMenu() {
    if (mobileMenuOpen) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
}

// Open mobile menu
function openMobileMenu() {
    const overlay = document.getElementById('mobileMenuOverlay');
    const panel = document.getElementById('mobileMenuPanel');
    
    if (overlay && panel) {
        overlay.classList.add('active');
        panel.classList.add('active');
        mobileMenuOpen = true;
        
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
        
        // Focus trap
        const firstFocusable = panel.querySelector('a, button');
        if (firstFocusable) {
            firstFocusable.focus();
        }
    }
}

// Close mobile menu
function closeMobileMenu() {
    const overlay = document.getElementById('mobileMenuOverlay');
    const panel = document.getElementById('mobileMenuPanel');
    
    if (overlay && panel) {
        overlay.classList.remove('active');
        panel.classList.remove('active');
        mobileMenuOpen = false;
        
        // Restore body scroll
        document.body.style.overflow = '';
        
        // Return focus to toggle button
        const toggle = document.getElementById('mobileMenuToggle');
        if (toggle) {
            toggle.focus();
        }
    }
}

// Global event listeners
function setupGlobalEventListeners() {
    // Smooth scrolling for anchor links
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
    
    // Handle form submissions
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!this.hasAttribute('data-custom-submit')) {
                e.preventDefault();
                handleFormSubmission(this);
            }
        });
    });
    
    // Handle buttons with data-action
    document.querySelectorAll('[data-action]').forEach(button => {
        button.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            handleButtonAction(action, this);
        });
    });
    
    // Handle window resize
    window.addEventListener('resize', debounce(handleWindowResize, 250));
    
    // Handle click outside mobile menu
    document.addEventListener('click', (e) => {
        const navbar = document.querySelector('.navbar');
        const mobileMenu = document.getElementById('mobileMenuPanel');
        
        if (mobileMenuOpen && mobileMenu && !mobileMenu.contains(e.target) && 
            !document.getElementById('mobileMenuToggle').contains(e.target)) {
            closeMobileMenu();
        }
    });
}

// Handle window resize
function handleWindowResize() {
    // Close mobile menu on resize to desktop
    if (window.innerWidth >= 1024 && mobileMenuOpen) {
        closeMobileMenu();
    }
    
    // Recalculate layouts
    recalculateLayouts();
}

// Recalculate layouts
function recalculateLayouts() {
    // Adjust hero section height
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.minHeight = `${window.innerHeight}px`;
    }
    
    // Adjust chat container height
    const chatContainer = document.querySelector('.chat-container');
    if (chatContainer) {
        const navbarHeight = document.getElementById('navbar')?.offsetHeight || 80;
        chatContainer.style.height = `${window.innerHeight - navbarHeight}px`;
    }
}

// Form submission handler
function handleFormSubmission(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) {
        const originalText = submitButton.textContent;
        submitButton.textContent = 'در حال ارسال...';
        submitButton.disabled = true;
        submitButton.classList.add('loading');
        
        // Simulate form submission
        setTimeout(() => {
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            submitButton.classList.remove('loading');
            showMessage('فرم با موفقیت ارسال شد', 'success');
            
            // Reset form
            form.reset();
        }, 2000);
    }
}

// Button action handler
function handleButtonAction(action, button) {
    switch(action) {
        case 'logout':
            logout();
            break;
        case 'print':
            window.print();
            break;
        case 'share':
            sharePage();
            break;
        case 'back':
            window.history.back();
            break;
        case 'toggle-mobile-menu':
            toggleMobileMenu();
            break;
        default:
            console.log('Unknown action:', action);
    }
}

// Initialize animations
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fadeInUp');
            }
        });
    }, observerOptions);
    
    // Observe elements with animation classes
    document.querySelectorAll('.card, .role-card, .feature-item, .project-card, .stat-card').forEach(el => {
        observer.observe(el);
    });
}

// Initialize scroll animations
function initializeScrollAnimations() {
    // Parallax effect for hero sections
    const heroElements = document.querySelectorAll('.hero');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        heroElements.forEach(hero => {
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        });
    });
}

// Initialize particles background
function initializeParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: '#ffffff'
                },
                shape: {
                    type: 'circle',
                    stroke: {
                        width: 0,
                        color: '#000000'
                    }
                },
                opacity: {
                    value: 0.3,
                    random: false,
                    anim: {
                        enable: false,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: false,
                        speed: 40,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#ffffff',
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: false,
                    straight: false,
                    out_mode: 'out',
                    bounce: false,
                    attract: {
                        enable: false,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'repulse'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 400,
                        line_linked: {
                            opacity: 1
                        }
                    },
                    bubble: {
                        distance: 400,
                        size: 40,
                        duration: 2,
                        opacity: 8,
                        speed: 3
                    },
                    repulse: {
                        distance: 200,
                        duration: 0.4
                    },
                    push: {
                        particles_nb: 4
                    },
                    remove: {
                        particles_nb: 2
                    }
                }
            },
            retina_detect: true
        });
    }
}

// Initialize page-specific features
function initializePageFeatures() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    switch(currentPage) {
        case 'index.html':
            initializeHomePage();
            break;
        case 'dashboard-student.html':
            initializeStudentDashboard();
            break;
        case 'dashboard-company.html':
            initializeCompanyDashboard();
            break;
        case 'dashboard-professor.html':
            initializeProfessorDashboard();
            break;
        case 'projects.html':
            initializeProjectsPage();
            break;
        case 'chat.html':
            initializeChatPage();
            break;
        case 'certificate.html':
            initializeCertificatePage();
            break;
        case 'auth.html':
            initializeAuthPage();
            break;
    }
}

// Initialize home page
function initializeHomePage() {
    // Role card interactions
    const roleCards = document.querySelectorAll('.role-card');
    roleCards.forEach(card => {
        card.addEventListener('click', () => {
            const role = card.getAttribute('data-role');
            if (role) {
                selectRole(role);
            }
        });
    });
    
    // Initialize statistics counter
    animateCounters();
}

// Initialize student dashboard
function initializeStudentDashboard() {
    // Initialize SkillGraph
    initializeSkillGraph();
    
    // Initialize resume editor
    initializeResumeEditor();
    
    // Initialize AI suggestions
    initializeAISuggestions();
}

// Initialize company dashboard
function initializeCompanyDashboard() {
    // Initialize project management
    initializeProjectManagement();
    
    // Initialize applicant tracking
    initializeApplicantTracking();
}

// Initialize professor dashboard
function initializeProfessorDashboard() {
    // Initialize course management
    initializeCourseManagement();
    
    // Initialize student evaluation
    initializeStudentEvaluation();
}

// Initialize projects page
function initializeProjectsPage() {
    // Initialize project filtering
    initializeProjectFiltering();
    
    // Initialize project search
    initializeProjectSearch();
}

// Initialize chat page
function initializeChatPage() {
    // Initialize chat interface
    initializeChatInterface();
    
    // Load chat messages
    loadChatMessages();
}

// Initialize certificate page
function initializeCertificatePage() {
    // Initialize QR code generation
    initializeQRCode();
    
    // Initialize certificate download
    initializeCertificateDownload();
}

// Initialize auth page
function initializeAuthPage() {
    // Initialize form switching
    initializeAuthForms();
    
    // Initialize form validation
    initializeFormValidation();
}

// Initialize tooltips
function initializeTooltips() {
    document.querySelectorAll('[data-tooltip]').forEach(element => {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = element.getAttribute('data-tooltip');
        tooltip.style.cssText = `
            position: absolute;
            background: var(--bg-primary);
            color: var(--text-primary);
            padding: var(--space-sm) var(--space-md);
            border-radius: var(--border-radius-md);
            font-size: var(--font-size-sm);
            font-weight: 500;
            z-index: 10000;
            opacity: 0;
            transition: all var(--transition-normal);
            pointer-events: none;
            box-shadow: var(--shadow-lg);
            border: 1px solid var(--border-light);
            white-space: nowrap;
        `;
        
        document.body.appendChild(tooltip);
        
        element.addEventListener('mouseenter', (e) => {
            const rect = element.getBoundingClientRect();
            tooltip.style.opacity = '1';
            tooltip.style.transform = 'translateY(-10px)';
            
            // Position tooltip above element
            tooltip.style.right = `${rect.right - tooltip.offsetWidth / 2 + rect.width / 2}px`;
            tooltip.style.top = `${rect.top - tooltip.offsetHeight - 10}px`;
        });
        
        element.addEventListener('mouseleave', () => {
            tooltip.style.opacity = '0';
            tooltip.style.transform = 'translateY(0)';
        });
    });
}

// Utility functions
function showMessage(message, type = 'info', duration = 3000) {
    // Create or get message container
    let messageContainer = document.getElementById('global-message');
    if (!messageContainer) {
        messageContainer = document.createElement('div');
        messageContainer.id = 'global-message';
        messageContainer.style.cssText = `
            position: fixed;
            top: calc(var(--navbar-height) + var(--space-md));
            right: 50%;
            transform: translateX(50%);
            padding: var(--space-md) var(--space-lg);
            border-radius: var(--border-radius-lg);
            color: white;
            font-weight: 600;
            z-index: 10000;
            transition: all var(--transition-normal);
            opacity: 0;
            transform: translateX(50%) translateY(-20px);
            box-shadow: var(--shadow-lg);
            border: 1px solid transparent;
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            max-width: 90vw;
            text-align: center;
            font-size: var(--font-size-sm);
        `;
        document.body.appendChild(messageContainer);
    }
    
    // Set message and style
    messageContainer.textContent = message;
    
    switch(type) {
        case 'success':
            messageContainer.style.background = 'rgba(42, 157, 143, 0.95)';
            messageContainer.style.borderColor = 'rgba(42, 157, 143, 0.3)';
            break;
        case 'error':
            messageContainer.style.background = 'rgba(230, 57, 70, 0.95)';
            messageContainer.style.borderColor = 'rgba(230, 57, 70, 0.3)';
            break;
        case 'warning':
            messageContainer.style.background = 'rgba(233, 196, 106, 0.95)';
            messageContainer.style.color = '#000';
            messageContainer.style.borderColor = 'rgba(233, 196, 106, 0.3)';
            break;
        case 'info':
        default:
            messageContainer.style.background = 'rgba(67, 97, 238, 0.95)';
            messageContainer.style.borderColor = 'rgba(67, 97, 238, 0.3)';
            break;
    }
    
    // Show message
    messageContainer.style.opacity = '1';
    messageContainer.style.transform = 'translateX(50%) translateY(0)';
    
    // Hide message after duration
    setTimeout(() => {
        messageContainer.style.opacity = '0';
        messageContainer.style.transform = 'translateX(50%) translateY(-20px)';
    }, duration);
}

function formatDate(date) {
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    return new Date(date).toLocaleDateString('fa-IR', options);
}

function formatTime(date) {
    const now = new Date();
    const target = new Date(date);
    const diffMs = now - target;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) {
        return 'همین حالا';
    } else if (diffMins < 60) {
        return `${diffMins} دقیقه پیش`;
    } else if (diffHours < 24) {
        return `${diffHours} ساعت پیش`;
    } else if (diffDays < 7) {
        return `${diffDays} روز پیش`;
    } else {
        return formatDate(date);
    }
}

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

// Authentication functions
function loginUser(role, email, password) {
    // Simulate login
    const user = {
        id: Date.now(),
        email: email,
        role: role,
        loginTime: new Date().toISOString()
    };
    
    // Add role-specific data
    switch(role) {
        case 'student':
            user.name = 'علی احمدی';
            user.university = 'دانشگاه تهران';
            user.major = 'علوم کامپیوتر';
            break;
        case 'company':
            user.name = 'شرکت نوآوران فناوری';
            user.industry = 'نرم‌افزار و فناوری';
            break;
        case 'professor':
            user.name = 'دکتر محمدی';
            user.university = 'دانشگاه تهران';
            break;
    }
    
    currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
    updateUserInterface();
    
    // Redirect to appropriate dashboard
    setTimeout(() => {
        if (role === 'student') {
            window.location.href = 'dashboard-student.html';
        } else if (role === 'company') {
            window.location.href = 'dashboard-company.html';
        } else if (role === 'professor') {
            window.location.href = 'dashboard-professor.html';
        }
    }, 1000);
    
    return user;
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUserInterface();
    
    // Show logout message
    showMessage('با موفقیت خارج شدید', 'success');
    
    // Redirect to home page
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

function updateUserInterface() {
    // Update UI based on current user
    const userNameElements = document.querySelectorAll('#studentName, #companyName, #professorName');
    userNameElements.forEach(element => {
        if (currentUser && currentUser.name) {
            element.textContent = currentUser.name;
        }
    });
    
    // Update navigation based on user role
    updateNavigationForUser();
}

function updateNavigationForUser() {
    const navLinks = document.querySelector('.nav-links');
    const mobileNavLinks = document.querySelector('.mobile-nav-links');
    
    if (currentUser) {
        // User is logged in
        const dashboardLink = currentUser.role === 'student' ? 'dashboard-student.html' : 
                             currentUser.role === 'company' ? 'dashboard-company.html' : 
                             'dashboard-professor.html';
        
        // Update navigation links
        if (navLinks) {
            const loginLink = navLinks.querySelector('a[href="auth.html"]');
            if (loginLink) {
                loginLink.href = dashboardLink;
                loginLink.textContent = 'داشبورد';
            }
        }
        
        if (mobileNavLinks) {
            const loginLink = mobileNavLinks.querySelector('a[href="auth.html"]');
            if (loginLink) {
                loginLink.href = dashboardLink;
                loginLink.textContent = 'داشبورد';
            }
        }
    }
}

function loadUserData() {
    const stored = localStorage.getItem('currentUser');
    if (stored) {
        currentUser = JSON.parse(stored);
        updateUserInterface();
    }
}

function selectRole(role) {
    // Store selected role
    localStorage.setItem('selectedRole', role);
    
    // Show role selection message
    const roleNames = {
        'student': 'دانشجو',
        'company': 'شرکت',
        'professor': 'استاد'
    };
    
    showMessage(`نقش ${roleNames[role]} انتخاب شد. در حال انتقال به صفحه ورود...`, 'info');
    
    // Redirect to auth page
    setTimeout(() => {
        window.location.href = 'auth.html';
    }, 1500);
}

function sharePage() {
    if (navigator.share) {
        navigator.share({
            title: document.title,
            url: window.location.href
        }).catch(console.error);
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(window.location.href).then(() => {
            showMessage('لینک صفحه در کلیپ‌بورد کپی شد', 'success');
        });
    }
}

// Initialize counters animation
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target') || counter.textContent);
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        // Start animation when element is visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// Export functions for global use
window.KarDars = {
    loginUser,
    logout,
    showMessage,
    selectRole,
    toggleMobileMenu,
    formatDate,
    formatTime,
    showModal: function(content) {
        // Modal functionality will be implemented here
        console.log('Modal:', content);
    },
    hideModal: function() {
        // Hide modal functionality
        console.log('Hide modal');
    }
};