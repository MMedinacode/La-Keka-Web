// Muestra un apartado a la vez según la dirección (#carta, #torta...). #carta/enteras abre la carta en esa categoría: sirve para un QR.
const apartados = [...document.querySelectorAll('.apartado')];
const titulo = document.title;
const partes = () => (location.hash.slice(1) || 'inicio').split('/');
const activo = () => document.querySelector('.apartado.activo')?.id;
function abrir() {
  const [id, dentro] = partes(), este = apartados.find(a => a.id === id);
  if (!este) return; // por ejemplo #contenido, el enlace para saltar el menú
  const mismo = activo() === id;
  for (const a of apartados) a.classList.toggle('activo', a === este);
  for (const a of document.querySelectorAll('nav a')) a.hash === '#' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  document.title = id === 'inicio' ? titulo : este.querySelector('h1').textContent + ' · La Keka';
  const meta = dentro && document.getElementById('c-' + dentro);
  meta ? meta.scrollIntoView({ behavior: mismo ? 'smooth' : 'instant' }) : scrollTo({ top: 0, behavior: 'instant' });
}
addEventListener('hashchange', () => document.startViewTransition && activo() !== partes()[0] ? document.startViewTransition(abrir).ready.catch(() => {}) : abrir());
// Tocar otra vez la misma categoría no cambia la dirección, pero igual debe llevar ahí.
document.addEventListener('click', e => { const a = e.target.closest('a[href*="/"][href^="#"]'); if (a && a.hash === location.hash) { e.preventDefault(); abrir(); } });
abrir();
