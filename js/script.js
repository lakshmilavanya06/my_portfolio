// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.innerHTML = navLinks.classList.contains('active') ? 
        '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme preference
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        localStorage.setItem('theme', 'light');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Scroll Down Button
const scrollDown = document.getElementById('scrollDown');
scrollDown.addEventListener('click', () => {
    document.querySelector('#about').scrollIntoView({
        behavior: 'smooth'
    });
});

// Back to Top Button
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Toggle certification visibility
document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('click', function() {
        // Close all other open certifications
        document.querySelectorAll('.skill-card').forEach(otherCard => {
            if (otherCard !== this) {
                otherCard.classList.remove('active');
            }
        });
        
        // Toggle current card
        this.classList.toggle('active');
    });
});

// Pixel Image Hover Effect
const profileImage = document.getElementById('profileImage');
// Replace these with your actual image URLs
const seriousImage = 'https://via.placeholder.com/200x200';
const smilingImage = 'https://via.placeholder.com/200x200/ff0000';

// Convert images to pixelated versions
function pixelateImage(imageUrl, callback) {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.onload = function() {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const size = 10; // Pixel size
        
        canvas.width = img.width;
        canvas.height = img.height;
        
        // Draw small version
        const smallWidth = Math.floor(img.width / size);
        const smallHeight = Math.floor(img.height / size);
        
        ctx.drawImage(img, 0, 0, smallWidth, smallHeight);
        
        // Enlarge back to original size
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(canvas, 0, 0, smallWidth, smallHeight, 0, 0, img.width, img.height);
        
        callback(canvas.toDataURL());
    };
    img.src = imageUrl;
}

// Set initial images (you'll replace these with your actual images)
pixelateImage(seriousImage, function(pixelated) {
    profileImage.src = pixelated;
});

let pixelatedSmiling = '';
pixelateImage(smilingImage, function(pixelated) {
    pixelatedSmiling = pixelated;
});

profileImage.addEventListener('mouseenter', () => {
    if (pixelatedSmiling) {
        profileImage.src = pixelatedSmiling;
    }
});

profileImage.addEventListener('mouseleave', () => {
    pixelateImage(seriousImage, function(pixelated) {
        profileImage.src = pixelated;
    });
});

// Surprise Button
const surpriseBtn = document.getElementById('surpriseBtn');
surpriseBtn.addEventListener('click', () => {
    // Create confetti
    for (let i = 0; i < 100; i++) {
        createConfetti();
    }
    
    // Play a fun sound (optional)
    const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-achievement-bell-600.mp3');
    audio.play();
    
    // Show a message
    alert("🎉 Surprise! You're awesome! Thanks for checking out my portfolio!");
});

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    
    // Random properties
    const colors = ['#6c5ce7', '#fd79a8', '#00b894', '#fdcb6e', '#e17055'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const randomSize = Math.random() * 10 + 5;
    const randomLeft = Math.random() * window.innerWidth;
    const randomAnimationDuration = Math.random() * 3 + 2;
    
    confetti.style.width = `${randomSize}px`;
    confetti.style.height = `${randomSize}px`;
    confetti.style.backgroundColor = randomColor;
    confetti.style.left = `${randomLeft}px`;
    confetti.style.animationDuration = `${randomAnimationDuration}s`;
    
    document.body.appendChild(confetti);
    
    // Remove confetti after animation
    setTimeout(() => {
        confetti.remove();
    }, randomAnimationDuration * 1000);
}

// Form Submission (Formspree)
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    const formData = new FormData(contactForm);

    try {
        const response = await fetch("https://formspree.io/f/mldlalbk", {
            method: "POST",
            body: formData,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            alert(`Thank you, ${formData.get('name')}! Your message has been sent.`);
            contactForm.reset();
        } else {
            alert("Oops! Something went wrong. Please try again.");
        }
    } catch (error) {
        alert("Error sending message. Check your internet connection.");
    }
});

// Floating elements animation
const floatingElements = document.querySelectorAll('.floating-element');
floatingElements.forEach((el, index) => {
    // Randomize initial position and animation
    const randomX = Math.random() * 20 - 10;
    const randomY = Math.random() * 20 - 10;
    const randomDuration = Math.random() * 20 + 20;
    const randomDelay = Math.random() * 10;
    
    el.style.transform = `translate(${randomX}px, ${randomY}px)`;
    el.style.animationDuration = `${randomDuration}s`;
    el.style.animationDelay = `${randomDelay}s`;
});

// Scroll animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

document.querySelectorAll('section, .project-card, .timeline-item, .skill-card').forEach(section => {
    observer.observe(section);
});
