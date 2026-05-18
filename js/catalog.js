// ========================================
// catalog.js — Логіка каталогу товарів, фільтри, сортування
// ========================================
import { PRODUCTS } from './data.js';

// DOM Елементи
const gridEl = document.getElementById('products-grid');
const countEl = document.getElementById('catalog-count');
const emptyMsgEl = document.getElementById('catalog-empty');

// Фільтри та сортування
const filterBtns = document.querySelectorAll('.filter-btn');
const sortSelect = document.getElementById('sort-select');
const priceMinInput = document.getElementById('price-min');
const priceMaxInput = document.getElementById('price-max');
const priceApplyBtn = document.getElementById('price-apply-btn');

// Стан каталогу
let state = {
    category: 'all',
    search: '',
    sortBy: 'name-asc', // 'name-asc', 'name-desc', 'price-asc', 'price-desc', 'rating'
    priceMin: 0,
    priceMax: Infinity
};

// Зірочки рейтингу
const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let starsHtml = '';
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            starsHtml += '<span class="star full">★</span>';
        } else if (i === fullStars && hasHalfStar) {
            starsHtml += '<span class="star half">★</span>'; // В ідеалі тут пів-зірки, але для простоти
        } else {
            starsHtml += '<span class="star empty">☆</span>';
        }
    }
    return starsHtml;
};

// Рендер однієї картки
const createProductCard = (product) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    // Перевірка знижки
    let badgeHtml = '';
    let priceHtml = '';
    if (product.oldPrice) {
        const discount = Math.round((1 - product.price / product.oldPrice) * 100);
        badgeHtml = `<span class="product-card__badge">-${discount}%</span>`;
        priceHtml = `
            <span class="product-card__price-old mono">${product.oldPrice} ₴</span>
            <span class="product-card__price mono">${product.price} ₴</span>
        `;
    } else {
        priceHtml = `<span class="product-card__price mono">${product.price} ₴</span>`;
    }

    card.innerHTML = `
        <div class="product-card__image-wrapper">
            ${badgeHtml}
            <div class="product-card__image-fallback">🎲</div>
            <img src="${product.image}" alt="${product.name}" class="product-card__image" loading="lazy" onerror="this.style.display='none'">
        </div>
        <div class="product-card__body">
            <h3 class="product-card__title">${product.name}</h3>
            
            <div class="product-card__meta">
                <span title="Кількість гравців">👥 ${product.players}</span>
                <span title="Час партії">⏱️ ${product.playTime}</span>
            </div>
            
            <p class="product-card__desc">${product.description}</p>
            
            <div class="product-card__footer">
                <div class="product-card__rating" title="Рейтинг: ${product.rating}">
                    ${renderStars(product.rating)}
                </div>
                <div class="product-card__pricing">
                    ${priceHtml}
                </div>
            </div>
            
            <button class="btn btn--primary btn--full add-to-cart-btn" data-id="${product.id}" type="button">
                🛒 В кошик
            </button>
        </div>
    `;

    return card;
};

// Головна функція фільтрації та рендеру
const applyFiltersAndRender = () => {
    let filtered = [...PRODUCTS];

    // 1. Пошук
    if (state.search) {
        const query = state.search.toLowerCase();
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query) ||
            p.tags.some(t => t.toLowerCase().includes(query))
        );
    }

    // 2. Категорія
    if (state.category !== 'all') {
        filtered = filtered.filter(p => p.type === state.category);
    }

    // 3. Ціна
    filtered = filtered.filter(p => p.price >= state.priceMin && p.price <= state.priceMax);

    // 4. Сортування
    filtered.sort((a, b) => {
        switch (state.sortBy) {
            case 'name-asc': return a.name.localeCompare(b.name, 'uk');
            case 'name-desc': return b.name.localeCompare(a.name, 'uk');
            case 'price-asc': return a.price - b.price;
            case 'price-desc': return b.price - a.price;
            case 'rating': return b.rating - a.rating;
            default: return 0;
        }
    });

    // Очищаємо грід
    gridEl.innerHTML = '';
    
    // Рендер
    if (filtered.length === 0) {
        emptyMsgEl.hidden = false;
        countEl.textContent = `Знайдено: 0`;
    } else {
        emptyMsgEl.hidden = true;
        countEl.textContent = `Знайдено товарів: ${filtered.length}`;
        filtered.forEach(p => {
            gridEl.appendChild(createProductCard(p));
        });
    }
};

// Обробники подій

// Кліки по категоріях
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Оновлюємо UI кнопок
        filterBtns.forEach(b => b.classList.remove('filter-btn--active'));
        btn.classList.add('filter-btn--active');
        
        // Оновлюємо стан
        state.category = btn.dataset.filter;
        applyFiltersAndRender();
    });
});

// Зміна сортування
sortSelect.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    applyFiltersAndRender();
});

// Ціновий діапазон
priceApplyBtn.addEventListener('click', () => {
    const minVal = parseFloat(priceMinInput.value);
    const maxVal = parseFloat(priceMaxInput.value);
    
    state.priceMin = !isNaN(minVal) ? minVal : 0;
    state.priceMax = !isNaN(maxVal) ? maxVal : Infinity;
    
    applyFiltersAndRender();
});

// Глобальний пошук (отримуємо подію з nav.js)
document.addEventListener('searchProducts', (e) => {
    state.search = e.detail.query;
    applyFiltersAndRender();
});

// Ініціалізація
document.addEventListener('DOMContentLoaded', applyFiltersAndRender);
