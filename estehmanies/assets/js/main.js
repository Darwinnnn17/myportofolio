    /*==================== MENU SHOW ====================*/
    const showMenu = (toggleId, navId) => {
    const toggle = document.getElementById(toggleId);
    const nav    = document.getElementById(navId);

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
        nav.classList.toggle('show');
        });
    }
    };

    showMenu('nav-toggle', 'nav-menu');

    /*==================== REMOVE MENU MOBILE ====================*/
    const navLink = document.querySelectorAll('.nav__link');

    function linkAction() {
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.remove('show');
    }

    navLink.forEach(n => n.addEventListener('click', linkAction));

    /*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
    const sections = document.querySelectorAll('section[id]');

    const scrollActive = () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop    = current.offsetTop - 58;
        const sectionId     = current.getAttribute('id');

        const sectionsClass = document.querySelector(
        `.nav__menu a[href*='${sectionId}']`
        );

        if (!sectionsClass) return;

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        sectionsClass.classList.add('active-link');
        } else {
        sectionsClass.classList.remove('active-link');
        }
    });
    };

    window.addEventListener('scroll', scrollActive);

    /*==================== THEME TOGGLE (LIGHT / DARK) ====================*/
    (function () {
    const btn  = document.getElementById('theme-toggle');
    const icon = document.getElementById('theme-icon');
    if (!btn || !icon) return;

    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
        document.body.classList.add('dark-theme');
        icon.classList.remove('bx-moon');
        icon.classList.add('bx-sun');
    }

    btn.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark-theme');

        if (isDark) {
        icon.classList.remove('bx-moon');
        icon.classList.add('bx-sun');
        } else {
        icon.classList.remove('bx-sun');
        icon.classList.add('bx-moon');
        }

        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
    })();

    /*==================== TYPEWRITER "Web / Frontend / IoT" ====================*/
    (function () {
    const roleSpan = document.getElementById('role-text');
    if (!roleSpan) return;

    const roles = ['Web Developer', 'Frontend Developer', 'IoT Engineer'];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeRole() {
        const currentRole = roles[roleIndex];
        roleSpan.textContent = currentRole.substring(0, charIndex);

        let typingSpeed = 120;

        if (!isDeleting && charIndex < currentRole.length) {
        charIndex++;
        } else if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typingSpeed = 1000;
        } else if (isDeleting && charIndex > 0) {
        charIndex--;
        typingSpeed = 60;
        } else {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 400;
        }

        setTimeout(typeRole, typingSpeed);
    }

    // Script sudah di akhir body, jadi aman langsung panggil
    typeRole();
    })();

    /*==================== SCROLL REVEAL ANIMATION ====================*/
    if (typeof ScrollReveal !== 'undefined') {
    const sr = ScrollReveal({
        origin: 'top',
        distance: '60px',
        duration: 2000,
        delay: 200
    });

    sr.reveal('.home__data, .about__img, .skills__subtitle, .skills__text', {});
    sr.reveal('.home__img, .about__subtitle, .about__text, .skills__img', { delay: 400 });
    sr.reveal('.home__social-icon', { interval: 200 });
    sr.reveal('.skills__data, .work__img, .contact__input', { interval: 200 });
    sr.reveal('.skillbar', { interval: 100 });
    sr.reveal('.project__card', { interval: 120 });
    }

    /*==================== ANIMATE SKILL BARS ON VIEW ====================*/
    (function () {
    const bars = document.querySelectorAll('.skillbar');
    if (!bars.length) return;

    const io = new IntersectionObserver(
        entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
            const fill  = entry.target.querySelector('.skillbar__fill');
            const level = entry.target.getAttribute('data-level') || 0;

            if (fill) {
                fill.style.transition = 'width 900ms ease';
                requestAnimationFrame(() => {
                fill.style.width = level + '%';
                });
            }

            io.unobserve(entry.target);
            }
        });
        },
        { threshold: 0.25 }
    );

    bars.forEach(el => io.observe(el));
    })();

    /*==================== SMOOTH SCROLL WITH OFFSET ====================*/
    (function () {
    const header    = document.querySelector('.l-header');
    const navHeight = header ? header.offsetHeight : 70;

    const links = document.querySelectorAll("a[href^='#']");

    links.forEach(link => {
        link.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;

        const targetEl = document.querySelector(href);
        if (!targetEl) return;

        e.preventDefault();

        const targetTop = targetEl.offsetTop - navHeight + 1; // +1 biar gak ke-cut
        window.scrollTo({
            top: targetTop,
            behavior: 'smooth'
        });

        // Opsional: update hash di URL
        // history.pushState(null, '', href);
        });
    });
    })();

    /*==================== BACK TO TOP BUTTON ====================*/
    (function () {
    const backBtn = document.getElementById('back-to-top');
    if (!backBtn) return;

    function toggleBackToTop() {
        const scrollY = window.pageYOffset || document.documentElement.scrollTop;
        if (scrollY > 350) {
        backBtn.classList.add('show');
        } else {
        backBtn.classList.remove('show');
        }
    }

    // Muncul / hilang saat scroll
    window.addEventListener('scroll', toggleBackToTop);

    // Scroll ke atas saat diklik
    backBtn.addEventListener('click', () => {
        window.scrollTo({
        top: 0,
        behavior: 'smooth'
        });
    });
    })();

    /*==================== PROJECTS FILTER ====================*/
    (function () {
    const filters = document.querySelectorAll('.projects__filter');
    const cards   = document.querySelectorAll('.project__card');
    if (!filters.length) return;

    filters.forEach(btn => {
        btn.addEventListener('click', () => {
        filters.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');

        const cat = btn.getAttribute('data-filter');

        cards.forEach(card => {
            const belongs = card.getAttribute('data-cat');
            card.style.display =
            cat === 'all' || belongs === cat ? '' : 'none';
        });
        });
    });
    })();
