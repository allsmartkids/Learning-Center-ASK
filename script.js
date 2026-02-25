// All Smart Kids - GitHub Pages friendly interactions
(function(){
  // Footer year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Mobile nav
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.querySelector('.nav__menu');
  if (toggle && menu){
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    menu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        if (menu.classList.contains('is-open')) {
          menu.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // Contact form -> opens email (works on GitHub Pages)
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  if (form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (form.querySelector('[name="name"]')||{}).value || '';
      const fromEmail = (form.querySelector('[name="email"]')||{}).value || '';
      const phone = (form.querySelector('[name="phone"]')||{}).value || '';
      const message = (form.querySelector('[name="message"]')||{}).value || '';

      if (!name.trim() || !fromEmail.trim() || !message.trim()) {
        if (note) note.textContent = 'Please fill out your name, email, and message.';
        return;
      }

      const to = 'baharper1950@gmail.com';
      const subject = encodeURIComponent('All Smart Kids Website Inquiry');
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${fromEmail}\n${phone.trim() ? 'Phone: ' + phone + '\n' : ''}\nMessage:\n${message}`
      );
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
      if (note) note.textContent = 'Opening your email app…';
      form.reset();
    });
  }
})();
