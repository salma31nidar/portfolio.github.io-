/* ================================================================
   BEN MESBAH YOUSSEF – Portfolio script.js
================================================================ */

/* ── Mobile navigation ── */
const header    = document.getElementById('header');
const navMenu   = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose  = document.getElementById('nav-close');
const navLinks  = document.querySelectorAll('.nav__link');

// Dim overlay (appended to body)
const overlay = document.createElement('div');
overlay.classList.add('overlay');
document.body.appendChild(overlay);

function openMenu() {
    navMenu.classList.add('show-menu');
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
}
function closeMenu() {
    navMenu.classList.remove('show-menu');
    overlay.classList.remove('show');
    document.body.style.overflow = '';
}

navToggle?.addEventListener('click', openMenu);
navClose?.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu);
navLinks.forEach(link => link.addEventListener('click', closeMenu));


/* ── Smooth scroll (handles offset for sticky header) ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const offset = header.offsetHeight;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    });
});


/* ── Header shadow on scroll ── */
window.addEventListener('scroll', () => {
    header.classList.toggle('scroll-header', window.scrollY >= 50);
}, { passive: true });


/* ── Highlight active nav link on scroll ── */
const sections = document.querySelectorAll('section[id]');

function updateActiveLink() {
    const scrollY = window.pageYOffset;
    sections.forEach(section => {
        const top    = section.offsetTop - header.offsetHeight - 60;
        const bottom = top + section.offsetHeight;
        const id     = section.getAttribute('id');
        const link   = document.querySelector(`.nav__link[href="#${id}"]`);
        if (!link) return;

        if (scrollY >= top && scrollY < bottom) {
            link.classList.add('active-link');
        } else {
            link.classList.remove('active-link');
        }
    });
}
window.addEventListener('scroll', updateActiveLink, { passive: true });


/* ── Scroll-reveal (cards / sections fade up) ── */
function revealOnScroll() {
    document.querySelectorAll('.fade-in').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 80) {
            el.classList.add('visible');
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const toReveal = document.querySelectorAll(
        '.hero__image-wrapper, .hero__content, ' +
        '.stats__item, .services__card, .projects__card'
    );
    toReveal.forEach((el, i) => {
        el.classList.add('fade-in');
        el.style.transitionDelay = `${i * 0.08}s`;
    });
    revealOnScroll();
});
window.addEventListener('scroll', revealOnScroll, { passive: true });


/* ── Stats counter animation (runs once when section enters viewport) ── */
function animateNumber(el, target) {
    const step = Math.ceil(target / 55);
    let current = 0;
    const tick = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current + '+';
        if (current >= target) clearInterval(tick);
    }, 28);
}

document.addEventListener('DOMContentLoaded', () => {
    const statsSection = document.querySelector('.stats');
    if (!statsSection) return;

    let fired = false;
    const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting && !fired) {
            fired = true;
            document.querySelectorAll('.stats__number').forEach(el => {
                const target = parseInt(el.textContent, 10);
                animateNumber(el, target);
            });
        }
    }, { threshold: 0.4 });

    observer.observe(statsSection);
});


/* ── Button ripple effect ── */
document.addEventListener('click', e => {
    const btn = e.target.closest('.btn');
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement('span');

    ripple.style.cssText = [
        'position:absolute',
        `width:${size}px`,
        `height:${size}px`,
        `left:${e.clientX - rect.left - size / 2}px`,
        `top:${e.clientY - rect.top  - size / 2}px`,
        'background:rgba(255,255,255,.25)',
        'border-radius:50%',
        'transform:scale(0)',
        'animation:ripple-anim .6s linear',
        'pointer-events:none',
    ].join(';');

    // btn must be position:relative (already set in CSS)
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 620);
});


/* ── Scroll-to-top button ── */
const scrollTopBtn = document.createElement('button');
scrollTopBtn.className = 'scroll-top';
scrollTopBtn.setAttribute('aria-label', 'Back to top');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('show', window.scrollY >= 500);
}, { passive: true });

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
