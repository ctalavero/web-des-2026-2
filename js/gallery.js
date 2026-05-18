// ========================================
// gallery.js — Логіка галереї (Показати більше)
// ========================================
import { GALLERY_ITEMS } from './data.js';

const gridEl = document.getElementById('gallery-grid');
const moreBtn = document.getElementById('gallery-more-btn');

let currentCount = 0;
const INITIAL_COUNT = 4;
const LOAD_MORE_COUNT = 4;

const renderGalleryItems = (count) => {
    const itemsToRender = GALLERY_ITEMS.slice(currentCount, currentCount + count);
    
    const fragment = document.createDocumentFragment();

    itemsToRender.forEach(item => {
        const div = document.createElement('div');
        div.className = 'gallery-item';
        // Анімація появи
        div.style.animation = 'slideDown 0.5s ease-out forwards';
        
        div.innerHTML = `
            <div class="gallery-item__fallback">📷</div>
            <img src="${item.image}" alt="${item.title}" class="gallery-item__img" loading="lazy" onerror="this.style.display='none'">
            <div class="gallery-item__overlay">
                <span class="gallery-item__title">${item.title}</span>
            </div>
        `;
        fragment.appendChild(div);
    });
    
    gridEl.appendChild(fragment);

    currentCount += itemsToRender.length;

    // Ховаємо кнопку, якщо показали всі фото
    if (currentCount >= GALLERY_ITEMS.length) {
        moreBtn.style.display = 'none';
    }
};

const initGallery = () => {
    if (!gridEl) return;
    
    // Очищаємо, якщо там щось було
    gridEl.innerHTML = '';
    currentCount = 0;
    
    renderGalleryItems(INITIAL_COUNT);
};

if (moreBtn) {
    moreBtn.addEventListener('click', () => {
        renderGalleryItems(LOAD_MORE_COUNT);
    });
}

document.addEventListener('DOMContentLoaded', initGallery);
