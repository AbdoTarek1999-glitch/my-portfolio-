document.addEventListener('DOMContentLoaded', () => {
    const nav = document.getElementById('primary-navigation');
    const toggle = document.querySelector('.nav-toggle');
  
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open'); // يضيف أو يزيل .open
      toggle.setAttribute('aria-expanded', String(isOpen)); // يحدّث السمة للـ accessibility
    });
  
    // اختياري: إغلاق القائمة عند الضغط على رابط داخلها (mobile UX أفضل)
    nav.addEventListener('click', (e) => {
      if (e.target.tagName === 'A' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
  