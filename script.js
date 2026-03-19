// ================================================
// UGADI 2026 - WEBSITE FUNCTIONALITY
// ================================================

// -------- 1. COUNTDOWN TIMER --------
function updateCountdown() {
    // Ugadi 2026: March 19, 2026 at 6:00 PM
    const ugadiDate = new Date('2026-03-19T18:30:00').getTime();
    const now = new Date().getTime();
    const distance = ugadiDate - now;

    if (distance < 0) {
        document.getElementById('countdown').innerHTML = `
            <div style="text-align: center; font-size: 1.8rem; color: #1B5E20; font-weight: 700; width: 100%;">
                🎉 Happy Ugadi! May it bring you endless joy! 🎉
            </div>
        `;
        let celebrationStarted = false;
        if (window.innerWidth < 768) {
            // Reduce animation load
            if (!celebrationStarted) {
                celebrationStarted = true;

                setInterval(createSinglePaper, 400); // smooth rain
            }
        } else {
            if (!celebrationStarted) {
                celebrationStarted = true;

                setInterval(createSinglePaper, 200); // smooth rain
            }
        }
        
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

// Update countdown immediately
updateCountdown();
// Update every second
setInterval(updateCountdown, 1000);


// -------- 2. SCROLL TO TOP BUTTON --------
const scrollBtn = document.getElementById('scrollBtn');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollBtn.classList.add('show');
    } else {
        scrollBtn.classList.remove('show');
    }
});

scrollBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


// -------- 3. SMOOTH SCROLL FOR ANCHOR LINKS --------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});


// -------- 4. FADE IN ANIMATION ON SCROLL --------
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = 'fadeIn 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe cards and sections
document.querySelectorAll('.wish-card, .message-card, .tradition-item').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});


// -------- 5. PAGE LOAD ANIMATION --------
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';
document.body.style.opacity = '1';


// -------- 6. SHARE WISHES FUNCTION --------
function shareWishes() {
    const message = "Happy Ugadi 2026! 🌿 May this year bring you success, health, happiness, love, growth, and peace. Celebrating with my besties! Check out my Ugadi wishes here!";
    
    // Try to use native share if available
    if (navigator.share) {
        navigator.share({
            title: 'Happy Ugadi 2026',
            text: message,
            url: window.location.href
        }).catch(err => console.log('Share error:', err));
    } else {
        // Fallback: Copy to clipboard
        navigator.clipboard.writeText(message + ' ' + window.location.href)
            .then(() => {
                alert('Wishes copied to clipboard! Share with your friends!');
            })
            .catch(err => {
                alert('Happy Ugadi! Share these wishes with your friends!');
            });
    }
}


// -------- 7. SEND MESSAGE FUNCTION --------
function sendMessage() {
    const message = "Happy Ugadi 2026! \n\nCheck out my wishes here:\n" + window.location.href;
    const phoneNumber = "+917975064424"; // include country code
    
    const encodedMessage = encodeURIComponent(message);

    // WhatsApp link
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    // Encode message for URL

    // Open WhatsApp
    window.open(whatsappURL, '_blank');
}


