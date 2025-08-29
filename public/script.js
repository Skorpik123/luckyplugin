// LuckyPlugin v3.0.0 - Complete Ecosystem JavaScript (FIXED)

// Application Data
const appData = {
  siteInfo: {
    name: "LuckyPlugin",
    tagline: "Твоя удача в мире RUST",
    description: "Полная экосистема для RUST разработчиков: магазин плагинов, VIP подписки и активное сообщество",
    version: "3.0.0",
    totalRevenue: 345678,
    monthlyRevenue: 52150,
    totalUsers: 23764,
    activeUsers: 1847,
    vipUsers: 234,
    forumPosts: 1547,
    forumTopics: 389
  },
  
  vipPlans: [
    {
      id: "basic",
      name: "Basic VIP",
      price: 299,
      yearlyPrice: 2999,
      color: "#4CAF50",
      icon: "star",
      benefits: [
        "Скидка 10% на все покупки",
        "Ранний доступ к новинкам", 
        "Приоритетная поддержка",
        "Доступ к VIP разделу форума",
        "Ежемесячные бонусы"
      ]
    },
    {
      id: "premium", 
      name: "Premium VIP",
      price: 599,
      yearlyPrice: 5999,
      color: "#FF9800",
      icon: "crown", 
      benefits: [
        "Скидка 20% на все покупки",
        "Доступ к эксклюзивным плагинам",
        "Бета-тестирование новых функций",
        "Персональные консультации", 
        "VIP значки и статусы",
        "Все привилегии Basic VIP"
      ],
      popular: true
    },
    {
      id: "ultimate",
      name: "Ultimate VIP", 
      price: 1199,
      yearlyPrice: 11999,
      color: "#9C27B0",
      icon: "gem",
      benefits: [
        "Скидка 30% на все покупки",
        "Персональный менеджер",
        "API доступ для разработчиков",
        "Участие в разработке продуктов",
        "Эксклюзивные мероприятия",
        "Все привилегии Premium VIP"
      ]
    },
    {
      id: "lifetime",
      name: "Lifetime VIP",
      price: 24999,
      color: "#FFD700", 
      icon: "infinity",
      benefits: [
        "Пожизненная подписка Ultimate",
        "Все будущие функции бесплатно",
        "VIP статус навсегда",
        "Особый значок Lifetime",
        "Влияние на развитие платформы"
      ],
      exclusive: true
    }
  ],
  
  forumCategories: [
    {
      id: "general",
      name: "Общий раздел",
      icon: "home",
      color: "#4CAF50",
      description: "Новости, анонсы и общие обсуждения",
      topicCount: 89,
      postCount: 456,
      isVip: false
    },
    {
      id: "support", 
      name: "Помощь и поддержка",
      icon: "question-circle",
      color: "#2196F3", 
      description: "Вопросы по настройке и использованию плагинов",
      topicCount: 134,
      postCount: 678,
      isVip: false
    },
    {
      id: "development",
      name: "Разработка",
      icon: "code",
      color: "#FF9800",
      description: "Обсуждение разработки и технические вопросы", 
      topicCount: 67,
      postCount: 234,
      isVip: false
    },
    {
      id: "reviews",
      name: "Отзывы и предложения", 
      icon: "star",
      color: "#9C27B0",
      description: "Отзывы о плагинах и предложения по улучшению",
      topicCount: 45,
      postCount: 123,
      isVip: false
    },
    {
      id: "vip",
      name: "VIP зона",
      icon: "crown", 
      color: "#FFD700",
      description: "Эксклюзивный раздел для VIP пользователей",
      topicCount: 23,
      postCount: 87,
      isVip: true
    },
    {
      id: "announcements",
      name: "Объявления",
      icon: "bullhorn",
      color: "#F44336",
      description: "Официальные новости и объявления",
      topicCount: 15,
      postCount: 45,
      isVip: false
    }
  ],
  
  forumTopics: [
    {
      id: 1,
      categoryId: "general",
      title: "Добро пожаловать в LuckyPlugin Community!",
      content: "Рады приветствовать всех в нашем сообществе! Здесь вы можете найти помощь, поделиться опытом и обсудить всё, что касается RUST плагинов.",
      authorId: 1,
      authorName: "LuckyAdmin",
      createdDate: "2025-08-01",
      lastActivity: "2025-08-25",
      views: 234,
      replies: 12,
      isSticky: true,
      isLocked: false,
      likes: 45
    },
    {
      id: 2,
      categoryId: "support",
      title: "Как настроить Lucky Loot System?",
      content: "Привет! Купил плагин Lucky Loot System, но не могу разобраться с настройкой системы везения. Можете помочь?",
      authorId: 2,
      authorName: "LuckyGamer", 
      createdDate: "2025-08-20",
      lastActivity: "2025-08-25",
      views: 156,
      replies: 8,
      isSticky: false,
      isLocked: false,
      likes: 12
    },
    {
      id: 3,
      categoryId: "development",
      title: "API для интеграции с внешними системами",
      content: "Планируется ли API для интеграции плагинов с внешними системами мониторинга? Было бы здорово получать статистику в Discord.",
      authorId: 4,
      authorName: "AdminPro",
      createdDate: "2025-08-18",
      lastActivity: "2025-08-24",
      views: 89,
      replies: 5,
      isSticky: false,
      isLocked: false,
      likes: 8
    },
    {
      id: 4,
      categoryId: "reviews",
      title: "Fortune Mining - отличный плагин!",
      content: "Поставил Fortune Mining на свой сервер месяц назад. Игроки очень довольны! Добыча стала намного интереснее.",
      authorId: 3,
      authorName: "VipUser",
      createdDate: "2025-08-15",
      lastActivity: "2025-08-23",
      views: 98,
      replies: 4,
      isSticky: false,
      isLocked: false,
      likes: 15
    },
    {
      id: 5,
      categoryId: "vip",
      title: "VIP Beta: новый плагин Clan Wars Pro",
      content: "VIP участники могут протестировать новую версию Clan Wars Pro с системой территорий. Ссылка для скачивания в личных сообщениях.",
      authorId: 1,
      authorName: "LuckyAdmin",
      createdDate: "2025-08-22",
      lastActivity: "2025-08-25",
      views: 45,
      replies: 7,
      isSticky: true,
      isLocked: false,
      likes: 23
    },
    {
      id: 6,
      categoryId: "announcements", 
      title: "Обновление системы отзывов",
      content: "Мы обновили систему отзывов! Теперь вы можете прикреплять скриншоты и видео к своим отзывам.",
      authorId: 1,
      authorName: "LuckyAdmin",
      createdDate: "2025-08-24",
      lastActivity: "2025-08-25",
      views: 187,
      replies: 6,
      isSticky: true,
      isLocked: false,
      likes: 34
    }
  ],
  
  demoUsers: [
    {
      id: 1,
      username: "LuckyAdmin",
      email: "admin@luckyplugin.ru",
      password: "admin123",
      balance: 75000,
      role: "admin",
      avatar: "LA",
      isVip: true,
      vipLevel: "lifetime",
      vipExpiry: null,
      registeredDate: "2025-01-15",
      purchases: [1, 3, 15, 2, 5, 7],
      favorites: [1, 5, 8, 12],
      isNewUser: false,
      reviewsWritten: [1, 2, 3],
      moderator: true,
      isActive: true,
      lastLogin: "2025-08-25",
      totalSpent: 8547,
      forumPosts: 45,
      reputation: 2500
    },
    {
      id: 2,
      username: "LuckyGamer",
      email: "luckygamer@mail.ru", 
      password: "lucky123",
      balance: 15420,
      role: "user",
      avatar: "LG",
      isVip: false,
      vipLevel: null,
      vipExpiry: null,
      registeredDate: "2025-02-28",
      purchases: [2, 4, 7, 1, 8],
      favorites: [2, 6, 9],
      isNewUser: false,
      reviewsWritten: [4, 5, 6],
      moderator: false,
      isActive: true,
      lastLogin: "2025-08-24",
      totalSpent: 4396,
      forumPosts: 23,
      reputation: 450
    },
    {
      id: 3,
      username: "VipUser",
      email: "vip@user.com",
      password: "vip123",
      balance: 12000,
      role: "user",
      avatar: "VU",
      isVip: true,
      vipLevel: "basic",
      vipExpiry: "2025-09-25",
      registeredDate: "2025-07-01",
      purchases: [1, 5, 9],
      favorites: [1, 3, 5],
      isNewUser: false,
      reviewsWritten: [7, 8],
      moderator: false,
      isActive: true,
      lastLogin: "2025-08-25",
      totalSpent: 3200,
      forumPosts: 12,
      reputation: 180
    },
    {
      id: 4,
      username: "AdminPro",
      email: "admin.pro@rust.com",
      password: "admin456",
      balance: 35000,
      role: "user",
      avatar: "AP",
      isVip: true,
      vipLevel: "premium",
      vipExpiry: "2026-08-25",
      registeredDate: "2025-02-01",
      purchases: [1, 3, 5, 7, 9, 11, 13, 15],
      favorites: [1, 5, 11],
      isNewUser: false,
      reviewsWritten: [9, 10, 11],
      moderator: false,
      isActive: true,
      lastLogin: "2025-08-23",
      totalSpent: 15843,
      forumPosts: 67,
      reputation: 890
    },
    {
      id: 5,
      username: "ForumMaster",
      email: "forum@master.com",
      password: "forum123",
      balance: 8000,
      role: "moderator",
      avatar: "FM",
      isVip: true,
      vipLevel: "ultimate",
      vipExpiry: "2026-12-31",
      registeredDate: "2025-03-15",
      purchases: [2, 6, 8, 10, 12],
      favorites: [2, 6, 10],
      isNewUser: false,
      reviewsWritten: [12, 13],
      moderator: true,
      isActive: true,
      lastLogin: "2025-08-25",
      totalSpent: 2500,
      forumPosts: 156,
      reputation: 1650
    }
  ],
  
  plugins: [
    {
      id: 1,
      name: "Lucky Loot System",
      shortDesc: "Продвинутая система лута с элементами удачи",
      fullDesc: "Мощная система выпадения лута с алгоритмами удачи. Включает настраиваемые таблицы выпадения, систему везения, бонусные множители и интеграцию с экономикой сервера.",
      price: 1299,
      originalPrice: 1599,
      rating: 4.8,
      downloads: 3847,
      category: "pvp",
      tags: ["loot", "luck", "drops", "economy"],
      compat: ["uMod", "Carbon"],
      version: "2.1.5",
      lastUpdate: "2025-08-20",
      isNew: false,
      isPopular: true,
      hasDiscount: true,
      isVip: false,
      features: ["Настраиваемые таблицы лута", "Система везения", "Бонусные множители", "Интеграция с экономикой"]
    },
    {
      id: 2,
      name: "Fortune Mining",
      shortDesc: "Улучшенная добыча ресурсов с бонусами",
      fullDesc: "Революционная система добычи ресурсов с элементами везения. Добавляет шансы на двойную добычу, редкие материалы и бонусы за серии удачных ударов.",
      price: 899,
      originalPrice: null,
      rating: 4.5,
      downloads: 2203,
      category: "economy",
      tags: ["mining", "resources", "bonus"],
      compat: ["uMod"],
      version: "1.8.2",
      lastUpdate: "2025-08-18",
      isNew: false,
      isPopular: true,
      hasDiscount: false,
      isVip: false,
      features: ["Двойная добыча", "Редкие материалы", "Серии ударов", "Статистика"]
    },
    {
      id: 3,
      name: "Lucky PvP Events",
      shortDesc: "Захватывающие PvP события с призами",
      fullDesc: "Автоматические PvP турниры с системой везения в наградах. Включает арены, турнирную сетку, призовой фонд и специальные бонусы для удачливых игроков.",
      price: 1599,
      originalPrice: 1999,
      rating: 4.9,
      downloads: 1456,
      category: "pvp",
      tags: ["pvp", "events", "tournaments", "lucky"],
      compat: ["uMod", "Carbon"],
      version: "3.0.1",
      lastUpdate: "2025-08-22",
      isNew: true,
      isPopular: false,
      hasDiscount: true,
      isVip: false,
      features: ["Автоматические турниры", "Система арен", "Призовой фонд", "Турнирная сетка"]
    },
    {
      id: 4,
      name: "Basic Chat",
      shortDesc: "Простая система чата для сервера",
      fullDesc: "Базовая система чата с основными функциями: цветные сообщения, префиксы, анти-спам защита. Идеально подходит для новых серверов.",
      price: 0,
      originalPrice: null,
      rating: 4.1,
      downloads: 5234,
      category: "qol",
      tags: ["chat", "free", "basic"],
      compat: ["uMod"],
      version: "1.2.0",
      lastUpdate: "2025-08-10",
      isNew: false,
      isPopular: true,
      hasDiscount: false,
      isVip: false,
      features: ["Цветные сообщения", "Префиксы", "Анти-спам", "Простая настройка"]
    },
    {
      id: 16,
      name: "VIP Exclusive Arsenal",
      shortDesc: "Эксклюзивное оружие и предметы для VIP серверов",
      fullDesc: "Уникальное оружие с особыми свойствами, доступное только VIP игрокам. Включает кастомные модели, эффекты и урон.",
      price: 2499,
      originalPrice: null,
      rating: 4.9,
      downloads: 156,
      category: "vip",
      tags: ["weapons", "exclusive", "vip"],
      compat: ["Carbon"],
      version: "1.3.0",
      lastUpdate: "2025-08-23",
      isNew: true,
      isPopular: false,
      hasDiscount: false,
      isVip: true,
      vipLevel: "premium",
      features: ["Уникальные модели", "Особые эффекты", "Повышенный урон", "Эксклюзивность"]
    },
    {
      id: 17,
      name: "Ultimate Events Pack",
      shortDesc: "Комплект из 10 эксклюзивных ивентов",
      fullDesc: "Масштабные события для всего сервера: нашествия зомби, падения метеоритов, сокровища пиратов и многое другое.",
      price: 3499,
      originalPrice: null,
      rating: 4.8,
      downloads: 89,
      category: "pvp",
      tags: ["events", "massive", "server-wide"],
      compat: ["Carbon"],
      version: "1.4.0",
      lastUpdate: "2025-08-22",
      isNew: true,
      isPopular: false,
      hasDiscount: false,
      isVip: true,
      vipLevel: "ultimate",
      features: ["10 уникальных событий", "Масштабные битвы", "Редкие награды", "Автоматизация"]
    }
  ]
};

