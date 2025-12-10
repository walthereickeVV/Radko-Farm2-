// Многоязычный контент
const translations = {
    ar: {
        loading: "جاري تحميل الصيدلية الرقمية...",
        searchPlaceholder: "ابحث عن دواء...",
        addToCart: "أضف إلى السلة",
        viewDetails: "عرض التفاصيل",
        cartEmpty: "السلة فارغة",
        total: "المجموع:",
        checkout: "إتمام الشراء",
        aiPlaceholder: "اكتب سؤالك هنا...",
        reviewPlaceholder: "اكتب مراجعتك هنا...",
        newsletterPlaceholder: "بريدك الإلكتروني",
        subscribe: "اشتراك",
        categories: {
            all: "الكل",
            antibiotics: "المضادات الحيوية",
            painkillers: "مسكنات الألم",
            vitamins: "فيتامينات",
            chronic: "أمراض مزمنة"
        }
    },
    en: {
        loading: "Loading digital pharmacy...",
        searchPlaceholder: "Search for medicine...",
        addToCart: "Add to Cart",
        viewDetails: "View Details",
        cartEmpty: "Cart is empty",
        total: "Total:",
        checkout: "Checkout",
        aiPlaceholder: "Type your question here...",
        reviewPlaceholder: "Write your review here...",
        newsletterPlaceholder: "Your Email",
        subscribe: "Subscribe",
        categories: {
            all: "All",
            antibiotics: "Antibiotics",
            painkillers: "Painkillers",
            vitamins: "Vitamins",
            chronic: "Chronic Diseases"
        }
    },
    ru: {
        loading: "Загрузка цифровой аптеки...",
        searchPlaceholder: "Поиск лекарств...",
        addToCart: "В корзину",
        viewDetails: "Подробнее",
        cartEmpty: "Корзина пуста",
        total: "Итого:",
        checkout: "Оформить заказ",
        aiPlaceholder: "Введите ваш вопрос здесь...",
        reviewPlaceholder: "Напишите ваш отзыв здесь...",
        newsletterPlaceholder: "Ваш Email",
        subscribe: "Подписаться",
        categories: {
            all: "Все",
            antibiotics: "Антибиотики",
            painkillers: "Обезболивающие",
            vitamins: "Витамины",
            chronic: "Хронические болезни"
        }
    }
};

