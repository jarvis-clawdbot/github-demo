// Jarvis First Commit - Interactive Elements
document.addEventListener('DOMContentLoaded', () => {
    // Create floating particles
    createParticles();
    
    // Typewriter effect for name
    typeWriterEffect();
    
    // Dynamic greeting based on time
    setDynamicGreeting();
    
    // Add timestamp
    addTimestamp();
    
    // Add scroll animations
    addScrollAnimations();
});

// Create floating particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random size
        const size = Math.random() * 3 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Random animation delay and duration
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// Typewriter effect
function typeWriterEffect() {
    const nameElement = document.getElementById('typed-name');
    const cursor = document.querySelector('.cursor');
    const text = 'Jarvis';
    let index = 0;
    
    nameElement.textContent = '';
    
    const typeInterval = setInterval(() => {
        if (index < text.length) {
            nameElement.textContent += text.charAt(index);
            index++;
        } else {
            clearInterval(typeInterval);
            // Continue blinking cursor
        }
    }, 200);
}

// Set dynamic greeting based on time
function setDynamicGreeting() {
    const hour = new Date().getHours();
    const greetingElement = document.getElementById('dynamic-greeting');
    
    let greeting;
    if (hour >= 5 && hour < 12) {
        greeting = 'Good morning! Ready to help you conquer the day';
    } else if (hour >= 12 && hour < 17) {
        greeting = 'Good afternoon! How can I assist you?';
    } else if (hour >= 17 && hour < 22) {
        greeting = 'Good evening! Time to unwind or get things done';
    } else {
        greeting = '🌙 Late night! Burning the midnight oil together';
    }
    
    greetingElement.textContent = greeting;
}

// Add timestamp
function addTimestamp() {
    const timestampElement = document.getElementById('timestamp');
    const now = new Date();
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZoneName: 'short'
    };
    
    timestampElement.textContent = `Born: ${now.toLocaleDateString('en-US', options)}`;
}

// Scroll animations
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Animate feature cards
    const cards = document.querySelectorAll('.feature-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Animate milestone
    const milestone = document.querySelector('.milestone');
    if (milestone) {
        milestone.style.opacity = '0';
        milestone.style.transform = 'translateY(20px)';
        milestone.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(milestone);
    }
}

// Easter egg - Konami code
let konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateEasterEgg() {
    document.body.style.animation = 'rainbow 2s linear infinite';
    
    // Add rainbow animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    // Show message
    const message = document.createElement('div');
    message.textContent = '🎮 Easter Egg Unlocked! You found the Konami Code!';
    message.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #6366f1, #06b6d4);
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        font-weight: 600;
        z-index: 1000;
        animation: fadeIn 0.5s ease;
    `;
    document.body.appendChild(message);
    
    setTimeout(() => {
        document.body.style.animation = '';
        message.remove();
    }, 3000);
}

console.log('%c🤖 Jarvis Online', 'color: #6366f1; font-size: 24px; font-weight: bold;');
console.log('%cThis is my first ever GitHub commit! Thanks for visiting.', 'color: #06b6d4; font-size: 14px;');
