/* Filtros por eje y buscador. Funciona con delegación de eventos, sin dependencias. */
(function () {
  if (window.__ui) return; window.__ui = 1;
  const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  // Filtros: <div data-filtros="id"> con botones [data-f="eje"] filtran los [data-eje] de [data-lista="id"].
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    const box = b.closest('[data-filtros]'); const id = box.dataset.filtros;
    box.querySelectorAll('[data-f]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const f = b.dataset.f;
    document.querySelectorAll(`[data-lista="${id}"] [data-eje]`).forEach((el) => { el.hidden = f !== 'todo' && el.dataset.eje !== f; el.classList.add('in'); });
    document.querySelectorAll(`[data-lista="${id}"]`).forEach((l) => {
      const vacio = l.querySelector('.sinres'); if (vacio) vacio.hidden = !![...l.querySelectorAll('[data-eje]')].some((el) => !el.hidden);
    });
  });
  // Buscador: <input data-buscar="id"> filtra los [data-txt] de [data-resultados="id"].
  function buscar(inp) {
    const q = norm(inp.value.trim()); const id = inp.dataset.buscar;
    const box = document.querySelector(`[data-resultados="${id}"]`); if (!box) return;
    let n = 0;
    box.querySelectorAll('[data-txt]').forEach((el) => { const ok = q.length > 1 && q.split(/\s+/).every((w) => norm(el.dataset.txt).includes(w)); el.hidden = !ok; if (ok) { n++; el.classList.add('in'); } });
    const st = document.querySelector(`[data-estado="${id}"]`);
    if (st) st.textContent = q.length < 2 ? 'Escribe al menos dos letras.' : n ? `${n} resultado${n > 1 ? 's' : ''}` : 'No encontramos nada con esas palabras.';
  }
  document.addEventListener('input', (e) => { if (e.target.matches && e.target.matches('[data-buscar]')) buscar(e.target); });
  window.__buscar = buscar;
})();
// Suscripción MailerLite: envía sin salir de la página y muestra el aviso de confirmación.
document.addEventListener('submit', (e) => {
  const f = e.target;
  if (!f.matches || !f.matches('form[data-ml]')) return;
  e.preventDefault();
  const ok = f.querySelector('.ok'), btn = f.querySelector('button');
  btn.disabled = true;
  fetch(f.action, { method: 'POST', body: new FormData(f), mode: 'no-cors' })
    .then(() => {
      ok.hidden = false;
      ok.textContent = 'Listo. Revisa tu correo (y la carpeta de spam) y confirma tu suscripción con el botón que te enviamos.';
      f.querySelector('input[type=email]').value = '';
    })
    .catch(() => { ok.hidden = false; ok.textContent = 'No pudimos enviar tu correo. Inténtalo de nuevo en un momento.'; })
    .finally(() => { btn.disabled = false; });
});
