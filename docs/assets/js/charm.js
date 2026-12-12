(function () {
    const root = document.documentElement;
    const body = document.body;

    // 24-hour cache busting for local images
    const cacheDay = window.__CACHE_DAY__ || Math.floor(Date.now() / 86400000);
    document.querySelectorAll('img[src^="images/"]').forEach(function (img) {
        const src = img.getAttribute('src');
        if (src && src.indexOf('?v=') === -1) {
            img.setAttribute('src', src + '?v=' + cacheDay);
        }
    });

    // Theme toggle
    function syncThemeUI(theme) {
        const isDark = theme === 'dark';
        document.querySelectorAll('.theme-toggle i').forEach(function (icon) {
            icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
        });
        document.querySelectorAll('.theme-label').forEach(function (label) {
            label.textContent = isDark ? 'Light mode' : 'Dark mode';
        });
    }

    syncThemeUI(root.getAttribute('data-theme') || 'light');

    document.querySelectorAll('.theme-toggle').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            syncThemeUI(next);
            try {
                localStorage.setItem('theme', next);
            } catch (e) {}
        });
    });

    // Mobile drawer
    const menuToggle = document.getElementById('menu-toggle');
    const scrim = document.getElementById('scrim');

    function setMenuOpen(open) {
        body.classList.toggle('menu-open', open);
        if (menuToggle) menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    if (menuToggle) {
        menuToggle.addEventListener('click', function () {
            setMenuOpen(!body.classList.contains('menu-open'));
        });
    }

    if (scrim) {
        scrim.addEventListener('click', function () {
            setMenuOpen(false);
        });
    }

    const navLinks = Array.from(document.querySelectorAll('#nav a'));
    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            setMenuOpen(false);
        });
    });

    // Scroll spy for active nav item
    const sections = navLinks
        .map(function (a) {
            return document.querySelector(a.getAttribute('href'));
        })
        .filter(Boolean);

    function setActiveLink(id) {
        navLinks.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
    }

    if (sections.length) {
        setActiveLink(sections[0].id);
        const spy = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        setActiveLink(entry.target.id);
                    }
                });
            },
            { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
        );
        sections.forEach(function (sec) {
            spy.observe(sec);
        });
    }

    // Reveal on scroll
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const revObs = new IntersectionObserver(
            function (entries, observer) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: '0px 0px -40px 0px', threshold: 0.05 }
        );
        reveals.forEach(function (el) {
            revObs.observe(el);
        });
    } else {
        reveals.forEach(function (el) {
            el.classList.add('is-visible');
        });
    }
})();
