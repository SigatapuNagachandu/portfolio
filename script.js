/* ===== SCRIPT.JS – Portfolio Interactions ===== */

// ─── Resume Modal ─────────────────────────────────────────
// (wired up at bottom of file)

// ─── Particles ───────────────────────────────────────────
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let W, H;
let mouse = { x: -9999, y: -9999 };

function resizeCanvas() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

document.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

function createParticle() {
    return {
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 2 + 0.3,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.5 + 0.1,
        baseAlpha: 0,
        pulse: Math.random() * Math.PI * 2,
    };
}

for (let i = 0; i < 150; i++) particles.push(createParticle());

function animateParticles() {
    ctx.clearRect(0, 0, W, H);

    particles.forEach(p => {
        p.x += p.dx;
        p.y += p.dy;
        p.pulse += 0.02;
        if (p.x < 0 || p.x > W) p.dx *= -1;
        if (p.y < 0 || p.y > H) p.dy *= -1;

        // Mouse repulsion
        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mDist < 100) {
            const force = (100 - mDist) / 100;
            p.x += mdx * force * 0.02;
            p.y += mdy * force * 0.02;
        }

        const alpha = p.alpha * (0.7 + 0.3 * Math.sin(p.pulse));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(167,139,250,${alpha})`;
        ctx.fill();
    });

    // Connections
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = `rgba(167,139,250,${0.08 * (1 - dist / 120)})`;
                ctx.lineWidth = 0.6;
                ctx.stroke();
            }
        }
    }

    requestAnimationFrame(animateParticles);
}
animateParticles();

// ─── Navbar scroll effect ─────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    document.getElementById('back-to-top').classList.toggle('show', window.scrollY > 400);
});

// ─── Hamburger menu ───────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
    } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
}));

// ─── Active nav link on scroll ───────────────────────────
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
const observerNav = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navAnchors.forEach(a => a.classList.remove('active'));
            const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
            if (active) active.classList.add('active');
        }
    });
}, { threshold: 0.3 });
sections.forEach(s => observerNav.observe(s));

// ─── Typed text animation ─────────────────────────────────
const phrases = [
    'responsive web apps.',
    'AI-powered solutions.',
    'efficient algorithms.',
    'seamless experiences.',
    'clean, elegant code.',
];
let phraseIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById('typed-text');

function typeLoop() {
    const current = phrases[phraseIdx];
    if (!deleting) {
        typedEl.textContent = current.slice(0, ++charIdx);
        if (charIdx === current.length) {
            deleting = true;
            setTimeout(typeLoop, 2200);
            return;
        }
    } else {
        typedEl.textContent = current.slice(0, --charIdx);
        if (charIdx === 0) {
            deleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
        }
    }
    setTimeout(typeLoop, deleting ? 45 : 75);
}
typeLoop();

// ─── Scroll reveal ───────────────────────────────────────
const revealEls = document.querySelectorAll(
    '.glass-card, .timeline-item, .section-header, .project-card, .cert-card, .training-card, .achievement-card'
);
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), 80);
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObserver.observe(el));

// ─── Contact form ─────────────────────────────────────────
document.getElementById('contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const message = document.getElementById('form-message').value.trim();
    const response = document.getElementById('form-response');
    const btn = document.getElementById('form-submit');

    if (!name || !email || !message) {
        response.textContent = '⚠️ Please fill in all required fields.';
        response.style.color = '#e87070';
        return;
    }

    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
        response.textContent = `✅ Thanks ${name}! Your message has been received. I'll get back to you soon.`;
        response.style.color = '#a78bfa';
        btn.textContent = 'Send Message ✉️';
        btn.disabled = false;
        this.reset();
    }, 1500);
});

// ─── Back to top ────────────────────────────────────────
document.getElementById('back-to-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─── Counter animation for stats ────────────────────────
function animateCounter(el, target, suffix = '') {
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = Number.isInteger(target) ? Math.floor(current) + suffix : current.toFixed(1) + suffix;
    }, 20);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            document.querySelector('.stat:nth-child(1) .stat-num') && animateCounter(document.querySelector('.stat:nth-child(1) .stat-num'), 3, '+');
            document.querySelector('.stat:nth-child(2) .stat-num') && animateCounter(document.querySelector('.stat:nth-child(2) .stat-num'), 4, '');
            document.querySelector('.stat:nth-child(3) .stat-num') && animateCounter(document.querySelector('.stat:nth-child(3) .stat-num'), 6.3, '');
            statsObserver.disconnect();
        }
    });
}, { threshold: 0.3 });
const statsSection = document.querySelector('.about-stats');
if (statsSection) statsObserver.observe(statsSection);

