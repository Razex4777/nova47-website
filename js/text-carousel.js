/* Text Carousel Animation Script */

document.addEventListener('DOMContentLoaded', function() {
    // Find the subtitle element
    const subtitleElement = document.querySelector('.subtitle');
    
    if (!subtitleElement) return;
    
    // Get the original subtitle text
    const originalText = subtitleElement.textContent;
    
    // Create array of phrases related to Nova-47 features
    const phrases = [
        "The Ultimate AI-Powered Discord Bot",
        "Advanced AI Chatbot with Memory",
        "Stunning AI Image Generation",
        "Complete Economy & Business System",
        "Cross-Server Networking Features",
        "Customizable AI Characters",
        "Engaging Leveling & XP System",
        "Premium Image Generation Tools",
        "Virtual Currency & Marketplace",
        "Your All-in-One Discord Solution"
    ];
    
    // Create the carousel container
    const carouselContainer = document.createElement('div');
    carouselContainer.className = 'text-carousel-container';
    
    // Create the carousel
    const carousel = document.createElement('div');
    carousel.className = 'text-carousel';
    
    // Add carousel items
    phrases.forEach(phrase => {
        const item = document.createElement('div');
        item.className = 'text-carousel-item';
        item.textContent = phrase;
        carousel.appendChild(item);
    });
    
    // Replace the subtitle with the carousel
    carouselContainer.appendChild(carousel);
    subtitleElement.parentNode.replaceChild(carouselContainer, subtitleElement);
    
    // Initialize the carousel
    let currentIndex = 0;
    const items = carousel.querySelectorAll('.text-carousel-item');
    
    // Show the first item
    items[currentIndex].classList.add('active');
    
    // Function to rotate the carousel
    function rotateCarousel() {
        // Remove active class and add fade-out class to current item
        items[currentIndex].classList.remove('active');
        items[currentIndex].classList.add('fade-out');
        
        // Update index
        currentIndex = (currentIndex + 1) % items.length;
        
        // Remove fade-out class from all items after animation completes
        setTimeout(() => {
            items.forEach(item => item.classList.remove('fade-out'));
            
            // Add active class to new current item
            items[currentIndex].classList.add('active');
        }, 600); // Half of the transition time for a smoother effect
    }
    
    // Set interval to rotate carousel every 1.2 seconds
    setInterval(rotateCarousel, 3000);
});