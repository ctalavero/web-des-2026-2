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

// Оптимізація: Throttle функція для скролу
const throttle = (func, limit) => {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
};

window.addEventListener('scroll', throttle(handleScroll, 150));
scrollBtn.addEventListener('click', scrollToTop);
