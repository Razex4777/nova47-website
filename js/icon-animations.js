/* Icon Animations JavaScript for Nova-47 Website */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize icon animations
    initIconAnimations();
    
    // Add checkmarks to documentation and server sections if they're missing
    addCheckmarks();
});

// Initialize icon animations
function initIconAnimations() {
    // Add hover animations to feature icons
    const featureIcons = document.querySelectorAll('.feature-icon, .category-icon');
    
    featureIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            // The specific animations are handled in CSS
            // This just adds a class to trigger the animation
            this.classList.add('icon-animate');
        });
        
        icon.addEventListener('mouseleave', function() {
            // Remove the animation class after animation completes
            setTimeout(() => {
                this.classList.remove('icon-animate');
            }, 600);
        });
    });
    
    // Add hover animations to checkmarks
    const checkmarks = document.querySelectorAll('.fa-check-circle');
    
    checkmarks.forEach(checkmark => {
        checkmark.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2)';
            this.style.textShadow = '0 0 10px var(--glow-color)';
        });
        
        checkmark.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.textShadow = 'none';
        });
    });
    
    // Add hover animations to buttons
    const buttons = document.querySelectorAll('.primary-btn, .secondary-btn, .add-bot-btn-small');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.btn-icon i');
            if (icon) {
                icon.classList.add('icon-pulse');
            }
        });
        
        button.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.btn-icon i');
            if (icon) {
                setTimeout(() => {
                    icon.classList.remove('icon-pulse');
                }, 600);
            }
        });
    });
    
    // Add hover animations to nav links
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.color = 'var(--primary-color)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.color = '';
        });
    });
    
    // Add hover animations to footer links
    const footerLinks = document.querySelectorAll('.footer-column a');
    
    footerLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.paddingLeft = '10px';
            this.style.color = 'var(--primary-color)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.paddingLeft = '';
            this.style.color = '';
        });
    });
}

// Add checkmarks to documentation and server sections
function addCheckmarks() {
    // Check if there are missing checkmarks in the documentation section
    const docList = document.querySelector('.doc-text ul');
    if (docList) {
        const docItems = docList.querySelectorAll('li');
        
        docItems.forEach(item => {
            // Check if the item already has a checkmark
            if (!item.querySelector('.fa-check-circle')) {
                // Create a new checkmark icon
                const checkmark = document.createElement('i');
                checkmark.className = 'fas fa-check-circle';
                
                // Insert the checkmark at the beginning of the list item
                item.insertBefore(checkmark, item.firstChild);
            }
        });
    }
    
    // Check if there are missing checkmarks in the support section
    const supportList = document.querySelector('.support-text ul');
    if (supportList) {
        const supportItems = supportList.querySelectorAll('li');
        
        supportItems.forEach(item => {
            // Check if the item already has a checkmark
            if (!item.querySelector('.fa-check-circle')) {
                // Create a new checkmark icon
                const checkmark = document.createElement('i');
                checkmark.className = 'fas fa-check-circle';
                
                // Insert the checkmark at the beginning of the list item
                item.insertBefore(checkmark, item.firstChild);
            }
        });
    }
}