// База данных продуктов
const products = [
    {
        id: 1,
        name_ar: "أموكسيسيلين",
        name_en: "Amoxicillin",
        name_ru: "Амоксициллин",
        category: "antibiotics",
        description_ar: "مضاد حيوي واسع الطيف لعلاج الالتهابات البكتيرية",
        description_en: "Broad-spectrum antibiotic for treating bacterial infections",
        description_ru: "Антибиотик широкого спектра для лечения бактериальных инфекций",
        price: 85,
        image: "💊"
    },
    {
        id: 2,
        name_ar: "باراسيتامول",
        name_en: "Paracetamol",
        name_ru: "Парацетамол",
        category: "painkillers",
        description_ar: "مسكن للألم وخافض للحرارة",
        description_en: "Pain reliever and fever reducer",
        description_ru: "Обезболивающее и жаропонижающее",
        price: 25,
        image: "💊"
    },
    {
        id: 3,
        name_ar: "فيتامين سي",
        name_en: "Vitamin C",
        name_ru: "Витамин C",
        category: "vitamins",
        description_ar: "مكمل غذائي لتعزيز المناعة",
        description_en: "Dietary supplement for immune system support",
        description_ru: "Пищевая добавка для поддержки иммунной системы",
        price: 45,
        image: "💊"
    },
    {
        id: 4,
        name_ar: "ميتفورمين",
        name_en: "Metformin",
        name_ru: "Метформин",
        category: "chronic",
        description_ar: "لعلاج مرض السكري من النوع الثاني",
        description_en: "For treatment of type 2 diabetes",
        description_ru: "Для лечения диабета 2 типа",
        price: 65,
        image: "💊"
    },
    {
        id: 5,
        name_ar: "أيبوبروفين",
        name_en: "Ibuprofen",
        name_ru: "Ибупрофен",
        category: "painkillers",
        description_ar: "مضاد للالتهابات ومسكن للألم",
        description_en: "Anti-inflammatory and pain reliever",
        description_ru: "Противовоспалительное и обезболивающее",
        price: 35,
        image: "💊"
    },
    {
        id: 6,
        name_ar: "أوميبرازول",
        name_en: "Omeprazole",
        name_ru: "Омепразол",
        category: "chronic",
        description_ar: "لعلاج حرقة المعدة وقرحة المعدة",
        description_en: "For treatment of heartburn and stomach ulcers",
        description_ru: "Для лечения изжоги и язвы желудка",
        price: 75,
        image: "💊"
    },
    {
        id: 7,
        name_ar: "فيتامين د٣",
        name_en: "Vitamin D3",
        name_ru: "Витамин D3",
        category: "vitamins",
        description_ar: "مكمل فيتامين د للعظام والصحة العامة",
        description_en: "Vitamin D supplement for bones and overall health",
        description_ru: "Добавка витамина D для костей и общего здоровья",
        price: 55,
        image: "💊"
    },
    {
        id: 8,
        name_ar: "أزيثروميسين",
        name_en: "Azithromycin",
        name_ru: "Азитромицин",
        category: "antibiotics",
        description_ar: "مضاد حيوي لعلاج التهابات الجهاز التنفسي",
        description_en: "Antibiotic for treating respiratory infections",
        description_ru: "Антибиотик для лечения респираторных инфекций",
        price: 95,
        image: "💊"
    }
];

// Текущий язык и тема
let currentLang = 'ar';
let currentTheme = 'light';
let cart = [];

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    // Установка начального языка
    setLanguage('ar');
    
    // Загрузка продуктов
    loadProducts();
    
    // Инициализация слайдера отзывов
    initReviewsSlider();
    
    // Инициализация событий
    initEvents();
    
    // Скрыть прелоадер
    setTimeout(() => {
        document.querySelector('.preloader').style.opacity = '0';
        document.querySelector('.preloader').style.visibility = 'hidden';
    }, 2000);
});

// Установка языка
function setLanguage(lang) {
    currentLang = lang;
    
    // Обновить атрибуты HTML
    document.documentElement.lang = lang;
    if (lang === 'ar') {
        document.body.classList.add('rtl');
        document.body.classList.remove('ltr');
        document.documentElement.dir = 'rtl';
    } else {
        document.body.classList.add('ltr');
        document.body.classList.remove('rtl');
        document.documentElement.dir = 'ltr';
    }
    
    // Обновить активную кнопку языка
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.lang === lang) {
            btn.classList.add('active');
        }
    });
    
    // Обновить текст элементов
    document.querySelectorAll('[data-lang]').forEach(element => {
        if (element.dataset.lang === lang) {
            element.style.display = '';
        } else {
            element.style.display = 'none';
        }
    });
    
    // Обновить плейсхолдеры
    updatePlaceholders();
    
    // Обновить продукты
    loadProducts();
    
    // Обновить корзину
    updateCart();
}

// Обновление плейсхолдеров
function updatePlaceholders() {
    const t = translations[currentLang];
    
    // AI чат
    const aiInput = document.querySelector(`#chat-input${currentLang === 'en' ? '-en' : currentLang === 'ru' ? '-ru' : ''}`);
    if (aiInput) aiInput.placeholder = t.aiPlaceholder;
    
    // Отзывы
    const reviewInput = document.querySelector(`#review-text${currentLang === 'en' ? '-en' : currentLang === 'ru' ? '-ru' : ''}`);
    if (reviewInput) reviewInput.placeholder = t.reviewPlaceholder;
    
    // Рассылка
    const newsletterInput = document.querySelector(`#newsletter-email${currentLang === 'en' ? '-en' : currentLang === 'ru' ? '-ru' : ''}`);
    if (newsletterInput) newsletterInput.placeholder = t.newsletterPlaceholder;
}

