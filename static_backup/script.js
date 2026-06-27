document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Navbar Effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  });

  // 2. Mobile Menu Toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  mobileToggle?.addEventListener('click', () => {
    navLinks?.classList.toggle('open');
    const isOpen = navLinks?.classList.contains('open');
    mobileToggle.innerHTML = isOpen ? '✕' : '☰';
  });

  // Close mobile menu when clicking a link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks?.classList.remove('open');
      if (mobileToggle) mobileToggle.innerHTML = '☰';
    });
  });

  // 3. Portfolio Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active', 'btn-primary'));
      filterBtns.forEach(b => b.classList.add('btn-secondary'));
      
      btn.classList.add('active', 'btn-primary');
      btn.classList.remove('btn-secondary');

      const filter = btn.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          item.style.display = 'block';
          setTimeout(() => item.style.opacity = '1', 50);
        } else {
          item.style.opacity = '0';
          setTimeout(() => item.style.display = 'none', 300);
        }
      });
    });
  });

  // 4. KPI Counter Animation via IntersectionObserver
  const counters = document.querySelectorAll('.kpi-counter');
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const targetVal = parseFloat(counter.getAttribute('data-target') || '0');
        const suffix = counter.getAttribute('data-suffix') || '';
        const prefix = counter.getAttribute('data-prefix') || '';
        const isFloat = targetVal % 1 !== 0;
        
        let currentVal = 0;
        const increment = targetVal / 50;
        const timer = setInterval(() => {
          currentVal += increment;
          if (currentVal >= targetVal) {
            currentVal = targetVal;
            clearInterval(timer);
          }
          counter.innerText = prefix + (isFloat ? currentVal.toFixed(1) : Math.floor(currentVal)) + suffix;
        }, 30);
        
        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  // 5. Contact Form Submission Handling
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    if (submitBtn) {
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = 'Executing Launch... ⚡';
      submitBtn.disabled = true;

      setTimeout(() => {
        if (formFeedback) {
          formFeedback.style.display = 'block';
          formFeedback.innerHTML = '🎯 Transmission Received! A CobraCut partner will reach out within 4 hours.';
          formFeedback.style.color = 'var(--primary)';
          formFeedback.style.fontWeight = '700';
          formFeedback.style.marginTop = '16px';
        }
        contactForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 1500);
    }
  });
});
