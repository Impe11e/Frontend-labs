const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let current = 0;

function showSlide(index) {
  slides[current].classList.remove('slide--active');
  dots[current].classList.remove('dot--active');
  current = index;
  slides[current].classList.add('slide--active');
  dots[current].classList.add('dot--active');
}

dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));

setInterval(() => showSlide((current + 1) % slides.length), 6000);

const filterBtns = document.querySelectorAll('.filter__btn');
const items = document.querySelectorAll('.gallery__item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('filter__btn--active'));
    btn.classList.add('filter__btn--active');

    const filter = btn.dataset.filter;
    items.forEach(item => {
      const match = filter === 'all' || item.dataset.cat.split(' ').includes(filter);
      item.classList.toggle('gallery__item--hidden', !match);
    });
  });
});

const menuToggle = document.getElementById('menu-toggle');
document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => { menuToggle.checked = false; });
});
