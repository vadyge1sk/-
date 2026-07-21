// Открытие модального окна
function openModal() {
    const modal = document.getElementById('contactModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Блокируем скролл
}

// Закрытие модального окна
function closeModal() {
    const modal = document.getElementById('contactModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Восстанавливаем скролл
}

// Закрытие по клику вне окна
window.onclick = function(event) {
    const modal = document.getElementById('contactModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Закрытие по клавише ESC
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// Показать номер телефона
function showPhone() {
    const phoneDisplay = document.getElementById('phoneDisplay');
    const button = document.querySelector('.show-phone-btn');
    
    if (phoneDisplay.style.display === 'none') {
        phoneDisplay.style.display = 'block';
        button.textContent = 'Скрыть номер';
        button.style.background = '#f44336';
    } else {
        phoneDisplay.style.display = 'none';
        button.textContent = 'Показать номер';
        button.style.background = '#4CAF50';
    }
}

// Плавная прокрутка к секциям
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Анимация появления элементов при скролле
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Наблюдаем за карточками
document.querySelectorAll('.service-card, .machine-card, .area-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

// Маленький эффект при загрузке
console.log('🔧 РемСтиль - сайт мастера Эдуарда загружен!');
console.log('📍 Работаем в Краснодаре, Краснодарском крае и Адыгее');
// Мобильное меню
function toggleMenu() {
    const nav = document.querySelector('nav');
    nav.classList.toggle('active');
}

// Закрываем меню при клике на ссылку
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('nav').classList.remove('active');
    });
});