// ─── Stagger card animations ────────────────────────────
document.querySelectorAll('.projects-grid, .skills-grid, .certs-grid, .achievements-grid').forEach(grid => {
    Array.from(grid.children).forEach((card, i) => {
        card.style.transitionDelay = `${i * 0.12}s`;
    });
});

// ─── 3D Tilt on cards ───────────────────────────────────
const tiltCards = document.querySelectorAll('.project-card.glass-card, .achievement-card.glass-card');
tiltCards.forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const rotateX = ((y - cy) / cy) * -12;
        const rotateY = ((x - cx) / cx) * 12;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        card.style.transition = 'transform 0.08s ease, box-shadow 0.08s ease';
        card.style.boxShadow = `${-rotateY * 2.5}px ${rotateX * 2.5}px 50px rgba(167,139,250,0.25)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateY(0)';
        card.style.transition = 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.6s ease';
        card.style.boxShadow = '';
    });
});

// ─── Ripple effect on buttons ────────────────────────────
document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function (e) {
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        const wave = document.createElement('span');
        wave.className = 'ripple-wave';
        wave.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;
        this.appendChild(wave);
        setTimeout(() => wave.remove(), 700);
    });
});

// ─── Magnetic button effect ──────────────────────────────
document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px) translateY(-3px)`;
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
        btn.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
        setTimeout(() => { btn.style.transition = ''; }, 500);
    });
});

// (Cursor trail removed per user request)

// ─── Hero geo parallax on mouse ──────────────────────────
const heroGeo = document.getElementById('hero-geo');
if (heroGeo) {
    document.addEventListener('mousemove', e => {
        const xShift = (e.clientX / window.innerWidth - 0.5) * 20;
        const yShift = (e.clientY / window.innerHeight - 0.5) * 20;
        heroGeo.style.transform = `translate(${xShift}px, ${yShift}px)`;
        heroGeo.style.transition = 'transform 0.8s ease';
    });
}

// ─── Section entrance number counter ────────────────────
// Animate project numbers from 0 to n
const projectCards = document.querySelectorAll('.project-card');
const projectObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('proj-visible');
        }
    });
}, { threshold: 0.2 });
projectCards.forEach(card => projectObserver.observe(card));

// ─── Skill tag wave animation on section enter ──────────
const skillsSection = document.getElementById('skills');
let skillsAnimated = false;
const skillsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !skillsAnimated) {
            skillsAnimated = true;
            const tags = document.querySelectorAll('.skill-tag');
            tags.forEach((tag, i) => {
                tag.style.opacity = '0';
                tag.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    tag.style.transition = `opacity 0.4s ease, transform 0.4s cubic-bezier(0.34,1.56,0.64,1)`;
                    tag.style.opacity = '1';
                    tag.style.transform = 'translateY(0)';
                }, i * 60);
            });
        }
    });
}, { threshold: 0.2 });
if (skillsSection) skillsObserver.observe(skillsSection);

// ─── Smooth horizontal scroll for certs on mobile ───────
const certsGrid = document.querySelector('.certs-grid');
if (certsGrid && window.innerWidth < 600) {
    certsGrid.style.overflowX = 'auto';
    certsGrid.style.display = 'flex';
    certsGrid.style.flexWrap = 'nowrap';
    certsGrid.querySelectorAll('.cert-card').forEach(c => {
        c.style.minWidth = '80vw';
    });
}

// ─── Resume Modal ────────────────────────────────────────
const resumeModal   = document.getElementById('resume-modal');
const viewResumeBtn = document.getElementById('view-resume-btn');
const resumeCloseBtn = document.getElementById('resume-close-btn');

function openResumeModal() {
    resumeModal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeResumeModal() {
    resumeModal.classList.remove('open');
    document.body.style.overflow = '';
}

if (viewResumeBtn)  viewResumeBtn.addEventListener('click', openResumeModal);
if (resumeCloseBtn) resumeCloseBtn.addEventListener('click', closeResumeModal);

// Close on backdrop click
if (resumeModal) {
    resumeModal.addEventListener('click', e => {
        if (e.target === resumeModal) closeResumeModal();
    });
}

// Close on Escape
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && resumeModal && resumeModal.classList.contains('open')) {
        closeResumeModal();
    }
});
