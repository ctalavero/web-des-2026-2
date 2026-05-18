// ========================================
// nav.js — Навігація, пошук, модальне вікно авторизації
// ========================================

// ========== ДОМ ЕЛЕМЕНТИ ==========
const navLinks = document.querySelectorAll('.topbar__nav-link');
const authModal = document.getElementById('auth-modal');
const authBtn = document.getElementById('auth-btn');
const authClose = document.getElementById('auth-modal-close');
const authOverlay = document.getElementById('auth-modal');

// Таби авторизації
const tabLogin = document.getElementById('tab-login');
const tabRegister = document.getElementById('tab-register');
const panelLogin = document.getElementById('panel-login');
const panelRegister = document.getElementById('panel-register');

// Пошук
const searchInput = document.getElementById('search-input');

// ========== ПЛАВНА ПРОКРУТКА & АКТИВНИЙ ПУНКТ ==========
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        if (targetId === '#') return;
        
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            // Враховуємо висоту topbar
            const topbarHeight = document.getElementById('topbar').offsetHeight;
            const targetPosition = targetSection.getBoundingClientRect().top + window.scrollY - topbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer для активного пункту меню
const sections = document.querySelectorAll('.section');
const observerOptions = {
    root: null,
    rootMargin: '-80px 0px -50% 0px', // Зміщення через topbar
    threshold: 0
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => link.classList.remove('active'));
            const id = entry.target.getAttribute('id');
            const activeLink = document.querySelector(`.topbar__nav-link[href="#${id}"]`);
            if (activeLink) activeLink.classList.add('active');
        }
    });
}, observerOptions);

sections.forEach(section => sectionObserver.observe(section));

// ========== МОДАЛЬНЕ ВІКНО АВТОРИЗАЦІЇ ==========
const openAuthModal = () => {
    authModal.hidden = false;
    document.body.style.overflow = 'hidden'; // Заборона скролу
};

const closeAuthModal = () => {
    authModal.hidden = true;
    document.body.style.overflow = '';
};

authBtn.addEventListener('click', openAuthModal);
authClose.addEventListener('click', closeAuthModal);

// Закриття по кліку на overlay
authOverlay.addEventListener('click', (e) => {
    if (e.target === authOverlay) {
        closeAuthModal();
    }
});

// Закриття по Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !authModal.hidden) {
        closeAuthModal();
    }
});

// ========== ТАБИ АВТОРИЗАЦІЇ ==========
const switchTab = (tabToActivate, panelToShow, tabToDeactivate, panelToHide) => {
    tabToActivate.classList.add('auth-tab--active');
    tabToActivate.setAttribute('aria-selected', 'true');
    panelToShow.hidden = false;

    tabToDeactivate.classList.remove('auth-tab--active');
    tabToDeactivate.setAttribute('aria-selected', 'false');
    panelToHide.hidden = true;
};

tabLogin.addEventListener('click', () => {
    switchTab(tabLogin, panelLogin, tabRegister, panelRegister);
});

tabRegister.addEventListener('click', () => {
    switchTab(tabRegister, panelRegister, tabLogin, panelLogin);
});

// ========== ПОШУК ==========
// Буде доповнено у фічі catalog. Для початку просто dispatch event
searchInput.addEventListener('input', (e) => {
    const query = e.target.value;
    // Створюємо кастомну подію для інших скриптів
    const searchEvent = new CustomEvent('searchProducts', { detail: { query } });
    document.dispatchEvent(searchEvent);
});

export { openAuthModal, closeAuthModal };
