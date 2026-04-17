(function () {
    'use strict';

    var STORAGE_KEY = 'fleetcabs-theme';

    function getStored() {
        try {
            return localStorage.getItem(STORAGE_KEY);
        } catch (e) {
            return null;
        }
    }

    function applyTheme(theme) {
        var root = document.documentElement;
        if (theme === 'dark' || theme === 'light') {
            root.setAttribute('data-theme', theme);
        } else {
            root.removeAttribute('data-theme');
        }
    }

    function initThemeToggle() {
        var btn = document.querySelector('[data-theme-toggle]');
        var mq = window.matchMedia('(prefers-color-scheme: dark)');

        if (getStored() === 'dark' || getStored() === 'light') {
            applyTheme(getStored());
        } else {
            applyTheme(mq.matches ? 'dark' : 'light');
        }

        function syncIcon() {
            if (!btn) return;
            var dark = document.documentElement.getAttribute('data-theme') === 'dark';
            btn.setAttribute('aria-label', dark ? 'Light mode' : 'Dark mode');
            var icon = btn.querySelector('.theme-toggle__icon');
            if (icon) icon.textContent = dark ? '☀️' : '🌙';
        }

        syncIcon();

        if (btn) {
            btn.addEventListener('click', function () {
                var next =
                    document.documentElement.getAttribute('data-theme') === 'dark'
                        ? 'light'
                        : 'dark';
                try {
                    localStorage.setItem(STORAGE_KEY, next);
                } catch (e) {}
                applyTheme(next);
                syncIcon();
            });
        }

        mq.addEventListener('change', function () {
            if (!getStored()) {
                applyTheme(mq.matches ? 'dark' : 'light');
                syncIcon();
            }
        });
    }

    function initTestimonialSlider(root) {
        var track = root.querySelector('.testimonial-slider__track');
        var slides = root.querySelectorAll('.testimonial-slider__slide');
        if (!track || slides.length === 0) return;

        var interval = parseInt(root.getAttribute('data-interval'), 10) || 5500;
        var index = 0;
        var timer;

        var dotsWrap = document.createElement('div');
        dotsWrap.className = 'testimonial-slider__dots';
        var dots = [];
        slides.forEach(function (_, i) {
            var d = document.createElement('button');
            d.type = 'button';
            d.className = 'testimonial-slider__dot' + (i === 0 ? ' is-active' : '');
            d.setAttribute('aria-label', 'Testimonial ' + (i + 1));
            d.addEventListener('click', function () {
                go(i, true);
            });
            dotsWrap.appendChild(d);
            dots.push(d);
        });
        root.appendChild(dotsWrap);

        function go(i, user) {
            index = (i + slides.length) % slides.length;
            track.style.transform = 'translateX(' + -index * 100 + '%)';
            dots.forEach(function (d, j) {
                d.classList.toggle('is-active', j === index);
            });
            if (user) restart();
        }

        function next() {
            go(index + 1, false);
        }

        function start() {
            timer = setInterval(next, interval);
        }

        function stop() {
            if (timer) clearInterval(timer);
            timer = null;
        }

        function restart() {
            stop();
            start();
        }

        root.addEventListener('mouseenter', stop);
        root.addEventListener('mouseleave', start);
        root.addEventListener('focusin', stop);
        root.addEventListener('focusout', start);

        start();
    }

    document.addEventListener('DOMContentLoaded', function () {
        initThemeToggle();
        document.querySelectorAll('[data-testimonial-slider]').forEach(initTestimonialSlider);
    });
})();
