document.addEventListener('DOMContentLoaded', function() {
    // Navigation Sticky Logic
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Carousel Logic (Only runs if elements exist, i.e., on Homepage)
    const quotes = document.querySelectorAll('.quote-item');
    if (quotes.length > 0) {
        let currentQuote = 0;
        
        // Show first quote initially
        quotes[0].classList.add('active');

        setInterval(() => {
            // Hide current
            quotes[currentQuote].classList.remove('active');
            
            // Calculate next
            currentQuote = (currentQuote + 1) % quotes.length;
            
            // Show next
            quotes[currentQuote].classList.add('active');
        }, 3000);
    }
});
