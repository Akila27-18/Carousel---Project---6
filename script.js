const carousel = document.getElementById('carousel');
const track = document.getElementById('track');
const slides = Array.from(track.children);
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const dots = document.querySelectorAll('.dot');

let currentIndex = 0;
let interval;
let touchStartX = 0;
let touchEndX = 0;

// Clone first and last slides for infinite loop effect
const firstClone = slides[0].cloneNode(true);
const lastClone = slides[slides.length - 1].cloneNode(true);
track.appendChild(firstClone);
track.insertBefore(lastClone, slides[0]);

const allSlides = track.querySelectorAll('img');
let slideWidth = slides[0].clientWidth;
track.style.transform = `translateX(-${slideWidth}px)`;

// Update slide position
function moveToSlide(index) {
  track.style.transition = 'transform 0.5s ease-in-out';
  track.style.transform = `translateX(-${(index + 1) * slideWidth}px)`;
  currentIndex = index;
  updateDots();
}

// Update dots
function updateDots() {
  dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
}

// Handle infinite loop transition
track.addEventListener('transitionend', () => {
  if (allSlides[currentIndex + 1] === firstClone) {
    track.style.transition = 'none';
    track.style.transform = `translateX(-${slideWidth}px)`;
    currentIndex = 0;
  }
  if (allSlides[currentIndex + 1] === lastClone) {
    track.style.transition = 'none';
    track.style.transform = `translateX(-${slides.length * slideWidth}px)`;
    currentIndex = slides.length - 1;
  }
});

// Next and Previous
function showNextImage() { moveToSlide((currentIndex + 1) % slides.length); }
function showPrevImage() { moveToSlide((currentIndex - 1 + slides.length) % slides.length); }

// Auto-play
function startCarousel() { interval = setInterval(showNextImage, 3000); }
function stopCarousel() { clearInterval(interval); }

// Arrow navigation
nextBtn.addEventListener('click', showNextImage);
prevBtn.addEventListener('click', showPrevImage);

// Dot navigation
dots.forEach(dot => {
  dot.addEventListener('click', () => moveToSlide(parseInt(dot.dataset.index)));
});

// Hover pause
carousel.addEventListener('mouseenter', stopCarousel);
carousel.addEventListener('mouseleave', startCarousel);

// Swipe support
carousel.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; });
carousel.addEventListener('touchend', e => {
  touchEndX = e.changedTouches[0].screenX;
  if (touchEndX < touchStartX - 50) showNextImage();
  if (touchEndX > touchStartX + 50) showPrevImage();
});

// Initialize
startCarousel();
window.addEventListener('resize', () => {
  slideWidth = slides[0].clientWidth;
  track.style.transition = 'none';
  track.style.transform = `translateX(-${(currentIndex + 1) * slideWidth}px)`;
});
