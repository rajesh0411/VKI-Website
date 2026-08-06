  // Header scroll state
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  });

  // Mobile menu
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburgerBtn.addEventListener('click', () => mobileMenu.classList.toggle('open'));
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Catalog button
  document.getElementById('catalogBtn').addEventListener('click', () => {
    document.getElementById('catalogNote').classList.add('show');
    document.getElementById('fmessage').focus();
  });

  // Inquiry form -> mailto handoff
  document.getElementById('inquiryForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('fname').value;
    const company = document.getElementById('fcompany').value;
    const country = document.getElementById('fcountry').value;
    const email = document.getElementById('femail').value;
    const product = document.getElementById('fproduct').value;
    const qty = document.getElementById('fqty').value;
    const message = document.getElementById('fmessage').value;

    const subject = encodeURIComponent(`Export Inquiry — ${product} — ${company}`);
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company}\nCountry: ${country}\nEmail: ${email}\nProduct of Interest: ${product}\nEstimated Quantity: ${qty}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:info@virajkeshavinternational.com?subject=${subject}&body=${body}`;

    document.getElementById('formSuccess').classList.add('show');
    this.reset();
  });
