// ========================================
// scroll.js — Кнопка прокрутки вгору (BOM)
// ========================================

const scrollBtn = document.getElementById('scroll-top-btn');

// Показуємо кнопку, якщо прокрутили більше 300px
const handleScroll = () => {
    if (window.scrollY > 300) {
        scrollBtn.hidden = false;
    } else {
        scrollBtn.hidden = true;
    }
};

// Прокрутка вгору з використанням BOM
const scrollToTop = () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
};

window.addEventListener('scroll', handleScroll);
scrollBtn.addEventListener('click', scrollToTop);
