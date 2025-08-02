/* ===== Menú móvil ===== */
const burger = document.getElementById('burgerBtn');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => navLinks.classList.toggle('open'));

/* ===== Modo oscuro / claro ===== */
const darkToggle = document.getElementById('darkToggle');
darkToggle.addEventListener('click', () => document.body.classList.toggle('light'));

/* ===== Datos de juegos ===== */
const juegos = [
  { titulo: 'Elden Ring', genero: 'rpg', img: 'imagenes/eldenring.jpg', rating: 9.5 },
  { titulo: 'The Witcher 3', genero: 'accion', img: 'imagenes/thewitcher3.jpg', rating: 9.5 },
  { titulo: 'FC 25', genero: 'deportes', img: 'imagenes/fc25.png', rating: 7.9 },
  { titulo: 'God of War Ragnarök', genero: 'accion', img: 'imagenes/god.jpg', rating: 9.3 },
  { titulo: 'Starfield', genero: 'rpg', img: 'imagenes/starfield.jpg', rating: 8.9 },
  { titulo: 'NBA 2K26', genero: 'deportes', img: 'imagenes/nba2k26.png', rating: 8.4 }
];

/* ===== Datos de lanzamientos ===== */
const lanzamientos = [
  { titulo: 'GTA VI', fecha: '2026', img: 'imagenes/gta.jpg' },
  { titulo: 'The Elder Scrolls VI', fecha: 'TBA', img: 'imagenes/elder.jpg' },
  { titulo: 'Hollow Knight: Silksong', fecha: '2025', img: 'imagenes/silksong.jpg' }
];

/* ===== Renderizado de tarjetas ===== */
const gamesGrid = document.getElementById('gamesGrid');
const launchGrid = document.getElementById('launchGrid');

function crearTarjetaJuego(juego) {
  const card = document.createElement('div');
  card.className = 'game-card reveal';
  card.dataset.genero = juego.genero;
  card.innerHTML = `
    <img src="${juego.img}" alt="Portada ${juego.titulo}">
    <h3>${juego.titulo}</h3>
    <p class="rating">★ ${juego.rating}</p>`;
  gamesGrid.appendChild(card);
}
juegos.forEach(crearTarjetaJuego);

function crearTarjetaLanzamiento(game) {
  const card = document.createElement('div');
  card.className = 'launch-card reveal';
  card.innerHTML = `
    <img src="${game.img}" alt="Portada ${game.titulo}">
    <h3>${game.titulo}</h3>
    <p class="date">Lanzamiento: ${game.fecha}</p>`;
  launchGrid.appendChild(card);
}
lanzamientos.forEach(crearTarjetaLanzamiento);

/* ===== Filtro por género ===== */
const filterControls = document.getElementById('filterControls');
filterControls.addEventListener('click', e => {
  if (e.target.tagName !== 'BUTTON') return;
  [...filterControls.children].forEach(btn => btn.classList.remove('active'));
  e.target.classList.add('active');
  const filtro = e.target.dataset.filter;
  [...gamesGrid.children].forEach(card => {
    const visible = filtro === 'all' || card.dataset.genero === filtro;
    card.style.display = visible ? 'block' : 'none';
  });
});

/* ===== Formulario de contacto ===== */
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', e => {
  e.preventDefault();
  alert(`¡Gracias por tu mensaje, ${document.getElementById('name').value}! Pronto te contactaremos.`);
  contactForm.reset();
});

/* ===== Año dinámico ===== */
document.getElementById('year').textContent = new Date().getFullYear();

/* ===== Animación reveal ===== */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
