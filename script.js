// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Google Reviews Integration
// Replace 'YOUR_PLACE_ID' with your actual Google Place ID
// Replace 'YOUR_API_KEY' with your Google Places API key

async function loadGoogleReviews() {
    const placeId = 'YOUR_PLACE_ID'; // Get this from Google My Business
    const apiKey = 'YOUR_API_KEY'; // Get this from Google Cloud Console
    
    // Note: For security, it's better to use a backend proxy for API calls
    // This is a simplified example
    
    try {
        const response = await fetch(
            `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=reviews&key=${apiKey}`
        );
        
        const data = await response.json();
        
        if (data.result && data.result.reviews) {
            displayReviews(data.result.reviews);
        }
    } catch (error) {
        console.error('Error loading reviews:', error);
        // Keep the placeholder review if loading fails
    }
}

function displayReviews(reviews) {
    const container = document.getElementById('reviewsContainer');
    container.innerHTML = '';
    
    // Display up to 4 reviews
    const displayReviews = reviews.slice(0, 4);
    
    displayReviews.forEach(review => {
        const reviewCard = document.createElement('div');
        reviewCard.className = 'review-card';
        
        const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
        
        reviewCard.innerHTML = `
            <div class="stars">${stars}</div>
            <p class="review-text">${review.text}</p>
            <p class="review-author">- ${review.author_name}</p>
        `;
        
        container.appendChild(reviewCard);
    });
}

// Uncomment the line below when you have your API credentials
// loadGoogleReviews();

// Smooth Scrolling for anchor links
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