// Application State
let currentUser = appData.demoUsers[0]; // LuckyAdmin
let cart = JSON.parse(localStorage.getItem('cart') || '[]');
let filteredPlugins = [...appData.plugins];
let currentPage = 1;
const itemsPerPage = 12;
let currentSection = 'home';
let currentPluginId = null;
let currentVipPlan = null;
let currentModerationTab = 'reports';

// Filter state
let activeFilters = {
  search: '',
  category: '',
  price: '',
  rating: '',
  compat: '',
  status: '',
  sort: 'popular'
};

// Utility Functions
function formatPrice(price) {
  if (price === 0) return 'Бесплатно';
  return price.toLocaleString('ru-RU') + '₽';
}

function formatNumber(num) {
  return num.toLocaleString('ru-RU');
}

function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  
  let starsHTML = '';
  
  for (let i = 0; i < fullStars; i++) {
    starsHTML += '<i class="fas fa-star star"></i>';
  }
  
  if (hasHalfStar) {
    starsHTML += '<i class="fas fa-star-half-alt star"></i>';
  }
  
  for (let i = 0; i < emptyStars; i++) {
    starsHTML += '<i class="far fa-star star empty"></i>';
  }
  
  return starsHTML;
}

function getCategoryIcon(category) {
  const icons = {
    'economy': 'fa-coins',
    'admin': 'fa-shield-alt',
    'pvp': 'fa-sword',
    'qol': 'fa-magic',
    'social': 'fa-users',
    'vip': 'fa-crown'
  };
  return icons[category] || 'fa-puzzle-piece';
}

