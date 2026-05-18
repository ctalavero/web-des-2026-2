// ========================================
// carousel.js — Логіка каруселі гарячих пропозицій
// ========================================
import { CAROUSEL_SLIDES } from './data.js';

const track = document.getElementById('carousel-track');
const btnPrev = document.getElementById('carousel-prev');
const btnNext = document.getElementById('carousel-next');
const dotsContainer = document.getElementById('carousel-dots');

let currentIndex = 0;
let autoplayTimer = null;
const AUTOPLAY_DELAY = 5000;

// Ініціалізація
const initCarousel = () => {
    // 1. Рендер слайдів
    track.innerHTML = '';
    CAROUSEL_SLIDES.forEach((slide) => {
        const slideEl = document.createElement('div');
        slideEl.className = 'carousel__slide';
        
        slideEl.innerHTML = `
            <div class="carousel__image-wrapper">
                <!-- Fallback background if image fails -->
                <div class="carousel__image-fallback">🎲 DiceHaven</div>
                <img src="${slide.image}" alt="${slide.title}" class="carousel__image" onerror="this.style.display='none'">
            </div>
            <div class="carousel__content">
                <span class="carousel__badge">${slide.badge}</span>
                <h3 class="carousel__title">${slide.title}</h3>
                <p class="carousel__desc">${slide.description}</p>
                <a href="#catalog" class="btn btn--primary">В каталог</a>
            </div>
        `;
        track.appendChild(slideEl);
    });

    // 2. Рендер точок
    dotsContainer.innerHTML = '';
    CAROUSEL_SLIDES.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.className = `carousel__dot ${idx === 0 ? 'active' : ''}`;
        dot.setAttribute('aria-label', `Перейти до слайду ${idx + 1}`);
        dot.addEventListener('click', () => goToSlide(idx));
        dotsContainer.appendChild(dot);
    });

    // 3. Запуск автопрокрутки
    startAutoplay();
};

const updateUI = () => {
    // Зсув треку
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    
    // Оновлення точок
    const dots = dotsContainer.querySelectorAll('.carousel__dot');
    dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
    });
};

const goToSlide = (index) => {
    currentIndex = index;
    updateUI();
    resetAutoplay();
};

const nextSlide = () => {
    currentIndex = (currentIndex + 1) % CAROUSEL_SLIDES.length;
    updateUI();
    resetAutoplay();
};

const prevSlide = () => {
    currentIndex = (currentIndex - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length;
    updateUI();
    resetAutoplay();
};

const startAutoplay = () => {
    autoplayTimer = setInterval(nextSlide, AUTOPLAY_DELAY);
};

const stopAutoplay = () => {
    if (autoplayTimer) clearInterval(autoplayTimer);
};

const resetAutoplay = () => {
    stopAutoplay();
    startAutoplay();
};

// Обробники подій
btnNext.addEventListener('click', nextSlide);
btnPrev.addEventListener('click', prevSlide);

// Пауза при наведенні
const carouselEl = document.getElementById('carousel');
carouselEl.addEventListener('mouseenter', stopAutoplay);
carouselEl.addEventListener('mouseleave', startAutoplay);

// Запуск
document.addEventListener('DOMContentLoaded', initCarousel);