// Загрузка продуктов
function loadProducts(category = 'all') {
    const container = document.getElementById('products-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        container.appendChild(productCard);
    });
}

// Создание карточки продукта
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">
            ${product.image}
        </div>
        <div class="product-info">
            <span class="product-category">${translations[currentLang].categories[product.category]}</span>
            <h3 class="product-name">${product[`name_${currentLang}`]}</h3>
            <p class="product-description">${product[`description_${currentLang}`]}</p>
            <div class="product-price">${product.price} ج.م</div>
            <div class="product-actions">
                <button class="add-to-cart" data-id="${product.id}">
                    ${translations[currentLang].addToCart}
                </button>
                <button class="view-details" data-id="${product.id}">
                    ${translations[currentLang].viewDetails}
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Инициализация слайдера отзывов
function initReviewsSlider() {
    const swiper = new Swiper('.reviews-slider', {
        slidesPerView: 1,
        spaceBetween: 30,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        },
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
    });
}

// Инициализация событий
function initEvents() {
    // Переключение языка
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            setLanguage(btn.dataset.lang);
        });
    });
    
    // Переключение темы
    document.querySelector('.theme-toggle').addEventListener('click', toggleTheme);
    
    // Фильтрация продуктов
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            loadProducts(btn.dataset.category);
        });
    });
    
    // Мобильное меню
    document.querySelector('.menu-toggle').addEventListener('click', () => {
        document.querySelector('.nav-menu').classList.toggle('active');
    });
    
    // Корзина
    document.querySelector('.cart-btn').addEventListener('click', () => {
        document.querySelector('.cart-sidebar').classList.add('active');
    });
    
    document.querySelector('.close-cart').addEventListener('click', () => {
        document.querySelector('.cart-sidebar').classList.remove('active');
    });
    
    // AI чат
    document.getElementById('send-message').addEventListener('click', sendMessage);
    document.querySelectorAll('.quick-question').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const question = e.target.dataset.question;
            askQuickQuestion(question);
        });
    });
    
    // Форма отзыва
    document.querySelectorAll('.stars-input i').forEach(star => {
        star.addEventListener('click', () => {
            const rating = star.dataset.rating;
            setRating(rating);
        });
    });
    
    document.getElementById('submit-review').addEventListener('click', submitReview);
    
    // Рассылка
    document.getElementById('subscribe-btn').addEventListener('click', subscribeNewsletter);
    
    // WhatsApp кнопка
    document.querySelector('.whatsapp-btn').addEventListener('click', () => {
        window.open(`https://wa.me/201275929754?text=${encodeURIComponent('مرحباً، أريد الاستفسار عن أدوية')}`, '_blank');
    });
    
    // Клик по внешней области корзины
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.cart-sidebar') && 
            !e.target.closest('.cart-btn') && 
            !e.target.closest('.cart-count')) {
            document.querySelector('.cart-sidebar').classList.remove('active');
        }
    });
    
    // Делегирование событий для динамических элементов
    document.addEventListener('click', (e) => {
        // Добавление в корзину
        if (e.target.closest('.add-to-cart')) {
            const productId = parseInt(e.target.closest('.add-to-cart').dataset.id);
            addToCart(productId);
        }
        
        // Просмотр деталей
        if (e.target.closest('.view-details')) {
            const productId = parseInt(e.target.closest('.view-details').dataset.id);
            showProductDetails(productId);
        }
        
        // Закрытие модального окна
        if (e.target.classList.contains('close-modal') || 
            e.target.classList.contains('modal')) {
            document.querySelector('.modal').classList.remove('active');
        }
        
        // Удаление из корзины
        if (e.target.classList.contains('remove-item')) {
            const productId = parseInt(e.target.dataset.id);
            removeFromCart(productId);
        }
        
        // Изменение количества
        if (e.target.classList.contains('decrease')) {
            const productId = parseInt(e.target.dataset.id);
            updateQuantity(productId, -1);
        }
        
        if (e.target.classList.contains('increase')) {
            const productId = parseInt(e.target.dataset.id);
            updateQuantity(productId, 1);
        }
    });
}

