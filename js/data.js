// ========================================
// data.js — Дані для додатку (Масиви)
// ========================================

export const CAROUSEL_SLIDES = [
    {
        id: 1,
        title: "Епічні пригоди чекають!",
        description: "Gloomhaven зі знижкою 20% тільки цього тижня. Зберіть команду та рушайте в підземелля.",
        image: "",
        badge: "🔥 Акція"
    },
    {
        id: 2,
        title: "Новинка: Wingspan",
        description: "Найкраща гра про птахів тепер у наявності. Чудовий арт та глибокий геймплей.",
        image: "",
        badge: "🆕 Новинка"
    },
    {
        id: 3,
        title: "Ідеально для вечірки",
        description: "Купуй Codenames та отримуй Uno у подарунок! Зроби свої вихідні незабутніми.",
        image: "",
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
        image: "https://slingi.md/sites/default/files/styles/product_full/public/image_0.jpg?itok=0y4pH_L_",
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
        image: "https://gallu.com.ua/content/images/20/600x600l80br70/kvytok-na-poizd-yevropa-ticket-to-ride.-europe-74224712147711.webp",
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
        image: "",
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
        image: "https://content1.rozetka.com.ua/goods/images/big/410396834.jpg",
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
        image: "",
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
        image: "",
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
        image: "",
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
        image: "",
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
        image: "",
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
        image: "",
        tags: ["духи", "складна", "кооператив"],
        rating: 4.8,
        players: "1-4",
        playTime: "90-120 хв"
    }
];
export const GALLERY_ITEMS = [
    {
        id: 1,
        image: "https://geekach.com.ua/content/uploads/images/nastolnaya-igra%281%29.jpg",
        title: "Турнір з Catan 2025"
    },
    {
        id: 2,
        image: "https://geekach.com.ua/content/uploads/images/nastolnaya-igra%281%29.jpg",
        title: "Розпаковка Gloomhaven"
    },
    {
        id: 3,
        image: "https://geekach.com.ua/content/uploads/images/nastolnaya-igra%281%29.jpg",
        title: "Вечірка з Вибуховими кошенятами"
    },
    {
        id: 4,
        image: "https://geekach.com.ua/content/uploads/images/nastolnaya-igra%281%29.jpg",
        title: "Клуб любителів Ticket to Ride"
    },
    {
        id: 5,
        image: "https://geekach.com.ua/content/uploads/images/nastolnaya-igra%281%29.jpg",
        title: "Емоції від перемоги в Пандемію"
    },
    {
        id: 6,
        image: "https://geekach.com.ua/content/uploads/images/nastolnaya-igra%281%29.jpg",
        title: "Дизайн компонентів Крила"
    },
    {
        id: 7,
        image: "https://geekach.com.ua/content/uploads/images/nastolnaya-igra%281%29.jpg",
        title: "Корпоратив за настільними іграми"
    },
    {
        id: 8,
        image: "https://geekach.com.ua/content/uploads/images/nastolnaya-igra%281%29.jpg",
        title: "Нові надходження на складах"
    }
];
