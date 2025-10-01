import { $, $$, toggleElement } from './utils.js';
import { SELECTORS, CSS_CLASSES } from './constants.js';

export class Navigation {
    constructor() {
        this.mobileMenuBtn = $(SELECTORS.MOBILE_MENU_BTN);
        this.mobileNav = $(SELECTORS.MOBILE_NAV);
        this.menuIcon = this.mobileMenuBtn?.querySelector(SELECTORS.MENU_ICON);
        this.closeIcon = this.mobileMenuBtn?.querySelector(SELECTORS.CLOSE_ICON);
        this.dropdownItems = $$(SELECTORS.NAV_DROPDOWN);
        
        this.init();
    }
    
    init() {
        this.setupMobileMenu();
        this.setupDesktopDropdowns();
        this.setupSmoothScroll();
        this.setupHeaderScroll();
    }
    
    setupMobileMenu() {
        if (!this.mobileMenuBtn || !this.mobileNav) return;
        
        this.mobileMenuBtn.addEventListener('click', () => {
            const isOpen = this.mobileNav.classList.contains(CSS_CLASSES.HIDDEN);
            
            if (isOpen) {
                this.openMobileMenu();
            } else {
                this.closeMobileMenu();
            }
        });
        
        // Close mobile menu when clicking on links
        const mobileNavLinks = $$(SELECTORS.MOBILE_NAV_LINK);
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        });
    }
    
    openMobileMenu() {
        toggleElement(this.mobileNav, true);
        toggleElement(this.menuIcon, false);
        toggleElement(this.closeIcon, true);
        document.body.style.overflow = 'hidden';
    }
    
    closeMobileMenu() {
        toggleElement(this.mobileNav, false);
        toggleElement(this.menuIcon, true);
        toggleElement(this.closeIcon, false);
        document.body.style.overflow = '';
    }
    
    setupDesktopDropdowns() {
        this.dropdownItems.forEach(item => {
            const button = item.querySelector(SELECTORS.NAV_BUTTON);
            const menu = item.querySelector(SELECTORS.DROPDOWN_MENU);
            let timeoutId;

            // Show dropdown on hover
            item.addEventListener('mouseenter', () => {
                clearTimeout(timeoutId);
                item.classList.add(CSS_CLASSES.OPEN);
            });

            // Hide dropdown on mouse leave
            item.addEventListener('mouseleave', () => {
                timeoutId = setTimeout(() => {
                    item.classList.remove(CSS_CLASSES.OPEN);
                }, 100);
            });

            // Toggle dropdown on click (for touch devices)
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const isOpen = item.classList.contains(CSS_CLASSES.OPEN);
                
                // Close all other dropdowns
                this.closeAllDropdowns();
                
                // Toggle current dropdown
                if (!isOpen) {
                    item.classList.add(CSS_CLASSES.OPEN);
                }
            });

            // Close dropdown when clicking on menu items
            const menuItems = menu.querySelectorAll(SELECTORS.DROPDOWN_ITEM);
            menuItems.forEach(menuItem => {
                menuItem.addEventListener('click', () => {
                    item.classList.remove(CSS_CLASSES.OPEN);
                });
            });
        });
        
        // Close dropdowns when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest(SELECTORS.NAV_DROPDOWN)) {
                this.closeAllDropdowns();
            }
        });

        // Close dropdowns on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeAllDropdowns();
            }
        });
    }
    
    closeAllDropdowns() {
        this.dropdownItems.forEach(item => {
            item.classList.remove(CSS_CLASSES.OPEN);
        });
    }
    
    setupSmoothScroll() {
        $$(SELECTORS.ANCHOR_LINKS).forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = $(anchor.getAttribute('href'));
                if (target) {
                    const headerHeight = $(SELECTORS.HEADER).offsetHeight;
                    const targetPosition = target.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    setupHeaderScroll() {
        const header = $(SELECTORS.HEADER);
        if (!header) return;
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Add/remove shadow based on scroll position
            if (scrollTop > 10) {
                header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.boxShadow = 'none';
            }
        });
    }
}