// ========================================
// promo.js — Робота з BOM (Таймери, модалки)
// ========================================

const subBar = document.getElementById('subscription-bar');
const subYesBtn = document.getElementById('subscribe-yes-btn');
const subNoBtn = document.getElementById('subscribe-no-btn');

const adOverlay = document.getElementById('ad-modal');
const adCloseBtn = document.getElementById('ad-close-btn');
const adCatalogLink = document.getElementById('ad-catalog-link');

const AD_DELAY = 10000; // 10 секунд до появи реклами
const SUB_DELAY = 3000; // 3 секунди до появи підписки
const AD_TIMER_SECONDS = 5; // 5 секунд, поки кнопка "Закрити" неактивна

let adInterval = null;

// ========== НЕМОДАЛЬНЕ ВІКНО ПІДПИСКИ ==========
const showSubscriptionBar = () => {
    // Перевіряємо, чи юзер вже відповів
    if (localStorage.getItem('subscribed')) return;
    
    subBar.hidden = false;
};

const handleSubscribeClick = (agreed) => {
    localStorage.setItem('subscribed', agreed ? 'yes' : 'no');
    subBar.hidden = true;
    if (agreed) {
        alert("Дякуємо за підписку! 🎉");
    }
};

subYesBtn.addEventListener('click', () => handleSubscribeClick(true));
subNoBtn.addEventListener('click', () => handleSubscribeClick(false));

// ========== РЕКЛАМНЕ ВІКНО З ТАЙМЕРОМ ==========
const showAdModal = () => {
    // Показуємо рекламу раз на 24 години (localStorage замість sessionStorage)
    const lastShown = localStorage.getItem('adShownDate');
    const now = new Date().getTime();
    if (lastShown && now - parseInt(lastShown, 10) < 24 * 60 * 60 * 1000) {
        return; 
    }
    localStorage.setItem('adShownDate', now.toString());

    adOverlay.hidden = false;
    document.body.style.overflow = 'hidden';

    // Focus Trap
    adCatalogLink.focus();

    let secondsLeft = AD_TIMER_SECONDS;
    adCloseBtn.disabled = true;
    adCloseBtn.textContent = `Закрити через ${secondsLeft}...`;

    adInterval = setInterval(() => {
        secondsLeft -= 1;
        if (secondsLeft <= 0) {
            clearInterval(adInterval);
            adCloseBtn.disabled = false;
            adCloseBtn.textContent = 'Закрити';
        } else {
            adCloseBtn.textContent = `Закрити через ${secondsLeft}...`;
        }
    }, 1000);
};

const closeAdModal = () => {
    adOverlay.hidden = true;
    document.body.style.overflow = '';
    if (adInterval) clearInterval(adInterval);
};

adCloseBtn.addEventListener('click', closeAdModal);

// Якщо клікнули на "Перейти до каталогу", закриваємо рекламу і йдемо туди
adCatalogLink.addEventListener('click', closeAdModal);

// ========== ІНІЦІАЛІЗАЦІЯ ==========
document.addEventListener('DOMContentLoaded', () => {
    // BOM: setTimeout
    setTimeout(showSubscriptionBar, SUB_DELAY);
    setTimeout(showAdModal, AD_DELAY);
});
