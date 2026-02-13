// ============================================
// ТВОИ ФОТО И ПОДПИСИ (ВСТАВЛЯЙ СЮДА)
// ============================================
const photosData = [
    {
        url: '1.jpg',
        caption: 'Шура, ты — свет в моём окне. Моя бибизяна, я так тебя люблю! ✨'
    },
    {
        url: '3.jpg',
        caption: 'Чишурка моя, с тобой каждый миг — волшебство. Ты моё счастье!'
    },
    {
        url: '4.jpg',
        caption: 'Сучечка моя, твоя улыбка сводит с ума. Люблю тебя бесконечно!'
    },
    {
        url: '5.jpg',
        caption: 'Лапатулька, ты лучшее, что есть в моей жизни. До луны и обратно!'
    },
    {
        url: '6.jpg',
        caption: 'Шурочка, с тобой я настоящий(ая). Ты моя половинка!'
    },
    {
        url: '7.jpg',
        caption: 'Бибизяна, ты — мой космос. Бесконечно твой(я)!'
    },
    {
        url: '8.jpg',
        caption: 'Бибизяна Павловна, ты делаешь мир лучше. Спасибо, что ты есть!'
    },
    {
        url: '9.jpg',
        caption: 'Хашык любимый, просто будь со мной всегда. Я тебя никому не отдам!'
    },
    {
        url: '10.jpg',
        caption: 'Солнышко , ты — моё вдохновение. Люблю каждый день с тобой!'
    },
];

// Создаём шахматную сетку с фото
function renderPhotoGrid() {
    const grid = document.getElementById('photoGrid');
    grid.innerHTML = '';

    photosData.forEach((photo, index) => {
        // Карточка с фото
        const item = document.createElement('div');
        item.className = 'photo-item';
        
        const frame = document.createElement('div');
        frame.className = 'photo-frame';
        frame.style.backgroundImage = `url('${photo.url}')`;
        
        const caption = document.createElement('div');
        caption.className = 'photo-caption';
        caption.textContent = photo.caption;
        
        item.appendChild(frame);
        item.appendChild(caption);
        grid.appendChild(item);

        // Добавляем красивый разделитель между фото (кроме последнего)
        if (index < photosData.length - 1) {
            const divider = document.createElement('div');
            divider.className = 'quote-divider';
            divider.innerHTML = '❤️ 💕 💗 💓 💖';
            grid.appendChild(divider);
        }
    });
}

// Создаём летающие сердечки (очень много)
function createFloatingHearts() {
    const container = document.getElementById('heartsBg');
    const heartsCount = 60;
    const symbols = ['❤️', '💕', '💗', '💓', '💖', '💘', '💝', '💞', '❤️‍🔥', '❣️'];
    
    for (let i = 0; i < heartsCount; i++) {
        const heart = document.createElement('span');
        heart.className = 'heart-particle';
        heart.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 20 + 15) + 's';
        heart.style.animationDelay = Math.random() * 15 + 's';
        heart.style.fontSize = (Math.random() * 60 + 15) + 'px';
        heart.style.opacity = Math.random() * 0.6 + 0.2;
        container.appendChild(heart);
    }
}

// Сюрприз с конфетти из сердечек и именами
function setupSurprise() {
    const btn = document.getElementById('surpriseBtn');
    const message = document.getElementById('surpriseMessage');
    
    btn.addEventListener('click', () => {
        message.classList.remove('hidden');
        
        // Создаём безумное конфетти
        for (let i = 0; i < 120; i++) {
            setTimeout(() => {
                const heart = document.createElement('span');
                const names = ['❤️', '💕', '💗', 'Шура', 'бибизяна', 'чишурка', 'сучечка', 'лапатулька'];
                heart.innerHTML = names[Math.floor(Math.random() * names.length)];
                heart.style.position = 'fixed';
                heart.style.left = Math.random() * 100 + '%';
                heart.style.top = '50%';
                heart.style.fontSize = (Math.random() * 60 + 20) + 'px';
                heart.style.color = `hsl(${Math.random() * 20 + 340}, 100%, 70%)`;
                heart.style.fontFamily = 'Great Vibes, cursive';
                heart.style.fontWeight = 'bold';
                heart.style.pointerEvents = 'none';
                heart.style.zIndex = '9999';
                heart.style.transform = 'translate(-50%, -50%)';
                heart.style.animation = `floatCrazy ${Math.random() * 4 + 2}s ease-out forwards`;
                heart.style.textShadow = '0 0 30px #ff4d9e';
                document.body.appendChild(heart);
                
                setTimeout(() => heart.remove(), 6000);
            }, i * 15);
        }
        
        // Вибрация
        if (navigator.vibrate) {
            navigator.vibrate([300, 150, 300, 150, 500]);
        }
        
        setTimeout(() => message.classList.add('hidden'), 6000);
    });
}

// Добавляем анимацию для конфетти
const style = document.createElement('style');
style.textContent = `
    @keyframes floatCrazy {
        0% {
            transform: translate(-50%, -50%) scale(0.2) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -400%) scale(3) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Запуск
window.addEventListener('load', () => {
    renderPhotoGrid();
    createFloatingHearts();
    setupSurprise();
});