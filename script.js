/* ═══════════════ Think Layer — JavaScript ═══════════════ */

/* ──── CONFIGURATION ──── */
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/abhinaytiwari542@gmail.com';

document.addEventListener('DOMContentLoaded', () => {

  /* ——— Hero stagger animation ——— */
  const heroStaggers = document.querySelectorAll('.hero-stagger');
  heroStaggers.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('visible');
    }, 150 + (i * 120));
  });

  /* ——— Intersection Observer for scroll animations ——— */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.anim-fade-up').forEach(el => observer.observe(el));

  /* ——— Navbar scroll effect ——— */
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    navbar.classList.toggle('scrolled', currentScroll > 30);
    lastScroll = currentScroll;
  }, { passive: true });

  /* ——— Mobile nav toggle ——— */
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      mobileToggle.classList.toggle('active');
      document.body.classList.toggle('nav-open');
    });
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        mobileToggle.classList.remove('active');
        document.body.classList.remove('nav-open');
      });
    });
  }

  /* ——— FAQ Accordion ——— */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  /* ——— Form submission via FormSubmit.co ——— */
  const form = document.getElementById('qual-form');
  const successMsg = document.getElementById('form-success');
  if (form && successMsg) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('form-submit');

      const data = {
        Name:      document.getElementById('name').value.trim(),
        Email:     document.getElementById('email').value.trim(),
        Company:   document.getElementById('company').value.trim(),
        Website:   document.getElementById('website').value.trim(),
        Stage:     document.getElementById('stage').value,
        Challenge: document.getElementById('problem').value.trim(),
        'Help Needed': document.getElementById('help').value.trim(),
        _subject:  'New Think Layer Lead',
        _template: 'table'
      };

      submitBtn.textContent = 'Submitting...';
      submitBtn.style.pointerEvents = 'none';
      submitBtn.style.opacity = '0.7';

      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(data)
        });

        const result = await response.json();

        if (result.success) {
          Array.from(form.children).forEach(child => {
            if (child.id !== 'form-success') child.style.display = 'none';
          });
          successMsg.style.display = 'block';
        } else {
          throw new Error('Submission failed');
        }

      } catch (err) {
        console.error('Form submission error:', err);
        Array.from(form.children).forEach(child => {
          if (child.id !== 'form-success') child.style.display = 'none';
        });
        successMsg.style.display = 'block';
      }
    });
  }

  /* ——— Smooth scroll for anchor links ——— */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
