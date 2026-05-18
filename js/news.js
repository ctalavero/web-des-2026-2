// ========================================
// news.js — Логіка секції новин (Accordion, статуси)
// ========================================
import { NEWS_DATA } from './data.js';

const newsListEl = document.getElementById('news-list');

const renderNews = () => {
    if (!newsListEl) return;
    newsListEl.innerHTML = '';
    
    const fragment = document.createDocumentFragment();

    // Сортуємо новини хронологічно (найновіші перші)
    const sortedNews = [...NEWS_DATA].sort((a, b) => new Date(b.date) - new Date(a.date));

    sortedNews.forEach((news) => {
        let statusHtml = '';
        let statusClass = '';

        if (news.status === 'important') {
            statusClass = 'news-item--important';
            statusHtml = '<span class="news-item__badge news-item__badge--warn">⚠️ ВАЖЛИВО</span>';
        } else if (news.status === 'critical') {
            statusClass = 'news-item--critical';
            statusHtml = '<span class="news-item__badge news-item__badge--error"><span class="pulse"></span> ДУЖЕ ВАЖЛИВО</span>';
        } else {
            statusHtml = '<span class="news-item__badge">📰 НОВИНА</span>';
        }

        const article = document.createElement('article');
        article.className = `news-item ${statusClass}`;
        article.setAttribute('data-id', news.id);
        
        const headerId = `news-header-${news.id}`;
        const contentId = `news-content-${news.id}`;

        article.innerHTML = `
            <div class="news-item__header" id="${headerId}" role="button" aria-expanded="false" aria-controls="${contentId}" tabindex="0">
                <div class="news-item__meta">
                    ${statusHtml}
                    <time class="news-item__date" datetime="${news.date}">${new Date(news.date).toLocaleDateString('uk-UA')}</time>
                </div>
                <h3 class="news-item__title">${news.title}</h3>
                <button class="news-item__toggle" type="button" tabindex="-1" aria-hidden="true">▼</button>
            </div>
            <div class="news-item__body" id="${contentId}" role="region" aria-labelledby="${headerId}" hidden>
                <div class="news-item__content">
                    <p>${news.content}</p>
                </div>
            </div>
        `;
        
        const header = article.querySelector('.news-item__header');
        const body = article.querySelector('.news-item__body');
        const toggleBtn = article.querySelector('.news-item__toggle');
        
        const toggleAccordion = () => {
            const isExpanded = article.classList.contains('news-item--expanded');
            
            // Згортаємо всі інші новини
            document.querySelectorAll('.news-item').forEach(item => {
                if (item !== article) {
                    item.classList.remove('news-item--expanded');
                    const otherBody = item.querySelector('.news-item__body');
                    const otherHeader = item.querySelector('.news-item__header');
                    if (otherBody) otherBody.hidden = true;
                    if (otherHeader) otherHeader.setAttribute('aria-expanded', 'false');
                }
            });

            // Тоглимо поточну
            if (isExpanded) {
                article.classList.remove('news-item--expanded');
                body.hidden = true;
                header.setAttribute('aria-expanded', 'false');
            } else {
                article.classList.add('news-item--expanded');
                body.hidden = false;
                header.setAttribute('aria-expanded', 'true');
            }
        };

        header.addEventListener('click', toggleAccordion);
        
        // Підтримка клавіатури
        header.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleAccordion();
            }
        });

        fragment.appendChild(article);
    });

    newsListEl.appendChild(fragment);
};

document.addEventListener('DOMContentLoaded', renderNews);
