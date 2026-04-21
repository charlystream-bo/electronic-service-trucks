// Master Interaction Logic
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    follower.animate({
        left: `${e.clientX}px`,
        top: `${e.clientY}px`
    }, { duration: 600, fill: "forwards" });
});

// Interactive Elements Hover
document.querySelectorAll('.card-glass, .btn-neon, .sw-item').forEach(el => {
    el.addEventListener('mouseenter', () => {
        follower.style.transform = 'scale(2)';
        follower.style.background = 'rgba(255, 255, 255, 0.1)';
        follower.style.borderColor = 'rgba(255, 255, 255, 0.5)';
    });
    el.addEventListener('mouseleave', () => {
        follower.style.transform = 'scale(1)';
        follower.style.background = 'transparent';
        follower.style.borderColor = 'var(--primary)';
    });
});

// Scroll Reveal Implementation
const reveal = () => {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        const revealPoint = 100;

        if (revealTop < windowHeight - revealPoint) {
            el.classList.add('active');
        }
    });
};

window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);
reveal(); // Initial check

// Parallax Effect for Hero
window.addEventListener('scroll', () => {
    const scroll = window.pageYOffset;
    const heroImg = document.querySelector('.hero-bg img');
    if (heroImg) {
        heroImg.style.transform = `scale(1.1) translateY(${scroll * 0.3}px)`;
    }
});
