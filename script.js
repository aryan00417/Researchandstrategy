document.documentElement.classList.add('js');

/* ---------- NEWS / EVENTS : yahan edit karein ---------- */
const NEWS = [
  { type: 'event', date: 'जल्द आ रहा है', title: 'विधान सभा चुनाव 2027 — रिसर्च अभियान', text: 'आगामी चुनावों के लिए ज़मीनी रिसर्च और सर्वे की तैयारी। विवरण जल्द साझा किया जाएगा।' },
  { type: 'news',  date: 'अपडेट', title: 'नई परियोजनाओं की घोषणा', text: 'उत्तर प्रदेश, पंजाब, उत्तराखण्ड, गोवा, गुजरात और हिमाचल प्रदेश पर केंद्रित आगामी प्रोजेक्ट।' },
  { type: 'event', date: 'जल्द आ रहा है', title: 'परामर्श सत्र', text: 'अपने क्षेत्र की रणनीति पर चर्चा के लिए WhatsApp या फोन पर संपर्क करें।' }
];
const list = document.getElementById('newsList');
list.innerHTML = NEWS.map(n => `
  <article class="news-card reveal">
    <span class="pill ${n.type === 'event' ? 'event' : ''}">${n.type === 'event' ? 'कार्यक्रम' : 'समाचार'}</span>
    <time>${n.date}</time>
    <h3>${n.title}</h3>
    <p>${n.text}</p>
  </article>`).join('');

/* ---------- Mobile menu ---------- */
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
const setMenu = open => {
  nav.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
};
burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

/* ---------- Header solid on scroll ---------- */
const bar = document.getElementById('topbar');
const onScroll = () => bar.classList.toggle('solid', window.scrollY > 30);
onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- Scroll reveal (staggered inside grids) ---------- */
document.querySelectorAll('.cards,.states,.team,.steps,.news,.checks').forEach(g =>
  [...g.children].forEach((c, i) => c.style.setProperty('--d', (i % 3) * 0.09 + 's')));
const io = new IntersectionObserver((es, o) => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); }
}), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
