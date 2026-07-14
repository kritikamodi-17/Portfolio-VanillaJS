(function () {
  'use strict';

  // Smooth scroll via href targets
  var navMenu = document.querySelectorAll('.nav-menu a, .scroll-hint, .nav-brand');
  var interval;

  function smoothScroll(targetSection) {
    var top = targetSection.getBoundingClientRect().top;
    if (top <= 0) {
      clearInterval(interval);
      return;
    }
    window.scrollBy(0, Math.min(50, top));
  }

  for (var i = 0; i < navMenu.length; i++) {
    navMenu[i].addEventListener('click', function (event) {
      var href = this.getAttribute('href');
      if (!href || href.charAt(0) !== '#') {
        return;
      }

      var id = href.slice(1);
      var targetSection = id ? document.getElementById(id) : document.body;
      if (!targetSection) {
        return;
      }

      event.preventDefault();

      var mobileMenu = document.getElementById('mobile-menu');
      var menuToggle = document.getElementById('menu-toggle');
      if (mobileMenu) {
        mobileMenu.classList.remove('is-open');
      }
      if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'false');
      }

      if (interval) {
        clearInterval(interval);
      }

      interval = setInterval(function () {
        smoothScroll(targetSection);
      }, 16);
    });
  }

  // Mobile menu toggle
  var menuToggleBtn = document.getElementById('menu-toggle');
  var mobileMenuEl = document.getElementById('mobile-menu');
  if (menuToggleBtn && mobileMenuEl) {
    menuToggleBtn.addEventListener('click', function () {
      var open = mobileMenuEl.classList.toggle('is-open');
      menuToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Contact form → mailto
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var name = document.getElementById('form-name').value.trim();
      var email = document.getElementById('form-email').value.trim();
      var message = document.getElementById('form-desc').value.trim();

      if (!name || !email || !message) {
        return;
      }

      var subject = encodeURIComponent('Portfolio contact from ' + name);
      var body = encodeURIComponent(
        'Name: ' + name + '\nEmail: ' + email + '\n\n' + message
      );
      window.location.href =
        'mailto:kritikamodi766@gmail.com?subject=' + subject + '&body=' + body;
    });
  }

  // Scroll reveal
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
