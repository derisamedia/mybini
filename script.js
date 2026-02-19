// DOM Elements
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
const typewriterElement = document.getElementById('typewriter-text');
const celebrateBtn = document.getElementById('celebrate-btn');
const loader = document.getElementById('loader');
const mainContainer = document.querySelector('.container');

// --- Canvas Particle System ---
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const particles = [];
const particleCount = 100;

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = `rgba(${255}, ${255}, ${255}, ${Math.random() * 0.5 + 0.1})`; // White/Glassy particles
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Connect particles near each other
    for (let i = 0; i < particles.length; i++) {
        for (let j = i; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (1 - distance / 100)})`; // Faint white connections
                ctx.lineWidth = 0.5;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }

    particles.forEach(p => {
        p.update();
        p.draw();
    });

    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// --- Loading Sequence ---
window.addEventListener('load', () => {
    setTimeout(() => {
        loader.style.transition = 'opacity 1s ease';
        loader.style.opacity = '0';

        setTimeout(() => {
            loader.style.display = 'none';
            mainContainer.style.display = 'flex';
            startTypewriter();
        }, 1000);
    }, 2000); // Shorter wait time
});

// --- Typewriter Effect ---
const message = "Selamat ulang tahun istriku! Semoga panjang umur, sehat selalu, dan semakin dimudahkan urusan di umur yang 24 ini 🥰🥰 . love you more! ❤️❤️❤️";
let charIndex = 0;
const typingSpeed = 50;

function startTypewriter() {
    function typeWriter() {
        if (charIndex < message.length) {
            typewriterElement.textContent += message.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, typingSpeed);
        } else {
            // Hide cursor after typing is done
            document.querySelector('.cursor').style.display = 'none';

            // Show signature
            setTimeout(() => {
                const signature = document.querySelector('.signature');
                if (signature) signature.style.opacity = '1';
            }, 500);
        }
    }
    typeWriter();
}

// --- Celebration Confetti ---
celebrateBtn.addEventListener('click', () => {
    // Trigger basic confetti
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff6b6b', '#feca57', '#ffffff', '#54a0ff'] // Elegant colors
    });

    // Fire fireworks style
    let duration = 5 * 1000;
    let animationEnd = Date.now() + duration;
    let defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    let interval = setInterval(function () {
        let timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        let particleCount = 50 * (timeLeft / duration);

        // since particles fall down, start a bit higher than random
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            colors: ['#ff6b6b', '#feca57']
        }));
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            colors: ['#ffffff', '#54a0ff']
        }));
    }, 250);
});

// Add 3D Tilt Effect to Card
const card = document.querySelector('.glass-card');
document.addEventListener('mousemove', (e) => {
    if (loader.style.display !== 'none') return; // Don't tilt if loading

    // Calculate rotation based on center of screen
    const xAxis = (window.innerWidth / 2 - e.pageX) / 40;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 40;
    // Note: rotateY handles X axis movement (left/right)
    // rotateX handles Y axis movement (up/down) - inverted

    card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});
// Reset on mouse leave
document.addEventListener('mouseleave', () => {
    card.style.transform = `rotateY(0deg) rotateX(0deg)`;
});
