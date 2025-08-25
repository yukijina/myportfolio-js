const currentYear = new Date().getFullYear();

const currentYearEl = document.querySelector('.current-year');
currentYearEl.textContent = currentYear;

const mobileLists = document.querySelector('.nav__list--mobile');
const navBackground = document.querySelector('.nav__background');
const closeIcon = document.querySelector('.nav__icon-svg__close');
const openIcon = document.querySelector('.nav__icon-svg__open');
const navIcon = document.querySelector('.nav__icon');

navIcon.addEventListener('click', function () {
  console.log('clicked');
  mobileLists.classList.toggle('disable');
  navBackground.classList.toggle('hidden');
  closeIcon.classList.toggle('hidden');
  openIcon.classList.toggle('hidden');
});
