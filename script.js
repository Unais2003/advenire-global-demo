const header = document.querySelector('#site-header');
const opening = document.querySelector('.opening-film');
const menu = document.querySelector('#site-menu');
const menuToggle = document.querySelector('#menu-toggle');
const menuClose = document.querySelector('#menu-close');
const searchPanel = document.querySelector('#search-panel');
const searchToggle = document.querySelector('#search-toggle');
const searchClose = document.querySelector('#search-close');
const searchInput = document.querySelector('#site-search');
const searchResults = [...document.querySelectorAll('#search-results a')];
const noResults = document.querySelector('#no-results');

function updateOverlayState() {
  const isOpen = menu.classList.contains('is-open') || searchPanel.classList.contains('is-open');
  document.body.classList.toggle('overlay-open', isOpen);
  document.querySelector('main').inert = isOpen;
  document.querySelector('footer').inert = isOpen;
}

function closeMenu() {
  menu.classList.remove('is-open');
  menu.setAttribute('aria-hidden', 'true');
  menu.inert = true;
  menuToggle.setAttribute('aria-expanded', 'false');
  updateOverlayState();
}

function openMenu() {
  closeSearch();
  menu.classList.add('is-open');
  menu.removeAttribute('inert');
  menu.setAttribute('aria-hidden', 'false');
  menuToggle.setAttribute('aria-expanded', 'true');
  updateOverlayState();
  menuClose.focus();
}

function closeSearch() {
  searchPanel.classList.remove('is-open');
  searchPanel.setAttribute('aria-hidden', 'true');
  searchPanel.inert = true;
  searchToggle.setAttribute('aria-expanded', 'false');
  updateOverlayState();
}

function openSearch() {
  closeMenu();
  searchPanel.classList.add('is-open');
  searchPanel.removeAttribute('inert');
  searchPanel.setAttribute('aria-hidden', 'false');
  searchToggle.setAttribute('aria-expanded', 'true');
  updateOverlayState();
  searchInput.focus();
}

menuToggle.addEventListener('click', () => {
  if (menu.classList.contains('is-open')) closeMenu();
  else openMenu();
});
menuClose.addEventListener('click', () => { closeMenu(); menuToggle.focus(); });
menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

searchToggle.addEventListener('click', () => {
  if (searchPanel.classList.contains('is-open')) closeSearch();
  else openSearch();
});
searchClose.addEventListener('click', () => { closeSearch(); searchToggle.focus(); });
searchPanel.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeSearch();
});
searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  let matches = 0;
  for (const link of searchResults) {
    const found = `${link.textContent} ${link.dataset.terms}`.toLowerCase().includes(query);
    link.hidden = !found;
    if (found) matches += 1;
  }
  noResults.hidden = matches > 0;
});
searchInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    const firstMatch = searchResults.find((link) => !link.hidden);
    if (firstMatch) firstMatch.click();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (menu.classList.contains('is-open')) { closeMenu(); menuToggle.focus(); }
  if (searchPanel.classList.contains('is-open')) { closeSearch(); searchToggle.focus(); }
});

document.querySelector('.header-brand').addEventListener('click', () => {
  closeMenu();
  closeSearch();
});

function updateHeader() {
  const onHero = opening && window.scrollY < opening.offsetHeight - 64;
  header.classList.toggle('on-hero', onHero);
  header.classList.toggle('is-scrolled', !onHero);
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

const approachVisual = document.querySelector('.approach-visual');
const approachWords = [...(approachVisual?.querySelectorAll('.approach-word') ?? [])];
if (approachVisual && approachWords.length > 1 && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let wordIndex = 0;
  let wordTimer;
  const showWord = (index) => {
    approachWords.forEach((word, position) => word.classList.toggle('is-active', position === index));
  };

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      if (wordTimer) return;
      wordIndex = 0;
      showWord(wordIndex);
      wordTimer = window.setInterval(() => {
        wordIndex = (wordIndex + 1) % approachWords.length;
        showWord(wordIndex);
      }, 2600);
      return;
    }

    window.clearInterval(wordTimer);
    wordTimer = undefined;
    showWord(0);
  }, { threshold: 0.35 });
  observer.observe(approachVisual);
}

document.querySelector('#year').textContent = new Date().getFullYear();
