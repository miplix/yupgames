// Язык сайта: ru или en. Выбор кнопкой запоминается.
const root = document.documentElement;
const saved = localStorage.getItem('yg-lang');
const guess = /^(ru|uk|be|kk)/i.test(navigator.language || '') ? 'ru' : 'en';

function setLang(lang) {
  root.dataset.lang = lang;
  root.lang = lang;
  document.querySelectorAll('[data-set-lang]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.setLang === lang));
  });
  const t = document.querySelector(`meta[name="title-${lang}"]`);
  if (t) document.title = t.content;
}

document.querySelectorAll('[data-set-lang]').forEach((b) => {
  b.addEventListener('click', () => {
    localStorage.setItem('yg-lang', b.dataset.setLang);
    setLang(b.dataset.setLang);
  });
});

setLang(saved || guess);
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
