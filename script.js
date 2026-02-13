// Состояние игры
let hearts = 0;
let clickPower = 1;
let autoClickerActive = false;
let autoClickerPrice = 50;
let doubleClickPrice = 100;

// Элементы
const heartCount = document.getElementById('heartCount');
const clickButton = document.getElementById('clickButton');
const autoClickerBtn = document.getElementById('autoClicker');
const doubleClickBtn = document.getElementById('doubleClick');
const messageDiv = document.getElementById('message');

// Загрузка сохранения
loadGame();

// Клик по сердцу
clickButton.addEventListener('click', function() {
    hearts += clickPower;
    updateDisplay();
    
    // Анимация +1
    showPlusOne();
    
    // Сохраняем
    saveGame();
});

// Автокликер
autoClickerBtn.addEventListener('click', function() {
    if (hearts >= autoClickerPrice && !autoClickerActive) {
        hearts -= autoClickerPrice;
        autoClickerActive = true;
        autoClickerBtn.classList.add('disabled');
        autoClickerBtn.innerHTML = '🤚 Автокликер (куплено)';
        
        // Запускаем автоклик
        setInterval(function() {
            hearts += clickPower;
            updateDisplay();
            saveGame();
        }, 1000);
        
        updateDisplay();
        showMessage('🎉 Автокликер куплен!', 2000);
        saveGame();
    }
});

// Двойная сила
doubleClickBtn.addEventListener('click', function() {
    if (hearts >= doubleClickPrice && clickPower === 1) {
        hearts -= doubleClickPrice;
        clickPower = 2;
        doubleClickBtn.classList.add('disabled');
        doubleClickBtn.innerHTML = '💪 Сила клика (x2)';
        
        updateDisplay();
        showMessage('💪 Теперь +2 за клик!', 2000);
        saveGame();
    }
});

// Показываем +1
function showPlusOne() {
    const plus = document.createElement('div');
    plus.textContent = `+${clickPower}❤️`;
    plus.style.position = 'fixed';
    plus.style.left = '50%';
    plus.style.top = '50%';
    plus.style.fontSize = '40px';
    plus.style.color = '#ff4d4d';
    plus.style.animation = 'popIn 1s';
    plus.style.pointerEvents = 'none';
    document.body.appendChild(plus);
    
    setTimeout(() => plus.remove(), 1000);
}

// Обновляем счётчик
function updateDisplay() {
    heartCount.textContent = hearts;
}

// Показываем сообщение
function showMessage(text, time) {
    messageDiv.textContent = text;
    messageDiv.classList.remove('hidden');
    
    setTimeout(() => {
        messageDiv.classList.add('hidden');
    }, time);
}

// Сохраняем игру
function saveGame() {
    const save = {
        hearts: hearts,
        clickPower: clickPower,
        autoClickerActive: autoClickerActive
    };
    localStorage.setItem('heartClicker', JSON.stringify(save));
}

// Загружаем игру
function loadGame() {
    const save = localStorage.getItem('heartClicker');
    if (save) {
        const data = JSON.parse(save);
        hearts = data.hearts || 0;
        clickPower = data.clickPower || 1;
        autoClickerActive = data.autoClickerActive || false;
        
        // Восстанавливаем состояние кнопок
        if (autoClickerActive) {
            autoClickerBtn.classList.add('disabled');
            autoClickerBtn.innerHTML = '🤚 Автокликер (куплено)';
        }
        if (clickPower > 1) {
            doubleClickBtn.classList.add('disabled');
            doubleClickBtn.innerHTML = '💪 Сила клика (x2)';
        }
        
        updateDisplay();
    }
}

// Сброс игры (секретная функция)
function resetGame() {
    localStorage.removeItem('heartClicker');
    hearts = 0;
    clickPower = 1;
    autoClickerActive = false;
    location.reload();
}

// Каждые 10 кликов — сюрприз!
let clickCounter = 0;
clickButton.addEventListener('click', function() {
    clickCounter++;
    
    if (clickCounter % 10 === 0) {
        // Конфетти!
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const conf = document.createElement('div');
                conf.innerHTML = ['❤️','🧡','💛','💚','💙','💜'][Math.floor(Math.random()*6)];
                conf.style.position = 'fixed';
                conf.style.left = Math.random() * 100 + '%';
                conf.style.top = '-50px';
                conf.style.fontSize = '30px';
                conf.style.animation = 'fall 2s linear';
                conf.style.pointerEvents = 'none';
                document.body.appendChild(conf);
                setTimeout(() => conf.remove(), 2000);
            }, i * 50);
        }
        
        showMessage('🎊 10 кликов! 🎊', 1500);
    }
});