function getVipStatusDisplay(user) {
  if (!user.isVip) return null;
  
  const vipLevels = {
    'basic': { name: 'Basic VIP', icon: 'fa-star', color: '#4CAF50' },
    'premium': { name: 'Premium VIP', icon: 'fa-crown', color: '#FF9800' },
    'ultimate': { name: 'Ultimate VIP', icon: 'fa-gem', color: '#9C27B0' },
    'lifetime': { name: 'Lifetime', icon: 'fa-infinity', color: '#FFD700' }
  };
  
  return vipLevels[user.vipLevel] || null;
}

function showToast(message, type = 'success') {
  const toastContainer = document.getElementById('toastContainer');
  if (!toastContainer) return;
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const iconMap = {
    'success': 'fa-check-circle',
    'error': 'fa-exclamation-circle',
    'info': 'fa-info-circle'
  };
  
  toast.innerHTML = `
    <div class="toast-content">
      <i class="fas ${iconMap[type]} toast-icon"></i>
      <div class="toast-message">${message}</div>
    </div>
  `;
  
  toastContainer.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideInFromRight 0.3s ease-out reverse';
    setTimeout(() => {
      if (toast.parentNode) {
        toast.remove();
      }
    }, 300);
  }, 3000);
}

// Section Management - FIXED
function showSection(sectionName) {
  console.log('Switching to section:', sectionName);
  
  // Hide all sections
  document.querySelectorAll('.section').forEach(section => {
    section.classList.remove('active');
  });
  
  // Show target section
  const targetSection = document.getElementById(`section-${sectionName}`);
  if (targetSection) {
    targetSection.classList.add('active');
    currentSection = sectionName;
    
    // Update navigation
    updateNavigation(sectionName);
    
    // Initialize section-specific content
    setTimeout(() => {
      switch (sectionName) {
        case 'home':
          break;
        case 'catalog':
          initializeCatalog();
          break;
        case 'vip':
          renderVipPlans();
          break;
        case 'forum':
          renderForumCategories();
          renderForumTopics();
          break;
        case 'admin':
          renderAdminPanel();
          break;
        case 'moderation':
          renderModerationPanel();
          break;
      }
    }, 100);
    
    showToast(`Переключение на раздел: ${getSectionName(sectionName)}`, 'info');
  } else {
    console.error('Section not found:', sectionName);
  }
}

function getSectionName(sectionId) {
  const names = {
    'home': 'Главная',
    'catalog': 'Каталог',
    'vip': 'VIP подписки',
    'forum': 'Форум',
    'admin': 'Админ-панель',
    'moderation': 'Модерация'
  };
  return names[sectionId] || sectionId;
}

function updateNavigation(activeSection) {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.section === activeSection) {
      btn.classList.add('active');
    }
  });
}

// Admin Dropdown - FIXED
function toggleAdminDropdown() {
  const dropdown = document.getElementById('adminDropdown');
  const menu = document.getElementById('adminDropdownMenu');
  
  if (dropdown && menu) {
    const isOpen = dropdown.classList.contains('open');
    dropdown.classList.toggle('open');
    menu.classList.toggle('hidden');
    
    if (!isOpen) {
      showToast('Админ меню открыто', 'info');
    }
  }
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  const dropdown = document.getElementById('adminDropdown');
  if (dropdown && !dropdown.contains(e.target)) {
    dropdown.classList.remove('open');
    document.getElementById('adminDropdownMenu')?.classList.add('hidden');
  }
});

