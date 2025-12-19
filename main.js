// Page transition setup
document.body.classList.add('page-transition');

const activatePage = () => {
    requestAnimationFrame(() => {
        document.body.classList.add('page-loaded');
    });
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', activatePage);
} else {
    activatePage();
}

const allLinks = Array.from(document.querySelectorAll('a[href]'));

const inPageLinks = allLinks.filter(link => {
    const href = link.getAttribute('href');
    return href && href.startsWith('#');
});

const transitionLinks = allLinks.filter(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#')) return false;
    if (link.target && link.target.toLowerCase() === '_blank') return false;
    if (link.hasAttribute('download')) return false;
    if (/^(mailto:|tel:|javascript:)/i.test(href)) return false;

    try {
        const url = new URL(href, window.location.href);
        return url.origin === window.location.origin;
    } catch (error) {
        return false;
    }
});

transitionLinks.forEach(link => {
    link.addEventListener('click', event => {
        const href = link.getAttribute('href');
        if (!href) return;

        event.preventDefault();
        document.body.classList.add('page-exit');

        setTimeout(() => {
            window.location.href = href;
        }, 350);
    });
});

// Smooth scrolling hanya untuk tautan dalam halaman
inPageLinks.forEach(link => {
    link.addEventListener('click', event => {
        const targetId = link.getAttribute('href');
        if (!targetId) return;

        event.preventDefault();
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Highlight dinamis untuk navigasi halaman yang sama
const navLinks = Array.from(document.querySelectorAll('nav a'));
const navInPageLinks = navLinks.filter(link => {
    const href = link.getAttribute('href');
    return href && href.startsWith('#');
});

if (navInPageLinks.length > 0) {
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navInPageLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    });
}

// Scroll reveal animation
const revealTargets = document.querySelectorAll(
    '.page-hero, .hero, .intro-card, .navigation-grid .nav-card, .spotlight-card, .cta-card, .module-card, .showcase-card, .report-card, .reflection-card, .meta-info, .content-section, .highlight-section'
);

if (revealTargets.length > 0) {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px'
    });

    revealTargets.forEach(target => {
        target.classList.add('reveal');
        observer.observe(target);
    });
}

// Theme toggle functionality
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const savedTheme = localStorage.getItem('theme');

// Apply saved theme on page load
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    if (themeIcon) themeIcon.textContent = '☀️';
}

// Toggle theme on button click
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        
        if (themeIcon) {
            themeIcon.textContent = isDark ? '☀️' : '🌙';
        }
        
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}
