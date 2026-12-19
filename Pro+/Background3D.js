/* ============================================
   3D BACKGROUND EFFECTS - PARTICLE SYSTEM
   ============================================
   This file creates interactive particle effects
   and enhances the 3D background animations
   ============================================ */

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    initParticleSystem();
    initMouseInteraction();
    initScrollEffects();
});

// ==========================================
// PARTICLE SYSTEM
// ==========================================
function initParticleSystem() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Particle array
    const particles = [];
    const particleCount = 80;
    
    // Particle class
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.2;
            this.color = this.getRandomColor();
        }
        
        getRandomColor() {
            const colors = [
                'rgba(102, 126, 234,',
                'rgba(118, 75, 162,',
                'rgba(240, 147, 251,',
                'rgba(79, 172, 254,',
                'rgba(255, 255, 255,'
            ];
            return colors[Math.floor(Math.random() * colors.length)];
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            // Wrap around screen
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color + this.opacity + ')';
            ctx.fill();
            
            // Add glow effect
            ctx.shadowBlur = 15;
            ctx.shadowColor = this.color + '0.8)';
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }
    
    // Create particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    // Connect nearby particles
    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 120) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(255, 255, 255, ${0.15 * (1 - distance / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        connectParticles();
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Resize canvas on window resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ==========================================
// MOUSE INTERACTION WITH BACKGROUND
// ==========================================
function initMouseInteraction() {
    const orbs = document.querySelectorAll('.orb');
    const shapes = document.querySelectorAll('.shape-3d');
    const icons = document.querySelectorAll('.icon');
    
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        // Move orbs based on mouse position
        orbs.forEach((orb, index) => {
            const speed = (index + 1) * 0.02;
            const x = (mouseX - window.innerWidth / 2) * speed;
            const y = (mouseY - window.innerHeight / 2) * speed;
            
            // Get the current animation transform and add mouse movement
            const currentTransform = orb.style.transform || '';
            orb.style.transform = `translate(${x}px, ${y}px)`;
            orb.style.transition = 'transform 0.5s ease-out';
        });
        
        // Rotate shapes based on mouse
        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 0.05;
            const rotateX = (mouseY - window.innerHeight / 2) * speed;
            const rotateY = (mouseX - window.innerWidth / 2) * speed;
            
            shape.style.transform = `rotate3d(1, 1, 1, ${rotateX + rotateY}deg)`;
        });
        
        // Move icons away from cursor
        icons.forEach(icon => {
            const rect = icon.getBoundingClientRect();
            const iconX = rect.left + rect.width / 2;
            const iconY = rect.top + rect.height / 2;
            
            const dx = iconX - mouseX;
            const dy = iconY - mouseY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 200) {
                const force = (200 - distance) / 200;
                const moveX = (dx / distance) * force * 30;
                const moveY = (dy / distance) * force * 30;
                
                icon.style.transform = `translate(${moveX}px, ${moveY}px) rotate(${force * 20}deg)`;
            } else {
                icon.style.transform = 'translate(0, 0) rotate(0deg)';
            }
        });
    });
}

// ==========================================
// SCROLL-BASED PARALLAX EFFECTS
// ==========================================
function initScrollEffects() {
    const waves = document.querySelectorAll('.wave');
    const shapes = document.querySelectorAll('.shape-3d');
    const grid = document.querySelector('.grid-3d');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        // Move waves at different speeds
        waves.forEach((wave, index) => {
            const speed = (index + 1) * 0.1;
            wave.style.transform = `translateY(${scrolled * speed}px)`;
        });
        
        // Rotate shapes on scroll
        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 0.2;
            shape.style.transform = `rotate3d(1, 1, 1, ${scrolled * speed}deg)`;
        });
        
        // Move grid on scroll
        if (grid) {
            grid.style.transform = `perspective(1000px) rotateX(60deg) translateY(${scrolled * 0.1}px)`;
        }
    });
}

// ==========================================
// RANDOM PARTICLE BURST ON CLICK
// ==========================================
document.addEventListener('click', (e) => {
    createParticleBurst(e.clientX, e.clientY);
});