// VIP System - FIXED
function renderVipPlans() {
  const container = document.getElementById('vipPlansGrid');
  if (!container) return;
  
  container.innerHTML = appData.vipPlans.map(plan => {
    const planClasses = [
      'vip-plan-card',
      plan.popular ? 'popular' : '',
      plan.exclusive ? 'exclusive' : ''
    ].filter(Boolean).join(' ');
    
    return `
      <div class="${planClasses}" style="border-color: ${plan.color}">
        <div class="vip-plan-header" style="background: linear-gradient(135deg, ${plan.color} 0%, ${plan.color}88 100%)">
          <div class="vip-plan-icon" style="color: ${plan.color === '#FFD700' ? '#1f2937' : 'white'}">
            <i class="fas fa-${plan.icon}"></i>
          </div>
          <div class="vip-plan-name" style="color: ${plan.color === '#FFD700' ? '#1f2937' : 'white'}">${plan.name}</div>
          <div class="vip-plan-price">
            <span class="price-amount">${formatPrice(plan.price)}</span>
            ${plan.id !== 'lifetime' ? '<span class="price-period">/мес</span>' : ''}
          </div>
          ${plan.yearlyPrice ? `<div class="yearly-price">Годовая: ${formatPrice(plan.yearlyPrice)} (скидка 17%)</div>` : ''}
        </div>
        <div class="vip-plan-body">
          <ul class="vip-benefits-list">
            ${plan.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
          </ul>
          <button class="btn btn--primary btn--full-width" onclick="openVipModal('${plan.id}')" style="background: linear-gradient(135deg, ${plan.color} 0%, ${plan.color}88 100%)">
            <i class="fas fa-${plan.icon}"></i>
            ${plan.id === 'lifetime' ? 'Купить навсегда' : 'Выбрать план'}
          </button>
        </div>
      </div>
    `;
  }).join('');
  
  console.log('VIP plans rendered:', appData.vipPlans.length);
}

function openVipModal(planId) {
  const plan = appData.vipPlans.find(p => p.id === planId);
  if (!plan) return;
  
  currentVipPlan = plan;
  const modal = document.getElementById('vipModal');
  const title = document.getElementById('vipModalTitle');
  const content = document.getElementById('vipModalContent');
  
  if (!modal || !title || !content) return;
  
  title.innerHTML = `<i class="fas fa-${plan.icon}"></i> ${plan.name}`;
  
  content.innerHTML = `
    <div class="vip-modal-details">
      <div class="vip-modal-price">
        <div class="price-display">
          <span class="price-amount" style="color: ${plan.color}">${formatPrice(plan.price)}</span>
          ${plan.id !== 'lifetime' ? '<span class="price-period">/месяц</span>' : ''}
        </div>
        ${plan.yearlyPrice ? `<div class="yearly-option">Годовая подписка: <strong>${formatPrice(plan.yearlyPrice)}</strong> (экономия 17%)</div>` : ''}
      </div>
      <div class="vip-modal-benefits">
        <h4>Что входит в подписку:</h4>
        <ul class="benefits-list">
          ${plan.benefits.map(benefit => `<li><i class="fas fa-check" style="color: ${plan.color}"></i> ${benefit}</li>`).join('')}
        </ul>
      </div>
      ${plan.exclusive ? '<div class="exclusive-notice"><i class="fas fa-star"></i> Эксклюзивный план с ограниченным количеством мест!</div>' : ''}
    </div>
  `;
  
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  
  showToast(`Просмотр плана: ${plan.name}`, 'info');
}

function closeVipModal() {
  const modal = document.getElementById('vipModal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    currentVipPlan = null;
  }
}

function subscribeToVip() {
  if (!currentVipPlan) return;
  
  const plan = currentVipPlan;
  
  if (currentUser.balance < plan.price) {
    showToast('Недостаточно средств на балансе!', 'error');
    return;
  }
  
  // Process subscription
  currentUser.balance -= plan.price;
  currentUser.isVip = true;
  currentUser.vipLevel = plan.id;
  
  if (plan.id === 'lifetime') {
    currentUser.vipExpiry = null;
  } else {
    const expiryDate = new Date();
    expiryDate.setMonth(expiryDate.getMonth() + 1);
    currentUser.vipExpiry = expiryDate.toISOString().split('T')[0];
  }
  
  updateUserDisplay();
  closeVipModal();
  
  showToast(`🎉 Поздравляем с оформлением ${plan.name}! Все привилегии уже активированы.`);
  
  setTimeout(() => {
    showToast('📧 Инструкции и доступы отправлены на вашу электронную почту');
  }, 2000);
}

// Forum System - FIXED
function renderForumCategories() {
  const container = document.getElementById('forumCategories');
  if (!container) return;
  
  container.innerHTML = appData.forumCategories.map(category => {
    const canAccess = !category.isVip || currentUser.isVip;
    
    return `
      <div class="forum-category-card ${category.isVip ? 'vip-category' : ''}" 
           onclick="${canAccess ? `showForumCategory('${category.id}')` : `showVipRequired()`}">
        <div class="category-header">
          <div class="category-icon" style="background-color: ${category.color}">
            <i class="fas fa-${category.icon}"></i>
          </div>
          <div class="category-info">
            <div class="category-name">${category.name}</div>
          </div>
        </div>
        <div class="category-description">${category.description}</div>
        <div class="category-stats">
          <span><i class="fas fa-comments"></i> ${category.topicCount} тем</span>
          <span><i class="fas fa-reply"></i> ${category.postCount} сообщений</span>
        </div>
        ${!canAccess ? '<div class="vip-required"><i class="fas fa-lock"></i> Требуется VIP подписка</div>' : ''}
      </div>
    `;
  }).join('');
  
  console.log('Forum categories rendered:', appData.forumCategories.length);
}

function renderForumTopics() {
  const container = document.getElementById('forumTopics');
  if (!container) return;
  
  const topics = appData.forumTopics.slice(0, 5); // Show latest 5 topics
  
  container.innerHTML = `
    <h3>Последние темы</h3>
    ${topics.map(topic => `
      <div class="topic-card ${topic.isSticky ? 'sticky' : ''}" onclick="openTopic(${topic.id})">
        <div class="topic-header">
          <div class="topic-info">
            <div class="topic-title">
              ${topic.isSticky ? '<i class="fas fa-thumbtack"></i> ' : ''}
              ${topic.title}
            </div>
            <div class="topic-meta">
              <i class="fas fa-user"></i> ${topic.authorName} • 
              <i class="fas fa-calendar"></i> ${topic.createdDate} • 
              <i class="fas fa-eye"></i> ${topic.views} просмотров
            </div>
          </div>
          <div class="topic-stats">
            <span><i class="fas fa-reply"></i> ${topic.replies}</span>
            <span><i class="fas fa-heart"></i> ${topic.likes}</span>
          </div>
        </div>
        <div class="topic-content">${topic.content.substring(0, 150)}...</div>
        <div class="topic-footer">
          <div class="topic-category">${getCategoryName(topic.categoryId)}</div>
          <div class="topic-likes">
            <i class="fas fa-heart"></i>
            ${topic.likes}
          </div>
        </div>
      </div>
    `).join('')}
  `;
  
  console.log('Forum topics rendered:', topics.length);
}

function getCategoryName(categoryId) {
  const category = appData.forumCategories.find(c => c.id === categoryId);
  return category ? category.name : 'Неизвестная категория';
}

