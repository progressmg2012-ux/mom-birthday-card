// ==========================================
// 1. ДАННЫЕ
// ==========================================
const memories = [
    { x: 50, y: 25, text: "Спасибо тебе за нашу жизнь." },
    { x: 65, y: 35, text: "За твои бесконечные объятия." },
    { x: 75, y: 50, text: "За самый вкусный салат с кириешками в мире." },
    { x: 65, y: 65, text: "За то, что всегда помогаешь." },
    { x: 50, y: 80, text: "Я и Вадим тебя очень-очень сильно любим!" }, 
    { x: 35, y: 65, text: "За твои мудрые советы." },
    { x: 25, y: 50, text: "За наши незабываемые путешествия в Москву." },
    { x: 35, y: 35, text: "За твой смех, который согревает." },
    { x: 45, y: 45, text: "За то, что ты всегда поддерживаешь." },
    { x: 55, y: 55, text: "Ты — наш самый любимый человек." }
];

const container = document.getElementById('constellation-container');
const svg = document.getElementById('lines-svg');
const popup = document.getElementById('memory-popup');
const popupText = document.getElementById('memory-text');
const finalMessage = document.getElementById('final-message');

let clickOrder = [];
let foundStarsCount = 0;
let popupTimeout;

// ==========================================
// 2. МУЗЫКА И КНОПКА УПРАВЛЕНИЯ
// ==========================================
const audio = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-toggle');
let isMusicPlaying = false;

audio.volume = 0.3;

function playMusic() {
    audio.play().then(() => {
        isMusicPlaying = true;
        musicBtn.classList.add('playing');
        musicBtn.innerText = '🎵';
    }).catch(error => {
        console.log("Автовоспроизведение заблокировано браузером. Ждем клика.");
    });
}

// Пытаемся включить сразу
playMusic();

// Если браузер заблокировал, включаем при первом клике
document.body.addEventListener('click', () => {
    if (!isMusicPlaying) playMusic();
}, { once: true });

musicBtn.addEventListener('click', (e) => {
    e.stopPropagation(); 
    if (isMusicPlaying) {
        audio.pause();
        isMusicPlaying = false;
        musicBtn.classList.remove('playing');
        musicBtn.innerText = '🔇';
    } else {
        playMusic();
    }
});

// ==========================================
// 3. ФОНОВЫЕ ЗВЕЗДЫ
// ==========================================
function createBackgroundStars() {
    const bgContainer = document.getElementById('background-stars');
    for (let i = 0; i < 70; i++) {
        const star = document.createElement('div');
        star.style.position = 'absolute';
        star.style.width = Math.random() * 3 + 2 + 'px'; 
        star.style.height = star.style.width;
        star.style.background = 'white';
        star.style.borderRadius = '50%';
        star.style.opacity = Math.random() * 0.6 + 0.3; 
        star.style.boxShadow = '0 0 5px rgba(255,255,255,0.8)';
        star.style.left = Math.random() * 100 + 'vw';
        star.style.top = Math.random() * 100 + 'vh';
        star.style.animation = `twinkle ${Math.random() * 2 + 1}s infinite alternate`;
        bgContainer.appendChild(star);
    }
}
createBackgroundStars();

const style = document.createElement('style');
style.innerHTML = `@keyframes twinkle { 0% { opacity: 0.2; } 100% { opacity: 1; } }`;
document.head.appendChild(style);

// ==========================================
// 4. КЛИКАБЕЛЬНЫЕ ЗВЕЗДЫ
// ==========================================
memories.forEach((memory) => {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = memory.x + '%';
    star.style.top = memory.y + '%';
    
    const dx = (Math.random() * 30 - 15) + 'px';
    const dy = (Math.random() * 30 - 15) + 'px';
    const rot = (Math.random() * 40 - 20) + 'deg';
    
    star.style.setProperty('--dx', dx);
    star.style.setProperty('--dy', dy);
    star.style.setProperty('--rot', rot);
    star.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
    
    star.addEventListener('click', () => {
        if (star.classList.contains('found')) return; 
        
        star.classList.add('found');
        foundStarsCount++;
        clickOrder.push(memory);
        
        showPopup(memory.text);
        
        if (foundStarsCount === memories.length) {
            setTimeout(drawSequenceLines, 1000); 
        }
    });

    container.appendChild(star);
});

// ==========================================
// 5. ВСПЛЫВАЮЩЕЕ ОКНО
// ==========================================
function showPopup(text) {
    popupText.innerText = text;
    popup.classList.remove('hidden');
    setTimeout(() => { popup.classList.add('show'); }, 10);
    
    clearTimeout(popupTimeout);
    popupTimeout = setTimeout(() => {
        popup.classList.remove('show');
        setTimeout(() => { popup.classList.add('hidden'); }, 500);
    }, 3500);
}

// ==========================================
// 6. АНИМАЦИЯ РИСОВАНИЯ ЛИНИЙ
// ==========================================
function createAnimatedLine(start, end, delay) {
    setTimeout(() => {
        const width = window.innerWidth;
        const height = window.innerHeight;

        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', (start.x / 100) * width);
        line.setAttribute('y1', (start.y / 100) * height);
        line.setAttribute('x2', (end.x / 100) * width);
        line.setAttribute('y2', (end.y / 100) * height);
        
        line.setAttribute('stroke', 'rgba(212, 0, 255, 0.8)');
        line.setAttribute('stroke-width', '3');
        line.setAttribute('stroke-dasharray', '8,8'); 
        
        line.style.strokeDashoffset = '500';
        line.style.transition = 'stroke-dashoffset 0.6s ease-out'; 
        
        svg.appendChild(line);
        
        setTimeout(() => {
            line.style.strokeDashoffset = '0';
        }, 10);
    }, delay);
}

function drawSequenceLines() {
    svg.innerHTML = ''; 
    
    let currentDelay = 0;
    const delayStep = 400; 

    for (let i = 0; i < clickOrder.length - 1; i++) {
        createAnimatedLine(clickOrder[i], clickOrder[i + 1], currentDelay);
        currentDelay += delayStep;
    }

    if (clickOrder.length > 2) {
        createAnimatedLine(clickOrder[clickOrder.length - 1], clickOrder[0], currentDelay);
        currentDelay += delayStep;
    }

    setTimeout(() => {
        finalMessage.classList.remove('hidden');
        setTimeout(() => { finalMessage.classList.add('show'); }, 10);
    }, currentDelay + 500);
}

// Обновление линий при изменении размера окна
window.addEventListener('resize', () => {
    if (foundStarsCount === memories.length) {
        svg.innerHTML = ''; 
        for (let i = 0; i < clickOrder.length - 1; i++) {
            createAnimatedLine(clickOrder[i], clickOrder[i + 1], i * 50); 
        }
        if (clickOrder.length > 2) {
            createAnimatedLine(clickOrder[clickOrder.length - 1], clickOrder[0], clickOrder.length * 50);
        }
    }
});