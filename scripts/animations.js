import { $$, createRipple } from './utils.js';
import { SELECTORS, OBSERVER_OPTIONS } from './constants.js';

export class AnimationManager {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupScrollAnimations();
        this.setupButtonEffects();
    }
    
    setupScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, OBSERVER_OPTIONS);

        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.observeElements(observer);
            });
        } else {
            this.observeElements(observer);
        }
    }
    
    observeElements(observer) {
        const animatedElements = $$(SELECTORS.ANIMATED_ELEMENTS);
        
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }
    
    setupButtonEffects() {
        $$(SELECTORS.BUTTONS).forEach(button => {
            button.addEventListener('click', (e) => {
                createRipple(button, e);
            });
        });
    }
}