function showForumCategory(categoryId) {
  const category = appData.forumCategories.find(c => c.id === categoryId);
  if (category) {
    showToast(`Переход к разделу: ${category.name}`, 'info');
  } else {
    showToast(`Переход к разделу: ${categoryId}`, 'info');
  }
}

function openTopic(topicId) {
  const topic = appData.forumTopics.find(t => t.id === topicId);
  if (topic) {
    showToast(`Открытие темы: ${topic.title}`, 'info');
  } else {
    showToast(`Открытие темы #${topicId}`, 'info');
  }
}

function showVipRequired() {
  showToast('Для доступа к VIP разделу требуется активная подписка', 'error');
}

function showCreateTopicModal() {
  const modal = document.getElementById('createTopicModal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    showToast('Создание новой темы', 'info');
  }
}

function closeCreateTopicModal() {
  const modal = document.getElementById('createTopicModal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    
    // Reset form
    const form = document.getElementById('createTopicForm');
    if (form) form.reset();
  }
}

function createTopic() {
  const category = document.getElementById('topicCategory')?.value;
  const title = document.getElementById('topicTitle')?.value;
  const content = document.getElementById('topicContent')?.value;
  
  if (!category || !title || !content) {
    showToast('Заполните все поля!', 'error');
    return;
  }
  
  // Create new topic (mock)
  const newTopic = {
    id: appData.forumTopics.length + 1,
    categoryId: category,
    title: title,
    content: content,
    authorId: currentUser.id,
    authorName: currentUser.username,
    createdDate: new Date().toISOString().split('T')[0],
    lastActivity: new Date().toISOString().split('T')[0],
    views: 0,
    replies: 0,
    isSticky: false,
    isLocked: false,
    likes: 0
  };
  
  appData.forumTopics.unshift(newTopic);
  
  closeCreateTopicModal();
  renderForumTopics();
  
  showToast(`Тема "${title}" успешно создана!`);
}

// Admin Panel - FIXED
function renderAdminPanel() {
  console.log('Rendering admin panel...');
  renderAdminStats();
  setTimeout(() => {
    renderSalesChart();
  }, 100);
  renderRecentOrders();
}

function renderAdminStats() {
  // Stats are already in HTML, just update if needed
  console.log('Admin stats rendered');
}

function renderSalesChart() {
  const ctx = document.getElementById('salesChart');
  if (!ctx) {
    console.log('Sales chart canvas not found');
    return;
  }
  
  console.log('Rendering sales chart...');
  
  // Destroy existing chart if it exists
  if (window.salesChartInstance) {
    window.salesChartInstance.destroy();
  }
  
  const data = {
    labels: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг'],
    datasets: [{
      label: 'Продажи (₽)',
      data: [25000, 35000, 28000, 42000, 38000, 45000, 50000, 52000],
      backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325'],
      borderColor: '#8b5cf6',
      borderWidth: 2,
      tension: 0.4
    }]
  };
  
  const config = {
    type: 'line',
    data: data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: '#a78bfa'
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            color: '#a78bfa',
            callback: function(value) {
              return value.toLocaleString('ru-RU') + '₽';
            }
          },
          grid: {
            color: 'rgba(139, 92, 246, 0.1)'
          }
        },
        x: {
          ticks: {
            color: '#a78bfa'
          },
          grid: {
            color: 'rgba(139, 92, 246, 0.1)'
          }
        }
      }
    }
  };
  
  try {
    window.salesChartInstance = new Chart(ctx, config);
    console.log('Sales chart created successfully');
  } catch (error) {
    console.error('Error creating chart:', error);
  }
}

function renderRecentOrders() {
  const container = document.getElementById('recentOrdersTable');
  if (!container) return;
  
  const mockOrders = [
    { id: 1001, user: 'AdminPro', plugin: 'Lucky Loot System', amount: 1299, date: '2025-08-25' },
    { id: 1002, user: 'VipUser', plugin: 'Fortune Mining', amount: 899, date: '2025-08-24' },
    { id: 1003, user: 'LuckyGamer', plugin: 'Basic Chat', amount: 0, date: '2025-08-24' },
    { id: 1004, user: 'ForumMaster', plugin: 'Lucky PvP Events', amount: 1599, date: '2025-08-23' },
    { id: 1005, user: 'AdminPro', plugin: 'VIP Systems Pro', amount: 1799, date: '2025-08-23' }
  ];
  
  container.innerHTML = mockOrders.map(order => `
    <tr>
      <td>#${order.id}</td>
      <td>${order.user}</td>
      <td>${order.plugin}</td>
      <td>${formatPrice(order.amount)}</td>
      <td>${order.date}</td>
    </tr>
  `).join('');
  
  console.log('Recent orders rendered:', mockOrders.length);
}

// Moderation System - FIXED
function renderModerationPanel() {
  console.log('Rendering moderation panel...');
  renderReports();
  renderPostsForReview();
  renderUsersList();
}

function switchModerationTab(tabName) {
  console.log('Switching moderation tab to:', tabName);
  currentModerationTab = tabName;
  
  // Update tab buttons
  document.querySelectorAll('.moderation-tabs .tab-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.tab === tabName) {
      btn.classList.add('active');
    }
  });
  
  // Update tab content
  document.querySelectorAll('.mod-tab-content').forEach(content => {
    content.classList.remove('active');
  });
  
  const activeContent = document.getElementById(`mod-tab-${tabName}`);
  if (activeContent) {
    activeContent.classList.add('active');
  }
  
  showToast(`Переключение на вкладку: ${getTabName(tabName)}`, 'info');
}

function getTabName(tabId) {
  const names = {
    'reports': 'Жалобы',
    'posts': 'Посты на проверке',
    'users': 'Пользователи'
  };
  return names[tabId] || tabId;
}

function renderReports() {
  const container = document.getElementById('reportsList');
  if (!container) return;
  
  const mockReports = [
    {
      id: 1,
      type: 'Спам',
      content: 'Пользователь SpamBot публикует рекламу в разделе поддержки',
      reporter: 'AdminPro',
      reported: 'SpamBot',
      date: '2025-08-25',
      status: 'pending'
    },
    {
      id: 2,
      type: 'Неуместное содержание',
      content: 'Оскорбительные комментарии в теме о плагинах',
      reporter: 'VipUser',
      reported: 'ToxicUser',
      date: '2025-08-24',
      status: 'pending'
    },
    {
      id: 3,
      type: 'Нарушение правил',
      content: 'Публикация пиратских плагинов в общем разделе',
      reporter: 'ForumMaster',
      reported: 'PirateGuy',
      date: '2025-08-23',
      status: 'pending'
    }
  ];
  
  container.innerHTML = mockReports.map(report => `
    <div class="moderation-item">
      <div class="report-header">
        <div class="report-type">
          <i class="fas fa-flag"></i>
          <strong>${report.type}</strong>
        </div>
        <div class="report-date">${report.date}</div>
      </div>
      <div class="report-content">${report.content}</div>
      <div class="report-details">
        <span><strong>Жалоба от:</strong> ${report.reporter}</span>
        <span><strong>На пользователя:</strong> ${report.reported}</span>
      </div>
      <div class="mod-actions">
        <button class="btn btn--outline btn--sm" onclick="approveReport(${report.id})">
          <i class="fas fa-check"></i>
          Одобрить
        </button>
        <button class="btn btn--secondary btn--sm" onclick="rejectReport(${report.id})">
          <i class="fas fa-times"></i>
          Отклонить
        </button>
        <button class="btn btn--primary btn--sm" onclick="viewReportDetails(${report.id})">
          <i class="fas fa-eye"></i>
          Подробнее
        </button>
      </div>
    </div>
  `).join('');
  
  console.log('Reports rendered:', mockReports.length);
}

