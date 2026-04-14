/**
 * PUBLIC JS — public/js/main.js
 * Scripts del lado del cliente (Vanilla JS ES6).
 */

document.addEventListener('DOMContentLoaded', () => {

  // ── Animación de entrada para las cards ───────────────────────────
  const cards = document.querySelectorAll('article');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity    = '1';
            entry.target.style.transform  = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    cards.forEach((card) => {
      card.style.opacity   = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(card);
    });
  }

  // ── Agregar al carrito vía AJAX (sin recargar ni hacer scroll al top) ────
  document.querySelectorAll('form[action="/carrito/agregar"]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.disabled = true;
      btn.textContent = '✅ ¡Agregado!';

      try {
        const body = new URLSearchParams(new FormData(form)).toString();
        const res = await fetch('/carrito/agregar', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'X-Requested-With': 'XMLHttpRequest',
          },
          body,
        });
        const data = await res.json();

        // Actualizar badge del carrito en el header
        document.querySelectorAll('[data-cart-count]').forEach((el) => {
          el.textContent = el.tagName === 'SPAN' && el.closest('.relative') === null
            ? `(${data.cartCount})`
            : data.cartCount;
          el.classList.toggle('hidden', data.cartCount === 0);
        });
      } catch (err) {
        console.error('Error al agregar al carrito:', err);
      }

      setTimeout(() => {
        btn.textContent = original;
        btn.disabled = false;
      }, 1500);
    });
  });

});
