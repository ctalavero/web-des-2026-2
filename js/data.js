// ========================================
// data.js — Дані для додатку (Масиви)
// ========================================

export const CAROUSEL_SLIDES = [
    {
        id: 1,
        title: "Епічні пригоди чекають!",
        description: "Gloomhaven зі знижкою 20% тільки цього тижня. Зберіть команду та рушайте в підземелля.",
        image: "img/carousel_1.webp",
        badge: "🔥 Акція"
    },
    {
        id: 2,
        title: "Новинка: Wingspan",
        description: "Найкраща гра про птахів тепер у наявності. Чудовий арт та глибокий геймплей.",
        image: "img/carousel_2.webp",
        badge: "🆕 Новинка"
    },
    {
        id: 3,
        title: "Ідеально для вечірки",
        description: "Купуй Codenames та отримуй Uno у подарунок! Зроби свої вихідні незабутніми.",
        image: "img/carousel_3.webp",
        badge: "🎁 Подарунок"
    }
];

// Інші масиви (NEWS_DATA, PRODUCTS, GALLERY_ITEMS) будуть додані пізніше
export const NEWS_DATA = [
    {
        id: 1,
        title: "Графік роботи на свята",
        date: "2026-05-18",
        status: "normal",
        summary: "Оновлений розклад роботи нашого магазину під час святкових днів.",
        content: "Шановні клієнти! Повідомляємо, що з 20 по 22 травня наш магазин працюватиме за скороченим графіком: з 10:00 до 16:00. Відправка замовлень буде здійснюватись наступного робочого дня. Бажаємо гарних свят!"
    },
    {
        id: 2,
        title: "Відкриття турніру з Catan",
        date: "2026-05-15",
        status: "important",
        summary: "Реєстрація на щорічний турнір відкрита. Головний приз — 5000 грн!",
        content: "Запрошуємо всіх любителів стратегії Catan на наш щорічний турнір, який відбудеться 1 червня. Реєстрація вже відкрита на нашому сайті. Кількість місць обмежена (32 учасники). Внесок за участь — 200 грн. Переможець отримає сертифікат на 5000 грн на покупки в DiceHaven!"
    },
    {
        id: 3,
        title: "Затримка поставок з Європи",
        date: "2026-05-10",
        status: "critical",
        summary: "Важлива інформація для тих, хто оформив передзамовлення на нові партії ігор.",
        content: "Увага! Через логістичні проблеми на кордоні, очікується затримка поставок партій ігор з Європи (включаючи довгоочікуваний наклад Frosthaven). Орієнтовна затримка складає 1-2 тижні. Ми робимо все можливе, щоб прискорити процес, і вибачаємось за незручності."
    },
    {
        id: 4,
        title: "Новий локалізатор на ринку",
        date: "2026-05-05",
        status: "normal",
        summary: "Раді повідомити про співпрацю з новим українським локалізатором настільних ігор.",
        content: "DiceHaven розпочинає співпрацю з новим видавництвом 'Ігрокуб'. Вже наступного тижня на наші полиці надійдуть їхні перші локалізації: 'Таємниці лісу' та 'Космічні пірати'. Підтримуймо українське!"
    }
];
export const PRODUCTS = [
    {
        id: 1,
        name: "Catan (Колонізатори)",
        type: "strategy",
        price: 1850,
        oldPrice: 2200,
        description: "Легендарна стратегія, де гравці колонізують острів Катан, видобуваючи ресурси та будуючи поселення.",
        image: "img/product_catan.webp",
        tags: ["ресурси", "торгівля", "острів"],
        rating: 4.8,
        players: "3-4",
        playTime: "60-120 хв"
    },
    {
        id: 2,
        name: "Ticket to Ride: Europe",
        type: "strategy",
        price: 2100,
        description: "Прокладайте залізничні маршрути через всю Європу. Прості правила та глибока стратегія.",
        image: "img/product_ttr.webp",
        tags: ["поїзди", "маршрути", "сім'я"],
        rating: 4.9,
        players: "2-5",
        playTime: "30-60 хв"
    },
    {
        id: 3,
        name: "Уно (UNO)",
        type: "card",
        price: 250,
        oldPrice: 300,
        description: "Найвідоміша карткова гра у світі. Мета — першим позбутися всіх карт.",
        image: "img/product_uno.webp",
        tags: ["швидка", "кольори", "сім'я"],
        rating: 4.5,
        players: "2-10",
        playTime: "15-30 хв"
    },
    {
        id: 4,
        name: "Вибухові кошенята",
        type: "card",
        price: 850,
        description: "Карткова версія російської рулетки з кошенятами, лазерами та козлами.",
        image: "img/product_kittens.webp",
        tags: ["весело", "рулетка", "гумор"],
        rating: 4.7,
        players: "2-5",
        playTime: "15 хв"
    },
    {
        id: 5,
        name: "Пандемія (Pandemic)",
        type: "coop",
        price: 1950,
        description: "Кооперативна гра, де ви працюєте разом, щоб врятувати світ від чотирьох небезпечних хвороб.",
        image: "img/product_pandemic.webp",
        tags: ["хвороби", "порятунок світу", "кооператив"],
        rating: 4.8,
        players: "2-4",
        playTime: "45-60 хв"
    },
    {
        id: 6,
        name: "Gloomhaven (Похмура гавань)",
        type: "coop",
        price: 6500,
        oldPrice: 7200,
        description: "Масштабна кооперативна гра з тактичними боями та розвитком персонажів.",
        image: "img/product_gloomhaven.webp",
        tags: ["рпг", "фентезі", "кампанія"],
        rating: 5.0,
        players: "1-4",
        playTime: "60-120 хв"
    },
    {
        id: 7,
        name: "Codenames (Кодові імена)",
        type: "party",
        price: 950,
        description: "Шпигунська гра на асоціації, де команди намагаються вгадати слова за підказками капітанів.",
        image: "img/product_codenames.webp",
        tags: ["слова", "асоціації", "шпигуни"],
        rating: 4.9,
        players: "2-8",
        playTime: "15 хв"
    },
    {
        id: 8,
        name: "Еліас (Alias)",
        type: "party",
        price: 750,
        oldPrice: 850,
        description: "Класична гра на пояснення слів на час. Ідеально для великих компаній.",
        image: "img/product_alias.webp",
        tags: ["пояснення", "час", "слова"],
        rating: 4.6,
        players: "4+",
        playTime: "45-60 хв"
    },
    {
        id: 9,
        name: "Крила (Wingspan)",
        type: "strategy",
        price: 2600,
        description: "Конкурентна гра про залучення птахів до своїх заповідників. Чудові ілюстрації.",
        image: "img/product_wingspan.webp",
        tags: ["птахи", "красива", "ресурси"],
        rating: 4.9,
        players: "1-5",
        playTime: "40-70 хв"
    },
    {
        id: 10,
        name: "Острів духів (Spirit Island)",
        type: "coop",
        price: 3800,
        description: "Кооперативна гра, де ви граєте за духів природи, які захищають свій острів від колонізаторів.",
        image: "img/product_spirit.webp",
        tags: ["духи", "складна", "кооператив"],
        rating: 4.8,
        players: "1-4",
        playTime: "90-120 хв"
    }
];
export const GALLERY_ITEMS = [
    {
        id: 1,
        image: "img/gallery_1.webp",
        title: "Турнір з Catan 2025"
    },
    {
        id: 2,
        image: "img/gallery_2.webp",
        title: "Розпаковка Gloomhaven"
    },
    {
        id: 3,
        image: "img/gallery_3.webp",
        title: "Вечірка з Вибуховими кошенятами"
    },
    {
        id: 4,
        image: "img/gallery_4.webp",
        title: "Клуб любителів Ticket to Ride"
    },
    {
        id: 5,
        image: "img/gallery_5.webp",
        title: "Емоції від перемоги в Пандемію"
    },
    {
        id: 6,
        image: "img/gallery_6.webp",
        title: "Дизайн компонентів Крила"
    },
    {
        id: 7,
        image: "img/gallery_7.webp",
        title: "Корпоратив за настільними іграми"
    },
    {
        id: 8,
        image: "img/gallery_8.webp",
        title: "Нові надходження на складах"
    }
];