// Переключение темы
function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    document.querySelector('.theme-toggle i').className = 
        currentTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

// Добавление в корзину
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    showNotification(`${product[`name_${currentLang}`]} ${translations[currentLang].addToCart}`);
}

// Обновление корзины
function updateCart() {
    const cartCount = document.querySelector('.cart-count');
    const cartItems = document.getElementById('cart-items');
    const totalPrice = document.querySelector('.total-price');
    
    // Обновить счетчик
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Обновить список товаров
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = `<div class="empty-cart">${translations[currentLang].cartEmpty}</div>`;
    } else {
        let total = 0;
        
        cart.forEach(item => {
            total += item.price * item.quantity;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <span style="font-size: 2rem;">${item.image}</span>
                </div>
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${item[`name_${currentLang}`]}</h4>
                    <div class="cart-item-price">${item.price} ج.م</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn increase" data-id="${item.id}">+</button>
                    </div>
                    <button class="remove-item" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });
        
        totalPrice.textContent = `${total} ج.م`;
    }
}

// Удаление из корзины
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Обновление количества
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCart();
    }
}

// Показать детали продукта
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('product-modal');
    const modalContent = modal.querySelector('.modal-product');
    
    modalContent.innerHTML = `
        <div class="product-details">
            <div class="product-detail-image">
                <span style="font-size: 5rem;">${product.image}</span>
            </div>
            <div class="product-detail-info">
                <span class="product-category">${translations[currentLang].categories[product.category]}</span>
                <h2>${product[`name_${currentLang}`]}</h2>
                <p class="product-detail-description">${product[`description_${currentLang}`]}</p>
                
                <div class="product-detail-specs">
                    <div class="spec">
                        <span><i class="fas fa-prescription-bottle-alt"></i></span>
                        <div>
                            <strong>${currentLang === 'ar' ? 'النوع' : currentLang === 'en' ? 'Type' : 'Тип'}</strong>
                            <p>${currentLang === 'ar' ? 'علاجي' : currentLang === 'en' ? 'Therapeutic' : 'Лечебный'}</p>
                        </div>
                    </div>
                    <div class="spec">
                        <span><i class="fas fa-capsules"></i></span>
                        <div>
                            <strong>${currentLang === 'ar' ? 'الشكل' : currentLang === 'en' ? 'Form' : 'Форма'}</strong>
                            <p>${currentLang === 'ar' ? 'أقراص' : currentLang === 'en' ? 'Tablets' : 'Таблетки'}</p>
                        </div>
                    </div>
                    <div class="spec">
                        <span><i class="fas fa-calendar-alt"></i></span>
                        <div>
                            <strong>${currentLang === 'ar' ? 'صلاحية' : currentLang === 'en' ? 'Expiry' : 'Срок годности'}</strong>
                            <p>2025-12-31</p>
                        </div>
                    </div>
                </div>
                
                <div class="product-detail-price">
                    <span>${currentLang === 'ar' ? 'السعر:' : currentLang === 'en' ? 'Price:' : 'Цена:'}</span>
                    <h3>${product.price} ج.م</h3>
                </div>
                
                <button class="btn-primary add-to-cart-detail" data-id="${product.id}">
                    ${translations[currentLang].addToCart}
                </button>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
}

// Отправка сообщения в AI чат
function sendMessage() {
    const input = document.querySelector(`#chat-input${currentLang === 'en' ? '-en' : currentLang === 'ru' ? '-ru' : ''}`);
    const message = input.value.trim();
    
    if (!message) return;
    
    addMessage(message, 'user');
    input.value = '';
    
    // Имитация ответа AI
    setTimeout(() => {
        const responses = {
            ar: [
                "شكراً لسؤالك. أنا هنا للمساعدة في الاستفسارات الطبية العامة. هل يمكنك تقديم المزيد من التفاصيل؟",
                "هذا سؤال مهم. أنصحك باستشارة الصيدلي أو الطبيب للتشخيص الدقيق.",
                "يمكنني مساعدتك في معلومات عامة عن الأدوية. للاستشارة الطبية الشخصية، يرجى مراجعة الطبيب."
            ],
            en: [
                "Thank you for your question. I'm here to help with general medical inquiries. Can you provide more details?",
                "This is an important question. I advise you to consult a pharmacist or doctor for accurate diagnosis.",
                "I can help you with general information about medications. For personal medical advice, please consult a doctor."
            ],
            ru: [
                "Спасибо за ваш вопрос. Я здесь, чтобы помочь с общими медицинскими вопросами. Можете предоставить больше деталей?",
                "Это важный вопрос. Советую вам проконсультироваться с фармацевтом или врачом для точного диагноза.",
                "Я могу помочь вам с общей информацией о лекарствах. Для персональной медицинской консультации обратитесь к врачу."
            ]
        };
        
        const randomResponse = responses[currentLang][Math.floor(Math.random() * responses[currentLang].length)];
        addMessage(randomResponse, 'ai');
    }, 1000);
}

