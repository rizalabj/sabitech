import { $, showNotification, validateForm } from './utils.js';
import { SELECTORS } from './constants.js';

export class FormHandler {
    constructor() {
        this.contactForm = $(SELECTORS.CONTACT_FORM);
        this.init();
    }
    
    init() {
        if (this.contactForm) {
            this.setupContactForm();
        }
    }
    
    setupContactForm() {
        this.contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleContactSubmission();
        });
    }
    
    async handleContactSubmission() {
        // Get form data
        const formData = new FormData(this.contactForm);
        const data = Object.fromEntries(formData);
        
        // Validate form
        const errors = validateForm(data);
        if (errors.length > 0) {
            showNotification(errors[0], 'error');
            return;
        }
        
        // Show loading state
        const submitButton = this.contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        
        try {
            // Simulate API call
            await this.simulateSubmission(data);
            
            showNotification('Thank you! Your message has been sent successfully.', 'success');
            this.contactForm.reset();
        } catch (error) {
            showNotification('Sorry, there was an error sending your message. Please try again.', 'error');
        } finally {
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }
    }
    
    simulateSubmission(data) {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log('Form submitted:', data);
                resolve();
            }, 2000);
        });
    }
}