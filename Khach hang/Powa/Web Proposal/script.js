// Navigation Logic
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.sidebar-menu a');
    const sections = document.querySelectorAll('.section-container');

    // Trigger initial animation for active section
    setTimeout(() => {
        const activeSection = document.querySelector('.section-container.active');
        if(activeSection) activeSection.classList.add('visible');
    }, 100);

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active from all links
            navLinks.forEach(nav => nav.classList.remove('active'));
            
            // Add active to clicked link
            link.classList.add('active');
            
            const targetId = link.getAttribute('data-target');
            
            // Hide all sections with fade out
            sections.forEach(section => {
                section.classList.remove('visible');
                
                // Wait for fade out to complete before display:none
                setTimeout(() => {
                    section.classList.remove('active');
                    
                    // Show target section
                    if(section.id === targetId) {
                        section.classList.add('active');
                        // Small delay to allow display:block to apply before animating opacity
                        setTimeout(() => {
                            section.classList.add('visible');
                        }, 50);
                    }
                }, 300); // 300ms matches CSS transition
            });
                // If main content has a scroll, reset it to top
            document.querySelector('.main-content').scrollTop = 0;
        });
    });

    // Initialize Ambient Canvas Background
    initAmbientCanvas();
    
    // Initialize Scroll Reveal
    setTimeout(initScrollReveal, 200);
});

// Scroll Reveal Logic
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    
    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, {
        threshold: 0.05, 
        rootMargin: "0px 0px -20px 0px"
    });

    revealElements.forEach(el => scrollObserver.observe(el));
    
    // Bulletproof Fallback for elements already on screen or if observer glitches on SPA nav
    setInterval(() => {
        const activeReveals = document.querySelectorAll('.section-container.active .reveal-on-scroll:not(.revealed)');
        activeReveals.forEach(el => {
            const rect = el.getBoundingClientRect();
            // Element is somewhere in the viewport
            if(rect.top < window.innerHeight && rect.bottom > 0) {
                el.classList.add('revealed');
            }
        });
    }, 500); // Check every 0.5s just in case
}

// Ambient Canvas Animation (Electric Nodes)
function initAmbientCanvas() {
    const canvas = document.getElementById('ambient-canvas');
    const ctx = canvas.getContext('2d');
    
    let width, height;
    let particles = [];
    
    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    
    window.addEventListener('resize', resize);
    resize();
    
    const particleCount = 60; // Adjust for density
    const connectionDistance = 150;
    
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 2 + 1;
            // Cyan/Blue electric colors
            this.color = Math.random() > 0.5 ? 'rgba(0, 240, 255, 0.8)' : 'rgba(16, 185, 129, 0.5)';
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            // Bounce off edges
            if(this.x < 0 || this.x > width) this.vx *= -1;
            if(this.y < 0 || this.y > height) this.vy *= -1;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.color;
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }
    
    for(let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        // Update and draw particles
        for(let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            
            // Draw connections
            for(let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx*dx + dy*dy);
                
                if(distance < connectionDistance) {
                    ctx.beginPath();
                    // Opacity based on distance
                    const opacity = 1 - (distance / connectionDistance);
                    ctx.strokeStyle = `rgba(0, 240, 255, ${opacity * 0.2})`;
                    ctx.lineWidth = 1;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        
        requestAnimationFrame(animate);
    }
    
    animate();
}