// Быстрые вопросы
function askQuickQuestion(type) {
    const questions = {
        dosage: {
            ar: "ما هي الجرعة المناسبة لهذا الدواء؟",
            en: "What is the appropriate dosage for this medication?",
            ru: "Какая подходящая дозировка для этого лекарства?"
        },
        interaction: {
            ar: "هل يتفاعل هذا الدواء مع أدوية أخرى؟",
            en: "Does this medication interact with other drugs?",
            ru: "Взаимодействует ли это лекарство с другими препаратами?"
        },
        side_effects: {
            ar: "ما هي الآثار الجانبية المحتملة؟",
            en: "What are the possible side effects?",
            ru: "Какие возможные побочные эффекты?"
        }
    };
    
    const question = questions[type][currentLang];
    addMessage(question, 'user');
    
    setTimeout(() => {
        const responses = {
            dosage: {
                ar: "الجرعة تعتمد على العمر والحالة الصحية. يجب استشارة الطبيب أو الصيدلي للجرعة الدقيقة.",
                en: "Dosage depends on age and health condition. Consult a doctor or pharmacist for exact dosage.",
                ru: "Дозировка зависит от возраста и состояния здоровья. Проконсультируйтесь с врачом или фармацевтом для точной дозировки."
            },
            interaction: {
                ar: "بعض الأدوية قد تتفاعل مع أدوية أخرى. يجب إخبار الطبيب بجميع الأدوية التي تتناولها.",
                en: "Some medications may interact with other drugs. Inform your doctor about all medications you're taking.",
                ru: "Некоторые лекарства могут взаимодействовать с другими препаратами. Сообщите врачу обо всех принимаемых лекарствах."
            },
            side_effects: {
                ar: "الآثار الجانبية تختلف حسب الدواء. اقرأ النشرة الطبية أو استشر الصيدلي.",
                en: "Side effects vary by medication. Read the medical leaflet or consult a pharmacist.",
                ru: "Побочные эффекты различаются в зависимости от лекарства. Прочтите медицинскую аннотацию или проконсультируйтесь с фармацевтом."
            }
        };
        
        addMessage(responses[type][currentLang], 'ai');
    }, 1000);
}

