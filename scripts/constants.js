// Animation and timing constants
export const ANIMATION_DURATION = {
    SHORT: 200,
    MEDIUM: 300,
    LONG: 600
};

export const SCROLL_THRESHOLD = {
    HEADER_SHADOW: 10,
    ANIMATION: 50
};

// CSS classes
export const CSS_CLASSES = {
    HIDDEN: 'hidden',
    OPEN: 'open'
};

// Selectors
export const SELECTORS = {
    MOBILE_MENU_BTN: '#mobileMenuBtn',
    MOBILE_NAV: '#mobileNav',
    CONTACT_FORM: '#contactForm',
    HEADER: '.header',
    MENU_ICON: '.menu-icon',
    CLOSE_ICON: '.close-icon',
    NAV_DROPDOWN: '.nav-item.dropdown',
    NAV_BUTTON: '.nav-button',
    DROPDOWN_MENU: '.dropdown-menu',
    DROPDOWN_ITEM: '.dropdown-item',
    MOBILE_NAV_LINK: '.mobile-nav-link, .mobile-nav-title',
    ANCHOR_LINKS: 'a[href^="#"]',
    BUTTONS: '.btn',
    ANIMATED_ELEMENTS: '.product-item, .service-item, .development-card, .course-card, .team-card'
};

// Form validation
export const VALIDATION = {
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
};

// Notification settings
export const NOTIFICATION = {
    DURATION: 5000,
    COLORS: {
        SUCCESS: '#10b981',
        ERROR: '#ef4444',
        INFO: '#3b82f6'
    }
};

// Intersection Observer settings
export const OBSERVER_OPTIONS = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};