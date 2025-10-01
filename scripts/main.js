import { Navigation } from './navigation.js';
import { FormHandler } from './forms.js';
import { AnimationManager } from './animations.js';

// Initialize all modules when DOM is ready
function init() {
    new Navigation();
    new FormHandler();
    new AnimationManager();
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Export for debugging purposes
window.TechSolutions = {
    Navigation,
    FormHandler,
    AnimationManager
};