function renderPostsForReview() {
  const container = document.getElementById('postsList');
  if (!container) return;
  
  const mockPosts = [
    {
      id: 1,
      title: 'Новый плагин для экономики',
      author: 'DevUser',
      content: 'Разработал новый плагин для управления экономикой сервера...',
      date: '2025-08-25',
      category: 'development'
    },
    {
      id: 2,
      title: 'Проблемы с установкой плагина',
      author: 'NewUser',
      content: 'Не могу установить плагин Lucky Loot System, помогите...',
      date: '2025-08-24',
      category: 'support'
    }
  ];
  
  container.innerHTML = mockPosts.map(post => `
    <div class="moderation-item">
      <div class="post-header">
        <h4>${post.title}</h4>
        <span class="post-category">${getCategoryName(post.category)}</span>
      </div>
      <div class="post-meta">
        <span><strong>Автор:</strong> ${post.author}</span>
        <span><strong>Дата:</strong> ${post.date}</span>
      </div>
      <div class="post-content">${post.content}</div>
      <div class="mod-actions">
        <button class="btn btn--primary btn--sm" onclick="approvePost(${post.id})">
          <i class="fas fa-check"></i>
          Опубликовать
        </button>
        <button class="btn btn--secondary btn--sm" onclick="editPost(${post.id})">
          <i class="fas fa-edit"></i>
          Редактировать
        </button>
        <button class="btn btn--outline btn--sm" onclick="rejectPost(${post.id})">
          <i class="fas fa-times"></i>
          Отклонить
        </button>
      </div>
    </div>
  `).join('');
  
  console.log('Posts for review rendered:', mockPosts.length);
}

function renderUsersList() {
  const container = document.getElementById('usersList');
  if (!container) return;
  
  container.innerHTML = appData.demoUsers.map(user => `
    <div class="moderation-item">
      <div class="user-info">
        <div class="user-avatar">${user.avatar}</div>
        <div class="user-details">
          <h4>${user.username}</h4>
          <div class="user-meta">
            <span class="user-role ${user.role}">${user.role}</span>
            ${user.isVip ? `<span class="user-vip">${getVipStatusDisplay(user)?.name || 'VIP'}</span>` : ''}
            <span>Репутация: ${user.reputation}</span>
          </div>
        </div>
      </div>
      <div class="user-stats-grid">
        <div class="user-stat">
          <span>Постов</span>
          <strong>${user.forumPosts}</strong>
        </div>
        <div class="user-stat">
          <span>Потрачено</span>
          <strong>${formatPrice(user.totalSpent)}</strong>
        </div>
        <div class="user-stat">
          <span>Регистрация</span>
          <strong>${user.registeredDate}</strong>
        </div>
      </div>
      <div class="mod-actions">
        <button class="btn btn--outline btn--sm" onclick="viewUser(${user.id})">
          <i class="fas fa-user"></i>
          Профиль
        </button>
        <button class="btn btn--secondary btn--sm" onclick="editUser(${user.id})">
          <i class="fas fa-edit"></i>
          Редактировать
        </button>
        ${user.id !== 1 ? `<button class="btn btn--outline btn--sm text-red" onclick="banUser(${user.id})">
          <i class="fas fa-ban"></i>
          Заблокировать
        </button>` : ''}
      </div>
    </div>
  `).join('');
  
  console.log('Users list rendered:', appData.demoUsers.length);
}

// Moderation Actions - FIXED
function approveReport(reportId) {
  showToast(`Жалоба #${reportId} одобрена`, 'success');
}

function rejectReport(reportId) {
  showToast(`Жалоба #${reportId} отклонена`, 'info');
}

function viewReportDetails(reportId) {
  showToast(`Просмотр деталей жалобы #${reportId}`, 'info');
}

function approvePost(postId) {
  showToast(`Пост #${postId} опубликован`, 'success');
}

function editPost(postId) {
  showToast(`Редактирование поста #${postId}`, 'info');
}

function rejectPost(postId) {
  showToast(`Пост #${postId} отклонен`, 'info');
}

function viewUser(userId) {
  const user = appData.demoUsers.find(u => u.id === userId);
  if (user) {
    showToast(`Просмотр профиля: ${user.username}`, 'info');
  }
}

function editUser(userId) {
  const user = appData.demoUsers.find(u => u.id === userId);
  if (user) {
    showToast(`Редактирование пользователя: ${user.username}`, 'info');
  }
}

function banUser(userId) {
  const user = appData.demoUsers.find(u => u.id === userId);
  if (user) {
    showToast(`Пользователь ${user.username} заблокирован`, 'success');
  }
}

// Catalog Functions - FIXED
function initializeCatalog() {
  console.log('Initializing catalog...');
  initializeSearch();
  initializeFilters();
  applyFilters();
}

function initializeSearch() {
  const searchInput = document.getElementById('searchInput');
  
  if (!searchInput) return;
  
  let searchTimeout;
  
  searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    const value = e.target.value.trim();
    
    searchTimeout = setTimeout(() => {
      activeFilters.search = value;
      applyFilters();
    }, 300);
  });
  
  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const value = e.target.value.trim();
      activeFilters.search = value;
      applyFilters();
    }
  });
}

function initializeFilters() {
  // Category filters
  document.querySelectorAll('input[name="category"]').forEach(input => {
    input.addEventListener('change', (e) => {
      activeFilters.category = e.target.value;
      applyFilters();
    });
  });
  
  // Price filters
  document.querySelectorAll('input[name="price"]').forEach(input => {
    input.addEventListener('change', (e) => {
      activeFilters.price = e.target.value;
      applyFilters();
    });
  });
  
  // Sort filter
  const sortFilter = document.getElementById('sortFilter');
  if (sortFilter) {
    sortFilter.addEventListener('change', (e) => {
      activeFilters.sort = e.target.value;
      applyFilters();
    });
  }
}

