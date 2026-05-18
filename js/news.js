// ========================================
// news.js — Логіка секції новин (Accordion, статуси)
// ========================================
import { NEWS_DATA } from './data.js';

const newsListEl = document.getElementById('news-list');

const getStatusIcon = (status) => {
    switch(status) {
        case 'important': return '⚠️';
        case 'critical': return '<span class="pulse-icon">🔴</span>';
        default: return '📰';
    }
};

const getStatusLabel = (status) => {
    switch(status) {
        case 'important': return 'Важливо';
        case 'critical': return 'Дуже важливо';
        default: return 'Новина';
    }
};

const initNews = () => {
    if (!newsListEl) return;

    // Очищаємо контейнер
    newsListEl.innerHTML = '';

    // Сортуємо новини хронологічно (найновіші перші)
    const sortedNews = [...NEWS_DATA].sort((a, b) => new Date(b.date) - new Date(a.date));

    // Рендеримо новини
    sortedNews.forEach(news => {
        const article = document.createElement('article');
        article.className = `news-item news-item--${news.status}`;
        
        // Форматуємо дату (DD.MM.YYYY)
        const dateObj = new Date(news.date);
        const formattedDate = dateObj.toLocaleDateString('uk-UA');

        article.innerHTML = `
            <div class="news-item__header">
                <div class="news-item__meta">
                    <span class="news-item__icon">${getStatusIcon(news.status)}</span>
                    <span class="news-item__status-label">${getStatusLabel(news.status)}</span>
                    <span class="news-item__date">${formattedDate}</span>
                </div>
                <h3 class="news-item__title">${news.title}</h3>
                <p class="news-item__summary">${news.summary}</p>
                <button class="news-item__toggle" type="button" aria-expanded="false" aria-label="Розгорнути новину">
                    <span class="news-item__toggle-icon">▼</span>
                </button>
            </div>
            <div class="news-item__body" hidden>
                <div class="news-item__content">
                    ${news.content}
                </div>
            </div>
        `;

        // Обробник кліку для акордеону
        const header = article.querySelector('.news-item__header');
        const body = article.querySelector('.news-item__body');
        const toggleBtn = article.querySelector('.news-item__toggle');
        
        header.addEventListener('click', () => {
            const isExpanded = article.classList.contains('news-item--expanded');
            
            // Згортаємо всі інші новини (необов'язково, але робить акордеон "чистим")
            document.querySelectorAll('.news-item').forEach(item => {
                if (item !== article) {
                    item.classList.remove('news-item--expanded');
                    item.querySelector('.news-item__body').hidden = true;
                    item.querySelector('.news-item__toggle').setAttribute('aria-expanded', 'false');
                }
            });

            // Тоглимо поточну
            if (isExpanded) {
                article.classList.remove('news-item--expanded');
                body.hidden = true;
                toggleBtn.setAttribute('aria-expanded', 'false');
            } else {
                article.classList.add('news-item--expanded');
                body.hidden = false;
                toggleBtn.setAttribute('aria-expanded', 'true');
            }
        });

        newsListEl.appendChild(article);
    });
};

document.addEventListener('DOMContentLoaded', initNews);