// Добавление сообщения в чат
function addMessage(text, sender) {
    const messagesContainer = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    messageDiv.innerHTML = `
        <div class="message-content">${text}</div>
    `;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Установка рейтинга
function setRating(rating) {
    const stars = document.querySelectorAll('.stars-input i');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
            star.className = 'fas fa-star active';
        } else {
            star.classList.remove('active');
            star.className = 'far fa-star';
        }
    });
}

// Отправка отзыва
function submitReview() {
    const reviewText = document.querySelector(`#review-text${currentLang === 'en' ? '-en' : currentLang === 'ru' ? '-ru' : ''}`).value;
    const stars = document.querySelectorAll('.stars-input i.active').length;
    
    if (!reviewText.trim() || stars === 0) {
        alert(currentLang === 'ar' ? 'يرجى إدخال التقييم والمراجعة' : 
              currentLang === 'en' ? 'Please enter rating and review' : 
              'Пожалуйста, введите оценку и отзыв');
        return;
    }
    
    // Имитация отправки
    const review = {
        text: reviewText,
        rating: stars,
        date: new Date().toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : currentLang === 'ru' ? 'ru-RU' : 'en-US'),
        name: currentLang === 'ar' ? 'عميل جديد' : currentLang === 'en' ? 'New Customer' : 'Новый клиент'
    };
    
    showNotification(currentLang === 'ar' ? 'شكراً لك على تقييمك!' : 
                    currentLang === 'en' ? 'Thank you for your review!' : 
                    'Спасибо за ваш отзыв!');
    
    // Очистка формы
    document.querySelector(`#review-text${currentLang === 'en' ? '-en' : currentLang === 'ru' ? '-ru' : ''}`).value = '';
    setRating(0);
}

// Подписка на рассылку
function subscribeNewsletter() {
    const email = document.querySelector(`#newsletter-email${currentLang === 'en' ? '-en' : currentLang === 'ru' ? '-ru' : ''}`).value;
    
    if (!validateEmail(email)) {
        alert(currentLang === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح' : 
              currentLang === 'en' ? 'Please enter a valid email' : 
              'Пожалуйста, введите действительный email');
        return;
    }
    
    showNotification(currentLang === 'ar' ? 'شكراً لك على الاشتراك!' : 
                    currentLang === 'en' ? 'Thank you for subscribing!' : 
                    'Спасибо за подписку!');
    
    document.querySelector(`#newsletter-email${currentLang === 'en' ? '-en' : currentLang === 'ru' ? '-ru' : ''}`).value = '';
}

// Валидация email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Показать уведомление
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Стили для уведомления
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        padding: 15px 25px;
        border-radius: var(--border-radius);
        box-shadow: var(--shadow-medium);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Анимации для уведомлений
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
`;
document.head.appendChild(style);

// Оформление заказа
document.querySelector('.checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) {
        alert(currentLang === 'ar' ? 'السلة فارغة' : 
              currentLang === 'en' ? 'Cart is empty' : 
              'Корзина пуста');
        return;
    }
    
    const orderSummary = cart.map(item => 
        `${item[`name_${currentLang}`]} × ${item.quantity} = ${item.price * item.quantity} ج.م`
    ).join('\n');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const message = currentLang === 'ar' ? 
        `طلبية من Radko-Farm:\n${orderSummary}\n\nالمجموع: ${total} ج.م\n\nالاسم: _______\nالعنوان: _______\nالهاتف: _______` :
        currentLang === 'en' ?
        `Order from Radko-Farm:\n${orderSummary}\n\nTotal: ${total} EGP\n\nName: _______\nAddress: _______\nPhone: _______` :
        `Заказ из Radko-Farm:\n${orderSummary}\n\nИтого: ${total} ег.ф.\n\nИмя: _______\nАдрес: _______\nТелефон: _______`;
    
    // Открыть WhatsApp с сообщением
    window.open(`https://wa.me/201275929754?text=${encodeURIComponent(message)}`, '_blank');
    
    // Очистить корзину
    cart = [];
    updateCart();
    document.querySelector('.cart-sidebar').classList.remove('active');
});