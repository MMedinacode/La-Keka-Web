const $ = s => document.querySelector(s);
const pesos = n => '$' + n.toLocaleString('es-CL');
const wa = t => 'https://wa.me/56965863907?text=' + encodeURIComponent(t);
const seguro = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const precio = p => p ? pesos(p) : 'Consultar';
for (const a of document.querySelectorAll('[data-wa]')) a.href = wa(a.dataset.wa);
for (const e of document.querySelectorAll('[data-texto]')) e.textContent = window.DATOS?.textos?.[e.dataset.texto] ?? e.textContent;

/* ---------- La carta: la del panel del local o, si no responde, la escrita en carta.js ---------- */
const CARTA = window.DATOS?.menu ? Object.entries(window.DATOS.menu).map(([id, c]) => ({ id, t: c.label, nota: c.note, items: c.items.map(i => [i.n, i.p, i.d, i.img && (/^https?:/.test(i.img) ? i.img : 'fotos/' + i.img)]) })) : CARTA_BASE;
const conFoto = CARTA.flatMap(c => c.items.filter(i => i[3]));

/* ---------- Vitrina: se tocan los productos y pasan al plato ---------- */
const plato = $('#plato');
function servir([n, p, d, img]) {
  plato.querySelector('img').src = img;
  $('#plato-n').textContent = n; $('#plato-d').textContent = d ?? ''; $('#plato-p').textContent = precio(p);
  $('#plato-wa').href = wa(`¡Hola! Quiero preguntar por: ${n} 😊`);
  plato.showModal();
}
plato.onclick = e => { if (e.target === plato || e.target.closest('.cerrar')) plato.close(); };
const boton = (i, n, extra = '') => `<button type="button" data-n="${n}" style="--n:${n}" aria-label="${seguro(i[0])}, ${precio(i[1])}"><img src="${seguro(i[3])}" alt=""${extra}></button>`;
$('#repisas').innerHTML = conFoto.slice(0, 10).map((i, n) => boton(i, n)).join('');

/* ---------- Carta ---------- */
let k = 0;
$('#lista').innerHTML = CARTA.map(c => {
  const f = c.items.filter(i => i[3]), s = c.items.filter(i => !i[3]);
  return `<section class="categoria" id="c-${seguro(c.id)}"><h2>${seguro(c.t)}</h2>${c.nota ? `<p class="texto">${seguro(c.nota)}</p>` : ''}
    ${f.length ? `<ul class="platos">${f.map(i => `<li>${boton(i, conFoto.indexOf(i), ' loading="lazy"')}<b>${seguro(i[0])}</b><span class="precio">${precio(i[1])}</span>${i[2] ? `<small>${seguro(i[2])}</small>` : ''}</li>`).join('')}</ul>` : ''}
    ${s.length ? `<ul class="lineas">${s.map(i => `<li><b>${seguro(i[0])}</b><i></i><span class="precio">${precio(i[1])}</span>${i[2] ? `<small>${seguro(i[2])}</small>` : ''}</li>`).join('')}</ul>` : ''}</section>`;
}).join('');
$('#chips').innerHTML = CARTA.map(c => `<a href="#carta/${seguro(c.id)}">${seguro(c.t)}</a>`).join('');
document.addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) servir(conFoto[b.dataset.n]); });

/* ---------- Arma tu torta ----------
   Hay una foto 3D por cada color y terminación (fotos/tortas). El mensaje se escribe encima, acostado sobre la torta. */
const f = $('#armar'), torta = $('#torta-3d'), letra = $('#letra');
const nombreDe = c => f.querySelector(`[name=color][value=${c}]`).dataset.n;
const terminado = t => f.querySelector(`[name=fin][value=${t}]`).dataset.n;
let turno = 0;
async function banar() {
  const este = ++turno, i = new Image(); i.alt = ''; i.width = 720; i.height = 640; i.src = `fotos/tortas/${f.color.value}-${f.fin.value}.webp`;
  await i.decode().catch(() => {});
  if (este !== turno) return;
  const antes = [...torta.querySelectorAll('img')];
  i.className = 'bano'; torta.prepend(...antes, i); // la nueva queda sobre la anterior y debajo de las letras
  setTimeout(() => antes.forEach(x => x.remove()), 900);
  torta.dataset.color = f.color.value;
  torta.setAttribute('aria-label', `Torta ${nombreDe(f.color.value)} con ${terminado(f.fin.value)}`);
}
function escribir() {
  // Reparte el mensaje en una a tres líneas y ajusta el tamaño para que quepa dentro del borde de crema.
  const t = f.mensaje.value.trim(), pal = t.split(/\s+/), n = t.length <= 9 ? 1 : t.length <= 20 ? 2 : 3, tope = t.length / Math.min(n, pal.length);
  const lin = ['']; for (const p of pal) { const u = lin.at(-1); u && (u + ' ' + p).length > tope + 2 && lin.length < n ? lin.push(p) : lin[lin.length - 1] = (u + ' ' + p).trim(); }
  const ancho = [330, 315, 290][lin.length - 1];
  const cuerpo = Math.min(96, 230 / lin.length, ancho / (Math.max(...lin.map(l => l.length), 1) * .53));
  letra.innerHTML = lin.map((l, i) => `<text y="${(i - (lin.length - 1) / 2) * cuerpo * 1.02}" font-size="${cuerpo.toFixed(1)}">${seguro(l)}</text>`).join('');
  letra.style.animation = 'none'; letra.getBoundingClientRect(); letra.style.animation = '';
}
f.fecha.min = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
f.onchange = e => { if (/color|fin/.test(e.target.name)) banar(); };
f.mensaje.oninput = escribir;
f.onsubmit = e => {
  e.preventDefault();
  const m = f.mensaje.value.trim();
  open(wa(`¡Hola! Quiero cotizar una torta 🎂\nColor: ${nombreDe(f.color.value)}\nCon: ${terminado(f.fin.value)}${m ? `\nQue diga: ${m}` : ''}\nPara ${f.personas.value} personas\nFecha: ${f.fecha.value.split('-').reverse().join('-')}`), '_blank', 'noopener');
};
banar(); escribir();
document.fonts?.ready.then(escribir);

/* ---------- La torta de los sabores gira al bajar ---------- */
const rueda = $('#rueda');
if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
  let pide = 0;
  const girar = () => { pide = 0; const r = rueda.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) rueda.style.rotate = ((innerHeight - r.top) * .16 - 60).toFixed(1) + 'deg'; };
  addEventListener('scroll', () => { pide ||= requestAnimationFrame(girar); }, { passive: true }); girar();
}

// Marca en la barra la categoría que se está mirando.
const chips = [...$('#chips').children];
const vigia = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) {
  const chip = chips.find(a => a.hash === '#carta/' + e.target.id.slice(2));
  chips.forEach(a => a.classList.toggle('aqui', a === chip));
  $('#chips').scrollTo({ left: chip.offsetLeft - 20, behavior: 'smooth' });
} }, { rootMargin: '-25% 0px -70%' });
document.querySelectorAll('.categoria').forEach(s => vigia.observe(s));
// Lo que aparece al bajar.
const asoma = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('visto'); asoma.unobserve(e.target); } }, { rootMargin: '0px 0px -12%' });
document.querySelectorAll('.asoma').forEach(x => asoma.observe(x));