function createParticleBurst(x, y) {
    const burstContainer = document.createElement('div');
    burstContainer.style.position = 'fixed';
    burstContainer.style.left = x + 'px';
    burstContainer.style.top = y + 'px';
    burstContainer.style.pointerEvents = 'none';
    burstContainer.style.zIndex = '9999';
    document.body.appendChild(burstContainer);
    
    // Create burst particles
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '8px';
        particle.style.height = '8px';
        particle.style.borderRadius = '50%';
        particle.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
        particle.style.boxShadow = `0 0 10px ${particle.style.background}`;
        
        const angle = (Math.PI * 2 * i) / 15;
        const velocity = 100 + Math.random() * 100;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        burstContainer.appendChild(particle);
        
        // Animate particle
        let posX = 0, posY = 0;
        let opacity = 1;
        
        const animateParticle = () => {
            posX += vx * 0.016;
            posY += vy * 0.016;
            opacity -= 0.02;
            
            particle.style.transform = `translate(${posX}px, ${posY}px)`;
            particle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animateParticle);
            } else {
                particle.remove();
            }
        };
        
        animateParticle();
    }
    
    // Remove container after animation
    setTimeout(() => {
        burstContainer.remove();
    }, 2000);
}

// ==========================================
// WEATHER-BASED BACKGROUND CHANGES
// ==========================================
window.changeBackgroundForWeather = function(weatherId) {
    const background = document.querySelector('.background-3d');
    if (!background) return;
    
    // Clear existing weather effects
    const existingEffects = document.querySelectorAll('.weather-effect');
    existingEffects.forEach(effect => effect.remove());
    
    // Add weather-specific effects
    if (weatherId >= 200 && weatherId < 300) {
        // Thunderstorm - Add lightning effect
        addLightningEffect();
    } else if (weatherId >= 300 && weatherId < 600) {
        // Rain - Add rain effect
        addRainEffect();
    } else if (weatherId >= 600 && weatherId < 700) {
        // Snow - Add snow effect
        addSnowEffect();
    } else if (weatherId === 800) {
        // Clear - Add sun rays
        addSunRays();
    }
};

function addLightningEffect() {
    const lightning = document.createElement('div');
    lightning.className = 'weather-effect lightning-effect';
    lightning.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(255, 255, 255, 0);
        pointer-events: none;
        z-index: 1;
    `;
    document.body.appendChild(lightning);
    
    setInterval(() => {
        lightning.style.background = 'rgba(255, 255, 255, 0.8)';
        setTimeout(() => {
            lightning.style.background = 'rgba(255, 255, 255, 0)';
        }, 100);
    }, 3000 + Math.random() * 5000);
}

function addRainEffect() {
    const rain = document.createElement('div');
    rain.className = 'weather-effect rain-effect';
    rain.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
    `;
    
    for (let i = 0; i < 100; i++) {
        const drop = document.createElement('div');
        drop.style.cssText = `
            position: absolute;
            width: 2px;
            height: 20px;
            background: linear-gradient(transparent, rgba(255, 255, 255, 0.6));
            left: ${Math.random() * 100}%;
            top: -20px;
            animation: rainFall ${1 + Math.random()}s linear infinite;
            animation-delay: ${Math.random() * 2}s;
        `;
        rain.appendChild(drop);
    }
    
    document.body.appendChild(rain);
    
    // Add rain animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainFall {
            to { transform: translateY(100vh); }
        }
    `;
    document.head.appendChild(style);
}

function addSnowEffect() {
    const snow = document.createElement('div');
    snow.className = 'weather-effect snow-effect';
    snow.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
    `;
    
    for (let i = 0; i < 50; i++) {
        const flake = document.createElement('div');
        flake.textContent = '❄';
        flake.style.cssText = `
            position: absolute;
            color: rgba(255, 255, 255, 0.8);
            font-size: ${10 + Math.random() * 20}px;
            left: ${Math.random() * 100}%;
            top: -20px;
            animation: snowFall ${5 + Math.random() * 10}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        snow.appendChild(flake);
    }
    
    document.body.appendChild(snow);
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes snowFall {
            to { 
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

function addSunRays() {
    const sunRays = document.createElement('div');
    sunRays.className = 'weather-effect sun-rays';
    sunRays.style.cssText = `
        position: fixed;
        top: -50%;
        left: 50%;
        width: 200%;
        height: 200%;
        background: conic-gradient(
            from 0deg,
            transparent 0deg,
            rgba(255, 215, 0, 0.1) 10deg,
            transparent 20deg,
            transparent 40deg,
            rgba(255, 215, 0, 0.1) 50deg,
            transparent 60deg
        );
        pointer-events: none;
        z-index: 1;
        animation: rotateSunRays 30s linear infinite;
        transform-origin: center;
    `;
    
    document.body.appendChild(sunRays);
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rotateSunRays {
            to { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
}

console.log('✨ 3D Background Effects Initialized!');
