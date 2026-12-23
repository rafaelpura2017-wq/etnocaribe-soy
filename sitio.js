const menu = document.querySelector('.menu'), nav = document.querySelector('nav');
const abrir = si => { nav.classList.toggle('abierto', si); menu.setAttribute('aria-expanded', si); };
menu.addEventListener('click', () => abrir(!nav.classList.contains('abierto')));
nav.addEventListener('click', e => { if (e.target.matches('a')) abrir(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') abrir(false); });

document.querySelector('#cotizar').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target), v = k => (d.get(k) || '').trim();
  const texto = ['Hola, soy ' + v('nombre') + (v('institucion') ? ', de ' + v('institucion') : '') + '.',
    'Me interesa: ' + v('servicio') + '.', v('detalle')].filter(Boolean).join('\n');
  location.href = 'https://wa.me/573165345709?text=' + encodeURIComponent(texto);
});

// Fotos que pasan solas: portada y comedor
document.querySelectorAll('.ruleta, .pase').forEach(grupo => {
  const fotos = [...grupo.querySelectorAll('img[data-nombre]')];
  const mandos = grupo.querySelector('.mandos'), nombre = mandos.querySelector('p'), pausa = mandos.querySelector('.pausa');
  let actual = 0, encima = false, quieta = matchMedia('(prefers-reduced-motion: reduce)').matches, reloj;
  const mostrar = i => {
    actual = (i + fotos.length) % fotos.length;
    fotos.forEach((f, k) => { f.classList.toggle('activa', k === actual); f.setAttribute('aria-hidden', k !== actual); });
    nombre.textContent = fotos[actual].dataset.nombre;
  };
  const programar = () => {
    clearInterval(reloj);
    pausa.classList.toggle('quieta', quieta);
    pausa.setAttribute('aria-label', quieta ? 'Seguir pasando las fotos' : 'Detener las fotos');
    nombre.setAttribute('aria-live', quieta ? 'polite' : 'off');
    if (!quieta) reloj = setInterval(() => { if (!encima && !document.hidden) mostrar(actual + 1); }, 3800);
  };
  mandos.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b === pausa) quieta = !quieta; else mostrar(actual + Number(b.dataset.paso));
    programar();
  });
  const circulo = fotos[0].parentElement;
  circulo.addEventListener('mouseenter', () => { encima = true; });
  circulo.addEventListener('mouseleave', () => { encima = false; });
  mandos.hidden = false;
  mostrar(0);
  programar();
});

// Las secciones aparecen al bajar
if ('IntersectionObserver' in window) {
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ver = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('vista'); ver.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('section:not(.portada) h2, .comedor .pase, figure, .cifras > div, .entidades, .proyectos article, .mujer, .lista > div')
      .forEach(e => { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('aparece'); ver.observe(e); } });
  }
  // El botón flotante se esconde donde ya está el formulario
  const flotante = document.querySelector('.flotante');
  new IntersectionObserver(es => flotante.classList.toggle('fuera', es[0].isIntersecting)).observe(document.querySelector('#cotizar'));
}