// -------- 8. BUTTON RIPPLE EFFECT --------
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.6)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'rippleEffect 0.6s ease-out';
        ripple.style.pointerEvents = 'none';

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation styles dynamically
if (!document.getElementById('ripple-styles')) {
    const style = document.createElement('style');
    style.id = 'ripple-styles';
    style.textContent = `
        @keyframes rippleEffect {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}


// -------- 9. PARALLAX EFFECT --------
const hero = document.querySelector('.hero');
const leaves = document.querySelectorAll('.leaf');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    leaves.forEach((leaf, index) => {
        leaf.style.transform = `translateY(${scrolled * (0.1 + index * 0.05)}px)`;
    });
});


// -------- 10. KEYBOARD NAVIGATION --------
document.addEventListener('keydown', (e) => {
    // Arrow keys for scrolling
    if (e.key === 'ArrowDown') {
        window.scrollBy({ top: 150, behavior: 'smooth' });
    }
    if (e.key === 'ArrowUp') {
        window.scrollBy({ top: -150, behavior: 'smooth' });
    }
});


// -------- 11. CARD HOVER SOUNDS (Optional - commented out) --------
// Uncomment if you want to add sound effects

// function playSound() {
//     const audio = new Audio('./assets/do_what_you_want-blow-water-bubbles-continuously-435765.mp3');
//     audio.play().catch(e => console.log('Audio play failed'));
// }

// document.querySelectorAll('.wish-card, .message-card').forEach(card => {
//     card.addEventListener('mouseover', playSound);
// });



// -------- 12. FORM VALIDATION (If you add forms) --------
// Add form handling here if needed


// -------- 13. PAGE LOAD EVENT --------
// window.addEventListener('DOMContentLoaded', () => {
//     console.log('🌿 Happy Ugadi 2026! Welcome to the celebration website!');
//     // Initialize any additional logic here
// });


// -------- 14. VISIBILITY CHANGE EVENT --------
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden
        document.title = 'Come back! Ugadi awaits! 🌿';
    } else {
        // Page is visible
        document.title = 'Happy Ugadi 2026 - Best Wishes for My Friends';
    }
});


// -------- 15. RANDOM MOTIVATIONAL MESSAGE --------
// const messages = [
//     "You have the power to create amazing things! 💪",
//     "Believe in yourself, you're capable of greatness! ✨",
//     "Every day is a new opportunity! 🌟",
//     "Spread joy and positivity everywhere! 😊",
//     "You are stronger than you think! 💚",
//     "Make today count! 🎯",
//     "Life is what you make it! 🌈",
//     "Celebrate yourself! 🎉"
// ];

// function getRandomMessage() {
//     return messages[Math.floor(Math.random() * messages.length)];
// }

// // Log a random message every 30 seconds
// setInterval(() => {
//     console.log('💬 Daily motivation: ' + getRandomMessage());
// }, 30000);

function createSinglePaper() {
    const container = document.getElementById('paper-container');

    // 🚫 LIMIT papers
    if (container.childElementCount > 40) return;

    const paper = document.createElement('div');
    paper.classList.add('paper');

    paper.style.left = Math.random() * 100 + 'vw';
    paper.style.width = Math.random() * 10 + 5 + 'px';
    paper.style.height = Math.random() * 15 + 5 + 'px';
    paper.style.animationDuration = Math.random() * 3 + 2 + 's';

    paper.style.backgroundColor = `rgba(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255}, 0.8)`;

    container.appendChild(paper);

    setTimeout(() => paper.remove(), 5000);
}




//Crackers working
// function launchCracker() {
//     const container = document.getElementById('cracker-container');

//     // Create rocket
//     const cracker = document.createElement('div');
//     cracker.classList.add('cracker');

//     // Random horizontal position
//     cracker.style.left = Math.random() * 100 + 'vw';

//     // Random color
//     const color = `rgba(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255}, 1)`;
//     cracker.style.backgroundColor = color;

//     container.appendChild(cracker);

//     // After launch, explode
//     setTimeout(() => {
//         const rect = cracker.getBoundingClientRect();
//         createExplosion(rect.left, rect.top, color);
//         cracker.remove();
//     }, 800);
// }

// //Explosion effect

// function createExplosion(x, y, color) {
//     const container = document.getElementById('cracker-container');

//     for (let i = 0; i < 20; i++) {
//         const spark = document.createElement('div');
//         spark.classList.add('spark');

//         spark.style.left = x + 'px';
//         spark.style.top = y + 'px';
//         spark.style.backgroundColor = color;

//         // Random direction
//         const angle = Math.random() * 2 * Math.PI;
//         const distance = Math.random() * 100;

//         spark.style.setProperty('--x', Math.cos(angle) * distance + 'px');
//         spark.style.setProperty('--y', Math.sin(angle) * distance + 'px');

//         container.appendChild(spark);

//         setTimeout(() => spark.remove(), 1000);
//     }
// }

// //Auto launch
// setInterval(() => {
//     launchCracker();
// }, 1200);