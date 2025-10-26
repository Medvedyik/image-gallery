const images = document.querySelector('.images');
const totalImages = document.querySelectorAll('.images img').length;
const leftBtn = document.querySelector('.left');
const rightBtn = document.querySelector('.right');
const dotsContainer = document.getElementById('dots');

let perPage = window.innerWidth <= 600 ? 1 : 3;
let currentIndex = 0;
let totalPages = 6;

for (let i = 0; i < totalPages; i++) {
  const dot = document.createElement('div');
  dot.classList.add('dot');
  dotsContainer.appendChild(dot);
}
const dots = document.querySelectorAll('.dot');

function updateGallery() {
  const offset = currentIndex * 300;
  images.style.transform = `translateX(-${offset}px)`;

  const currentDot = currentIndex % totalPages;
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentDot);
  });

  leftBtn.disabled = currentIndex === 0;
  rightBtn.disabled = currentIndex >= totalImages - perPage;
}

rightBtn.addEventListener('click', () => {
  if (currentIndex < totalImages - 1) {
    currentIndex++;
    updateGallery();
  }
});

leftBtn.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateGallery();
  }
});

window.addEventListener('resize', () => {
  perPage = window.innerWidth <= 600 ? 1 : 3;
  updateGallery();
});

updateGallery();
