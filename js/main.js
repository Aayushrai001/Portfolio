(function () {
    'use strict';

    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const navOverlay = document.getElementById('navOverlay');

    function setMenuOpen(open) {
        if (!hamburger || !navLinks) return;
        hamburger.classList.toggle('is-open', open);
        navLinks.classList.toggle('is-open', open);
        hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
        hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        if (navOverlay) {
            navOverlay.classList.toggle('is-visible', open);
            navOverlay.setAttribute('aria-hidden', open ? 'false' : 'true');
        }
        document.body.style.overflow = open ? 'hidden' : '';
    }

    function closeMenu() {
        setMenuOpen(false);
    }

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function () {
            setMenuOpen(!navLinks.classList.contains('is-open'));
        });
    }

    if (navOverlay) {
        navOverlay.addEventListener('click', closeMenu);
    }

    if (navLinks) {
        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                if (window.matchMedia('(max-width: 768px)').matches) {
                    closeMenu();
                }
            });
        });
    }

    window.addEventListener('resize', function () {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        var id = anchor.getAttribute('href');
        if (id.length > 1 && document.querySelector(id)) {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
            });
        }
    });

    window.addEventListener('scroll', function () {
        if (!navbar) return;
        if (window.scrollY > 24) {
            navbar.classList.add('is-scrolled');
        } else {
            navbar.classList.remove('is-scrolled');
        }
    }, { passive: true });

    var observerOptions = { threshold: 0.12, rootMargin: '0px 0px -40px 0px' };
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.skill-card').forEach(function (card) {
        observer.observe(card);
    });

    var heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        var titleEl = heroTitle.querySelector('.gradient-text');
        var typeTarget = titleEl || heroTitle;
        var fullHtml = typeTarget.innerHTML;
        var isGradientSpan = !!titleEl;

        if (isGradientSpan) {
            typeTarget.textContent = '';
            var plain = 'clarity & craft';
            var i = 0;
            function typeWriter() {
                if (i < plain.length) {
                    typeTarget.textContent += plain.charAt(i);
                    i++;
                    setTimeout(typeWriter, 55);
                } else {
                    typeTarget.innerHTML = fullHtml;
                }
            }
            window.addEventListener('load', function () {
                setTimeout(typeWriter, 200);
            });
        }
    }

    var contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }
            alert('Thanks — this is a static demo. Connect your form to a backend or Formspree to send real messages.');
        });
    }
})();
