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
