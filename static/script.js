// ==========================================
// 1. ВОПРОСЫ
// ==========================================
const questions = [
    { text: "Кто на свете всех добрее и красивее?", options: ["Все добрые", "Безусловно мама", "Все красивые"], correctIndex: 1 },
    { text: "Чьи объятия самые теплые на свете?", options: ["Мамы", "Друзей", "Одеяла"], correctIndex: 0 },
    { text: "Кто всегда поддержит в трудную минуту?", options: ["Друзья", "Мама", "Нейросети"], correctIndex: 1 },
    { text: "Кто самый продуманный?", options: ["Илон Маск", "Никола Тесла", "Моя мама"], correctIndex: 2 },
    { text: "Кто заслужвает много денег?", options: ["Мама", "Месси", "Роналду"], correctIndex: 0 }
];

let currentQuestionIndex = 0;
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const quizFeedback = document.getElementById('quiz-feedback');
const scratchSection = document.getElementById('scratch-section');

// Универсальная функция печатной машинки
let typingTimeouts = [];
function typeText(element, text, speed, callback) {
    typingTimeouts.forEach(clearTimeout);
    typingTimeouts = [];
    
    element.innerHTML = '';
    element.style.opacity = '1'; 
    let i = 0;
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            const timeout = setTimeout(type, speed);
            typingTimeouts.push(timeout);
        } else if (callback) {
            callback();
        }
    }
    type();
}

function renderButtons(options) {
    optionsContainer.innerHTML = ''; 
    options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.innerText = option;
        btn.style.animationDelay = (index * 0.15) + 's'; 
        btn.onclick = () => checkAnswer(index);
        optionsContainer.appendChild(btn);
    });
}

function loadQuestion() {
    if (currentQuestionIndex < questions.length) {
        const q = questions[currentQuestionIndex];
        
        optionsContainer.innerHTML = ''; 
        quizFeedback.innerHTML = ''; 
        
        typeText(questionText, q.text, 40, () => {
            renderButtons(q.options);
        });
    }
}

function checkAnswer(selectedIndex) {
    const q = questions[currentQuestionIndex];
    optionsContainer.innerHTML = ''; 
    
    if (selectedIndex === q.correctIndex) {
        quizFeedback.style.color = "#90ee90";
        createHearts(); 
        
        typeText(quizFeedback, "Правильно! Ответ верный! ❤️", 40, () => {
            setTimeout(() => {
                currentQuestionIndex++;
                if (currentQuestionIndex < questions.length) {
                    loadQuestion();
                } else {
                    // Прячем вопросы и показываем иней
                    document.getElementById('quiz-section').classList.add('hidden');
                    scratchSection.classList.remove('hidden');
                    initScratchCard(); 
                }
            }, 1500);
        });
        
    } else {
        quizFeedback.style.color = "#ffb3c6"; 
        const warmWords = ["Неверно, попробуй еще раз, я уверен, ты занешь ответ!", "Почти! Но подумай еще немного.", "Не совсем, попробуй снова!"];
        const msg = warmWords[Math.floor(Math.random() * warmWords.length)];
        
        typeText(quizFeedback, msg, 40, () => {
            setTimeout(() => {
                renderButtons(q.options);
            }, 1000); 
        });
    }
}

// ==========================================
// 2. СЕРДЕЧКИ И СВЕТЛЯЧКИ
// ==========================================
function createHearts() {
    const container = document.getElementById('hearts-container');
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerText = Math.random() > 0.5 ? '❤️' : '💖';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDelay = Math.random() * 0.5 + 's';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 2000);
    }
}

function createOrb() {
    const container = document.getElementById('orbs-container');
    const orb = document.createElement('div');
    orb.className = 'orb';
    
    const size = Math.random() * 8 + 4;
    orb.style.width = size + 'px';
    orb.style.height = size + 'px';
    orb.style.left = Math.random() * 100 + 'vw';
    orb.style.animationDuration = (Math.random() * 10 + 10) + 's'; 
    
    container.appendChild(orb);
    setTimeout(() => orb.remove(), 20000);
}
setInterval(createOrb, 600); 

// ==========================================
// 3. ПАДАЮЩИЕ ЗВЕЗДЫ
// ==========================================
function createShootingStar() {
    const star = document.createElement('div');
    star.className = 'shooting-star';
    star.style.top = Math.random() * 60 + 'vh';
    star.style.left = Math.random() * 100 + 'vw'; 
    star.style.animationDuration = (Math.random() * 1.7 + 0.8) + 's';

    document.body.appendChild(star);
    setTimeout(() => { star.remove(); }, 3000);
}
setInterval(createShootingStar, 700); 

// ==========================================
// 4. HDR ФЕЙЕРВЕРКИ
// ==========================================
const fwCanvas = document.getElementById('fireworks-canvas');
const fwCtx = fwCanvas.getContext('2d');
let particles = [];
let isFireworksActive = false;

function resizeFwCanvas() {
    fwCanvas.width = window.innerWidth;
    fwCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeFwCanvas);
resizeFwCanvas();

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.prevX = x;
        this.prevY = y;
        this.color = color;
        
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 12 + 4; 
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        
        this.alpha = 1;
        this.decay = Math.random() * 0.008 + 0.004; 
        this.gravity = 0.12; 
        this.size = Math.random() * 2 + 2; 
    }

    update() {
        this.prevX = this.x;
        this.prevY = this.y;

        this.vx *= 0.96; 
        this.vy *= 0.96;
        this.vy += this.gravity; 
        
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay; 
    }

    draw() {
        fwCtx.globalAlpha = Math.max(this.alpha, 0);
        fwCtx.beginPath();
        fwCtx.moveTo(this.prevX, this.prevY);
        fwCtx.lineTo(this.x, this.y);
        fwCtx.lineWidth = this.size * 1.5; 
        fwCtx.strokeStyle = this.color;
        fwCtx.lineCap = 'round';
        fwCtx.stroke();

        fwCtx.beginPath();
        fwCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2); 
        fwCtx.fillStyle = '#ffffff'; 
        fwCtx.fill();
    }
}

