// The handbook is part of the home page. Let the browser handle links and history.
const guide = document.getElementById('guide');
const index = guide.querySelector('.guide-index');
const contents = guide.querySelector('#guide-contents');
const toggle = guide.querySelector('.guide-toggle');
const links = [...contents.querySelectorAll('a')];
const chapters = links.map(link => document.getElementById(link.hash.slice(1)));
const menuOpen = () => toggle.getAttribute('aria-expanded') === 'true';
const showMenu = open => toggle.setAttribute('aria-expanded', String(open));
showMenu(false);
toggle.addEventListener('click', () => showMenu(!menuOpen()));
document.addEventListener('click', event => {
  if (menuOpen() && !toggle.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuOpen()) {
    showMenu(false);
    toggle.focus();
    event.preventDefault();
  }
});
index.addEventListener('focusout', event => {
  if (event.relatedTarget && !index.contains(event.relatedTarget)) showMenu(false);
});

let current;
function trackChapter() {
  if (guide.getBoundingClientRect().top > innerHeight) return;
  const offset = parseFloat(getComputedStyle(chapters[0]).scrollMarginTop) + 2;
  const last = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const i = last ? chapters.length - 1 : chapters.findLastIndex(section => section.getBoundingClientRect().top <= offset);
  const active = links[Math.max(0, i)];
  if (current === active) return;
  current?.removeAttribute('aria-current');
  current = active;
  active.setAttribute('aria-current', 'location');
  const a = active.getBoundingClientRect(), box = contents.getBoundingClientRect();
  if (a.bottom > box.bottom || a.top < box.top) contents.scrollTop += a.top - box.top - box.height / 2;
}
window.addEventListener('scroll', trackChapter, {passive:true});
window.addEventListener('resize', trackChapter);
window.addEventListener('load', trackChapter);
trackChapter();

for (const section of chapters) {
  const heading = section.querySelector('h3,h4');
  const anchor = document.createElement('a');
  anchor.href = '#' + section.id;
  anchor.setAttribute('aria-label', 'Link to ' + heading.textContent);
  anchor.textContent = '#';
  heading.append(anchor);
}

const dialog = guide.querySelector('dialog');
dialog.addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => dialog.querySelector('img')?.remove());
for (const img of guide.querySelectorAll('.content img')) {
  if (img.closest('a')) continue;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'zoom';
  button.style.width = img.style.width;
  button.setAttribute('aria-label', 'Enlarge screenshot. ' + img.alt);
  img.style.removeProperty('width');
  img.replaceWith(button);
  button.append(img);
  button.addEventListener('click', () => {
    const full = new Image();
    full.alt = img.alt;
    full.src = img.src;
    dialog.append(full);
    dialog.showModal();
  });
}