function applyFilters() {
  let filtered = [...appData.plugins];
  
  // Apply search filter
  if (activeFilters.search) {
    const searchTerm = activeFilters.search.toLowerCase();
    filtered = filtered.filter(plugin =>
      plugin.name.toLowerCase().includes(searchTerm) ||
      plugin.shortDesc.toLowerCase().includes(searchTerm) ||
      plugin.fullDesc.toLowerCase().includes(searchTerm) ||
      plugin.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
  }
  
  // Apply category filter
  if (activeFilters.category) {
    filtered = filtered.filter(plugin => plugin.category === activeFilters.category);
  }
  
  // Apply price filter
  if (activeFilters.price) {
    switch (activeFilters.price) {
      case 'free':
        filtered = filtered.filter(plugin => plugin.price === 0);
        break;
      case '0-500':
        filtered = filtered.filter(plugin => plugin.price > 0 && plugin.price <= 500);
        break;
      case '500-1000':
        filtered = filtered.filter(plugin => plugin.price > 500 && plugin.price <= 1000);
        break;
    }
  }
  
  // Apply sorting
  switch (activeFilters.sort) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case 'popular':
    default:
      filtered.sort((a, b) => b.downloads - a.downloads);
      break;
  }
  
  filteredPlugins = filtered;
  currentPage = 1;
  
  renderPlugins();
  console.log('Filters applied, showing', filtered.length, 'plugins');
}

function renderPlugins() {
  const container = document.getElementById('pluginsGrid');
  if (!container) return;
  
  if (filteredPlugins.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-search empty-icon"></i>
        <h3>Плагины не найдены</h3>
        <p>Попробуйте изменить параметры поиска или сбросить фильтры</p>
        <button class="btn btn--primary" onclick="resetAllFilters()">
          <i class="fas fa-refresh"></i>
          Сбросить фильтры
        </button>
      </div>
    `;
    return;
  }
  
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const pluginsToShow = filteredPlugins.slice(startIndex, endIndex);
  
  container.innerHTML = pluginsToShow.map((plugin, index) => {
    const badges = [];
    if (plugin.isNew) badges.push('<span class="plugin-badge badge-new">Новинка</span>');
    if (plugin.isPopular) badges.push('<span class="plugin-badge badge-popular">Популярный</span>');
    if (plugin.hasDiscount) badges.push('<span class="plugin-badge badge-discount">Скидка</span>');
    if (plugin.isVip) badges.push('<span class="plugin-badge badge-vip">VIP</span>');
    
    const isFavorite = currentUser.favorites.includes(plugin.id);
    
    return `
      <div class="plugin-card" data-plugin-id="${plugin.id}" onclick="openPluginModal(${plugin.id})" style="animation-delay: ${index * 0.1}s">
        <div class="plugin-header">
          ${badges.length > 0 ? `<div class="plugin-badges">${badges.join('')}</div>` : ''}
          <h3 class="plugin-name">${plugin.name}</h3>
        </div>
        <div class="plugin-content">
          <p class="plugin-description">${plugin.shortDesc}</p>
          <div class="plugin-meta">
            <div class="plugin-stats">
              <div class="stars">${generateStars(plugin.rating)}</div>
              <div class="downloads">
                <i class="fas fa-download"></i>
                ${formatNumber(plugin.downloads)}
              </div>
            </div>
            <div class="plugin-price">
              ${plugin.originalPrice ? `<div class="original-price">${formatPrice(plugin.originalPrice)}</div>` : ''}
              <div class="price">${formatPrice(plugin.price)}</div>
            </div>
          </div>
          <div class="plugin-actions">
            <button class="favorite-btn ${isFavorite ? 'active' : ''}" onclick="event.stopPropagation(); toggleFavorite(${plugin.id})" title="В избранное">
              <i class="fas fa-heart"></i>
            </button>
            <button class="btn btn--outline" onclick="event.stopPropagation(); openPluginModal(${plugin.id})">
              <i class="fas fa-info-circle"></i>
              Подробнее
            </button>
            <button class="btn btn--primary" onclick="event.stopPropagation(); addToCart(${plugin.id})">
              <i class="fas fa-shopping-cart"></i>
              В корзину
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
  
  console.log('Plugins rendered:', pluginsToShow.length);
}

function resetAllFilters() {
  // Reset form inputs
  document.querySelectorAll('input[type="radio"]').forEach(input => {
    input.checked = input.value === '';
  });
  
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.value = '';
  }
  
  const sortFilter = document.getElementById('sortFilter');
  if (sortFilter) {
    sortFilter.value = 'popular';
  }
  
  // Reset filter state
  activeFilters = {
    search: '',
    category: '',
    price: '',
    rating: '',
    compat: '',
    status: '',
    sort: 'popular'
  };
  
  applyFilters();
  showToast('Все фильтры сброшены');
}

// Plugin Modal - FIXED
function openPluginModal(pluginId) {
  const plugin = appData.plugins.find(p => p.id === pluginId);
  if (!plugin) return;
  
  currentPluginId = pluginId;
  const modal = document.getElementById('pluginModal');
  const title = document.getElementById('modalTitle');
  const content = document.getElementById('modalContent');
  
  if (!modal || !title || !content) return;
  
  title.textContent = plugin.name;
  
  content.innerHTML = `
    <div class="plugin-details">
      <div class="plugin-meta-detailed">
        <div class="plugin-rating-detailed">
          <div class="stars">${generateStars(plugin.rating)}</div>
          <span class="rating-text">(${plugin.rating})</span>
          <span class="download-count"><i class="fas fa-download"></i> ${formatNumber(plugin.downloads)} загрузок</span>
        </div>
        <div class="plugin-price-detailed">
          ${plugin.originalPrice ? `<span class="original-price">${formatPrice(plugin.originalPrice)}</span>` : ''}
          <span class="price">${formatPrice(plugin.price)}</span>
        </div>
      </div>
      <div class="plugin-description-detailed">
        <h4>Описание</h4>
        <p>${plugin.fullDesc}</p>
      </div>
      ${plugin.features ? `
        <div class="plugin-features">
          <h4>Особенности</h4>
          <ul>
            ${plugin.features.map(feature => `<li>${feature}</li>`).join('')}
          </ul>
        </div>
      ` : ''}
      <div class="plugin-tags-detailed">
        ${plugin.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
      </div>
      <div class="plugin-compatibility">
        <h4>Совместимость</h4>
        <p><strong>Версия:</strong> ${plugin.version}</p>
        <p><strong>Поддерживает:</strong> ${plugin.compat.join(', ')}</p>
        <p><strong>Последнее обновление:</strong> ${plugin.lastUpdate}</p>
      </div>
    </div>
  `;
  
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  
  showToast(`Просмотр плагина: ${plugin.name}`, 'info');
}

function closeModal() {
  const modal = document.getElementById('pluginModal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    currentPluginId = null;
  }
}

