// Cursor following effect
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Typing effect for greeting
const greetingText = "Hey You Know What! You're the most adorable human i ever met! 💖";
const greetingElement = document.querySelector('.greeting');
let charIndex = 0;

function typeGreeting() {
    if (charIndex < greetingText.length) {
        greetingElement.textContent += greetingText.charAt(charIndex);
        charIndex++;
        setTimeout(typeGreeting, 100);
    }
}

// Create floating elements
const floatingElements = ['💖', '✨', '🌸', '💫', '💕'];
function createFloating() {
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = floatingElements[Math.floor(Math.random() * floatingElements.length)];
    element.style.left = Math.random() * 100 + 'vw';
    element.style.top = Math.random() * 100 + 'vh';
    element.style.fontSize = (Math.random() * 20 + 20) + 'px';
    document.body.appendChild(element);

    gsap.to(element, {
        y: -500,
        x: Math.random() * 100 - 50,
        rotation: Math.random() * 360,
        duration: Math.random() * 5 + 5,
        opacity: 1,
        ease: "none",
        onComplete: () => element.remove()
    });
}

// Initialize animations
window.addEventListener('load', () => {
    // Title animation
    gsap.to('h1', {
        opacity: 1,
        duration: 1,
        y: 20,
        ease: "bounce.out"
    });

    // Button animation
    gsap.to('.cta-button', {
        opacity: 1,
        duration: 1,
        y: -20,
        ease: "back.out"
    });

    // Start typing effect
    typeGreeting();

    // Create floating elements periodically
    setInterval(createFloating, 1000);
});

// Let the button playfully dodge the pointer three times, then settle down.
const enterButton = document.querySelector('.cta-button');
let dodgeCount = 0;
let isDodging = false;

enterButton.addEventListener('mouseenter', () => {
    if (dodgeCount >= 3 || isDodging) return;

    dodgeCount += 1;
    isDodging = true;

    const buttonRect = enterButton.getBoundingClientRect();
    const padding = 24;
    const maxX = Math.max(padding, window.innerWidth - buttonRect.width - padding);
    const maxY = Math.max(padding, window.innerHeight - buttonRect.height - padding);
    const targetX = padding + Math.random() * (maxX - padding);
    const targetY = padding + Math.random() * (maxY - padding);

    // GSAP offsets are relative to the button's original layout position.
    const currentX = Number(gsap.getProperty(enterButton, 'x')) || 0;
    const currentY = Number(gsap.getProperty(enterButton, 'y')) || 0;
    const offsetX = targetX - buttonRect.left;
    const offsetY = targetY - buttonRect.top;

    gsap.to(enterButton, {
        x: currentX + offsetX,
        y: currentY + offsetY,
        scale: 1.04,
        duration: 0.55,
        ease: 'back.out(1.5)',
        onComplete: () => {
            isDodging = false;
            if (dodgeCount === 3) {
                enterButton.textContent = 'Okay, you got me...💕';
                gsap.to(enterButton, { scale: 1, duration: 0.25, ease: 'power2.out' });
            }
        }
    });
});

enterButton.addEventListener('click', () => {
    if (dodgeCount < 3) return;

    gsap.to('body', {
        opacity: 0,
        duration: 1,
        onComplete: () => {
            window.location.href = 'cause.html';
        }
    });
});