function createFirework(x, y) {
    const colors = ['#00ffff', '#ff00ff', '#ffcc00', '#00ff00', '#ff0055', '#ff8c00', '#ffffff'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    for (let i = 0; i < 150; i++) {
        particles.push(new Particle(x, y, color));
    }
}

function fireworksLoop() {
    fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
    fwCtx.globalCompositeOperation = 'lighter';

    for (let i = particles.length - 1; i >= 0; i--) {
        let p = particles[i];
        p.update();
        p.draw();
        
        if (p.alpha <= 0 || p.y > fwCanvas.height) {
            particles.splice(i, 1);
        }
    }

    if (particles.length > 0 || isFireworksActive) {
        requestAnimationFrame(fireworksLoop);
    } else {
        fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
    }
}

function startFireworks() {
    if (isFireworksActive) return;
    isFireworksActive = true;
    requestAnimationFrame(fireworksLoop);

    let count = 0;
    const interval = setInterval(() => {
        const x = Math.random() * (fwCanvas.width * 0.8) + (fwCanvas.width * 0.1); 
        const y = Math.random() * (fwCanvas.height * 0.5);
        createFirework(x, y);
        
        count++;
        if (count >= 8) {
            clearInterval(interval);
            isFireworksActive = false; 
        }
    }, 350); 
}

// ==========================================
// 5. ЭФФЕКТ СТИРАНИЯ ИНЕЯ
// ==========================================
function initScratchCard() {
    const canvas = document.getElementById('scratch-canvas');
    const ctx = canvas.getContext('2d');
    const card = document.querySelector('.scratch-card');
    const frostLayer = document.getElementById('frost-layer');
    const frostText = document.getElementById('frost-text');
    
    canvas.width = card.offsetWidth;
    canvas.height = card.offsetHeight;

    // Заливаем холст белым (создаем непрозрачную маску)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const applyMask = () => {
        const dataUrl = canvas.toDataURL();
        frostLayer.style.maskImage = `url(${dataUrl})`;
        frostLayer.style.webkitMaskImage = `url(${dataUrl})`;
    };
    
    applyMask(); 

    let isDrawing = false;
    let hasCelebrated = false;

    function getPos(e) {
        const rect = card.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return { x: clientX - rect.left, y: clientY - rect.top };
    }

    // ... (внутри функции initScratchCard) ...

    function checkScratchProgress() {
        if (hasCelebrated) return;

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        let transparentPixels = 0;
        for (let i = 3; i < imageData.data.length; i += 4) {
            if (imageData.data[i] < 128) {
                transparentPixels++;
            }
        }
        
        const totalPixels = imageData.data.length / 4;
        const percentScratched = (transparentPixels / totalPixels) * 100;

        if (percentScratched > 40) {
            hasCelebrated = true;
            startFireworks();
            
            // Показываем кнопку перехода
            const nextBtn = document.getElementById('next-page-btn');
            nextBtn.classList.remove('hidden'); // Убираем класс скрытия
        }
    }

// ... (остальной код без изменений) ...

    function scratch(e) {
        if (!isDrawing) return;
        e.preventDefault();
        
        // Прячем текст "Сотри иней" при первом же касании
        if (frostText.style.opacity !== '0') {
            frostText.style.opacity = '0';
        }

        const pos = getPos(e);
        
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 35, 0, Math.PI * 2);
        ctx.fill();

        requestAnimationFrame(applyMask);
    }

    function endScratch() {
        isDrawing = false;
        checkScratchProgress(); 
    }

    frostLayer.addEventListener('mousedown', (e) => { isDrawing = true; scratch(e); });
    frostLayer.addEventListener('mousemove', scratch);
    frostLayer.addEventListener('mouseup', endScratch);
    frostLayer.addEventListener('mouseleave', endScratch);

    frostLayer.addEventListener('touchstart', (e) => { isDrawing = true; scratch(e); }, {passive: false});
    frostLayer.addEventListener('touchmove', scratch, {passive: false});
    frostLayer.addEventListener('touchend', endScratch);
}

// ==========================================
// 6. ПРИВЕТСТВЕННЫЙ ЭКРАН И МУЗЫКА
// ==========================================
const audio = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-toggle');
const welcomeOverlay = document.getElementById('welcome-overlay');
const startBtn = document.getElementById('start-btn');

let isMusicPlaying = false;

startBtn.addEventListener('click', () => {
    audio.volume = 0.3; 
    audio.play().then(() => {
        isMusicPlaying = true;
        musicBtn.classList.add('playing');
        musicBtn.innerText = '🎵'; 
    }).catch((error) => console.log("Музыка заблокирована:", error));

    welcomeOverlay.classList.add('hidden');
    setTimeout(() => { welcomeOverlay.style.display = 'none'; }, 1000);
});

musicBtn.addEventListener('click', () => {
    if (isMusicPlaying) {
        audio.pause();
        isMusicPlaying = false;
        musicBtn.classList.remove('playing');
        musicBtn.innerText = '🔇';
    } else {
        audio.play();
        isMusicPlaying = true;
        musicBtn.classList.add('playing');
        musicBtn.innerText = '🎵';
    }
});

// Старт
loadQuestion();