// Favorites System - FIXED
function toggleFavorite(pluginId) {
  const index = currentUser.favorites.indexOf(pluginId);
  
  if (index === -1) {
    currentUser.favorites.push(pluginId);
    showToast('Плагин добавлен в избранное!');
  } else {
    currentUser.favorites.splice(index, 1);
    showToast('Плагин удален из избранного', 'info');
  }
  
  localStorage.setItem('favorites', JSON.stringify(currentUser.favorites));
  
  // Re-render plugins if on catalog page
  if (currentSection === 'catalog') {
    renderPlugins();
  }
}

// Cart System - FIXED
function addToCart(pluginId) {
  const plugin = appData.plugins.find(p => p.id === pluginId);
  if (!plugin) return;
  
  // Check if already in cart
  if (cart.find(item => item.id === pluginId)) {
    showToast('Плагин уже в корзине!', 'error');
    return;
  }
  
  // Check if already purchased
  if (currentUser.purchases.includes(pluginId)) {
    showToast('Плагин уже куплен!', 'error');
    return;
  }
  
  cart.push({
    id: plugin.id,
    name: plugin.name,
    price: plugin.price
  });
  
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartUI();
  showToast(`${plugin.name} добавлен в корзину!`);
}

function removeFromCart(pluginId) {
  cart = cart.filter(item => item.id !== pluginId);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartUI();
  showToast('Товар удален из корзины', 'info');
}

function updateCartUI() {
  const cartCount = document.getElementById('cartCount');
  const cartItemCount = document.getElementById('cartItemCount');
  
  if (cartCount) cartCount.textContent = cart.length;
  if (cartItemCount) cartItemCount.textContent = `(${cart.length})`;
  
  const cartItems = document.getElementById('cartItems');
  const checkoutBtn = document.getElementById('checkoutBtn');
  
  if (!cartItems) return;
  
  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <i class="fas fa-shopping-cart empty-cart-icon"></i>
        <p>Корзина пуста</p>
        <p class="empty-cart-subtitle">Добавьте плагины для покупки</p>
      </div>
    `;
    if (checkoutBtn) checkoutBtn.disabled = true;
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${formatPrice(item.price)}</div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Удалить">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    `).join('');
    if (checkoutBtn) checkoutBtn.disabled = false;
  }
  
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const cartTotal = document.getElementById('cartTotal');
  if (cartTotal) cartTotal.textContent = formatPrice(total);
}

function toggleCart() {
  const cartSidebar = document.getElementById('cartSidebar');
  if (!cartSidebar) return;
  
  const isHidden = cartSidebar.classList.contains('hidden');
  cartSidebar.classList.toggle('hidden');
  
  if (isHidden) {
    document.body.style.overflow = 'hidden';
    showToast('Корзина открыта', 'info');
  } else {
    document.body.style.overflow = '';
  }
}

function closeCart() {
  const cartSidebar = document.getElementById('cartSidebar');
  if (!cartSidebar) return;
  
  cartSidebar.classList.add('hidden');
  document.body.style.overflow = '';
}

function checkout() {
  if (cart.length === 0) {
    showToast('Корзина пуста!', 'error');
    return;
  }
  
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  
  if (currentUser.balance < total) {
    showToast('Недостаточно средств на балансе!', 'error');
    return;
  }
  
  // Process purchase
  currentUser.balance -= total;
  const purchasedItems = [...cart];
  
  // Add to purchases
  cart.forEach(item => {
    if (!currentUser.purchases.includes(item.id)) {
      currentUser.purchases.push(item.id);
    }
  });
  
  cart = [];
  
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartUI();
  updateUserDisplay();
  closeCart();
  
  showToast(`🎉 Покупка успешно совершена! Куплено плагинов: ${purchasedItems.length}`);
  
  setTimeout(() => {
    showToast('📥 Ссылки для скачивания отправлены на email');
  }, 2000);
}

// User Display - FIXED
function updateUserDisplay() {
  const userBalance = document.getElementById('userBalance');
  const userVipStatus = document.getElementById('userVipStatus');
  const userAvatar = document.getElementById('userAvatar');
  
  if (userBalance) {
    userBalance.textContent = currentUser.balance.toLocaleString('ru-RU');
  }
  
  if (userVipStatus && currentUser.isVip) {
    const vipDisplay = getVipStatusDisplay(currentUser);
    if (vipDisplay) {
      userVipStatus.innerHTML = `
        <i class="fas fa-${vipDisplay.icon}"></i>
        <span>${vipDisplay.name}</span>
      `;
      userVipStatus.style.display = 'flex';
    }
  } else if (userVipStatus) {
    userVipStatus.style.display = 'none';
  }
  
  if (userAvatar) {
    userAvatar.innerHTML = `<span>${currentUser.avatar}</span>`;
  }
}

// Event Listeners - FIXED
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM fully loaded, setting up event listeners...');
  
  // Modal backdrop clicks
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal__backdrop')) {
      closeModal();
      closeVipModal();
      closeCreateTopicModal();
    }
  });
  
  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeVipModal();
      closeCreateTopicModal();
      closeCart();
    }
  });
});

// Global functions for inline event handlers - MADE SURE THEY'RE AVAILABLE
window.showSection = showSection;
window.toggleAdminDropdown = toggleAdminDropdown;
window.openVipModal = openVipModal;
window.closeVipModal = closeVipModal;
window.subscribeToVip = subscribeToVip;
window.showCreateTopicModal = showCreateTopicModal;
window.closeCreateTopicModal = closeCreateTopicModal;
window.createTopic = createTopic;
window.switchModerationTab = switchModerationTab;
window.approveReport = approveReport;
window.rejectReport = rejectReport;
window.viewReportDetails = viewReportDetails;
window.approvePost = approvePost;
window.editPost = editPost;
window.rejectPost = rejectPost;
window.viewUser = viewUser;
window.editUser = editUser;
window.banUser = banUser;
window.openPluginModal = openPluginModal;
window.closeModal = closeModal;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.toggleCart = toggleCart;
window.closeCart = closeCart;
window.checkout = checkout;
window.toggleFavorite = toggleFavorite;
window.resetAllFilters = resetAllFilters;
window.showForumCategory = showForumCategory;
window.openTopic = openTopic;
window.showVipRequired = showVipRequired;

// Initialize Application
function initializeApp() {
  console.log('🍀 Initializing LuckyPlugin v3.0.0 Complete Ecosystem...');
  
  // Update initial UI state
  updateUserDisplay();
  updateCartUI();
  
  // Show home section by default
  showSection('home');
  
  // Welcome message
  setTimeout(() => {
    showToast('🍀 Добро пожаловать в LuckyPlugin v3.0.0 - полную экосистему для RUST!');
  }, 1000);
  
  console.log('🍀 LuckyPlugin Complete Ecosystem loaded successfully!');
}

// Start application
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}