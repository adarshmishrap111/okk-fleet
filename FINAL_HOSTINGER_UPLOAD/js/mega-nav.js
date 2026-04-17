(function () {
    'use strict';

    var mq = window.matchMedia('(min-width: 1024px)');

    function closeAllMega() {
        document.querySelectorAll('.nav-item.has-dropdown.is-open').forEach(function (li) {
            li.classList.remove('is-open');
            var d = li.querySelector('.mega-dropdown');
            if (d) {
                d.classList.remove('is-visible');
                d.setAttribute('aria-hidden', 'true');
            }
            var t = li.querySelector('.nav-trigger');
            if (t) t.setAttribute('aria-expanded', 'false');
        });
    }

    function openMega(li) {
        closeAllMega();
        li.classList.add('is-open');
        var d = li.querySelector('.mega-dropdown');
        if (d) {
            d.classList.add('is-visible');
            d.setAttribute('aria-hidden', 'false');
        }
        var t = li.querySelector('.nav-trigger');
        if (t) t.setAttribute('aria-expanded', 'true');
    }

    function toggleMega(li) {
        if (li.classList.contains('is-open')) {
            closeAllMega();
        } else {
            openMega(li);
        }
    }

    document.addEventListener('DOMContentLoaded', function () {
        var navMenu = document.querySelector('.nav-menu');
        var hamburger = document.querySelector('.hamburger');

        document.querySelectorAll('.nav-item.has-dropdown .nav-trigger').forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                var li = btn.closest('.nav-item');
                if (!li) return;
                if (mq.matches) {
                    toggleMega(li);
                } else {
                    li.classList.toggle('is-open');
                    var d = li.querySelector('.mega-dropdown');
                    if (d) {
                        d.classList.toggle('is-visible', li.classList.contains('is-open'));
                        d.setAttribute('aria-hidden', li.classList.contains('is-open') ? 'false' : 'true');
                    }
                    btn.setAttribute('aria-expanded', li.classList.contains('is-open') ? 'true' : 'false');
                }
            });
        });

        document.addEventListener('click', function () {
            if (mq.matches) closeAllMega();
        });

        document.querySelectorAll('.mega-dropdown').forEach(function (panel) {
            panel.addEventListener('click', function (e) {
                e.stopPropagation();
            });
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeAllMega();
        });

        if (hamburger && navMenu) {
            hamburger.addEventListener('click', function (e) {
                e.stopPropagation();
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
                if (!navMenu.classList.contains('active')) closeAllMega();
            });
        }

        navMenu.querySelectorAll('a.nav-link-plain, a.mega-card').forEach(function (a) {
            a.addEventListener('click', function () {
                if (hamburger && navMenu) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                }
                closeAllMega();
            });
        });
    });
})();
