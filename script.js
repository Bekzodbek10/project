const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('bekzod-theme');
if (savedTheme === 'light') body.classList.add('light');
function updateThemeButton() {
    themeToggle.textContent = body.classList.contains('light') ? '🌙 Dark' : '☀️ Light';
}
updateThemeButton();
themeToggle.addEventListener('click', () => {
    body.classList.toggle('light');
    localStorage.setItem('bekzod-theme', body.classList.contains('light') ? 'light' : 'dark');
    updateThemeButton();
});

const navlinks = document.getElementById('navlinks');
document.getElementById('menuToggle').addEventListener('click', () => navlinks.classList.toggle('open'));
navlinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => navlinks.classList.remove('open')));

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.13 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => {
    backTop.classList.toggle('show', window.scrollY > 500);
    let current = 'home';
    document.querySelectorAll('main section[id]').forEach(section => {
        if (window.scrollY >= section.offsetTop - 150) current = section.id;
    });
    navlinks.querySelectorAll('a').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
}, { passive: true });
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
document.getElementById('year').textContent = new Date().getFullYear();
