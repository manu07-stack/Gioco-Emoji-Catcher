const gameArea = document.getElementById('game-area');
const basket = document.getElementById('basket');
const scoreElement = document.getElementById('score');
const startBtn = document.getElementById('start-btn');

let score = 0;
let gameActive = false;

// Muovi il cestino con il mouse
gameArea.addEventListener('mousemove', (e) => {
    const rect = gameArea.getBoundingClientRect();
    let x = e.clientX - rect.left - basket.offsetWidth / 2;
    if (x < 0) x = 0;
    if (x > rect.width - basket.offsetWidth) x = rect.width - basket.offsetWidth;
    basket.style.left = x + 'px';
});

function createEmoji() {
    if (!gameActive) return;

    const emoji = document.createElement('div');
    emoji.classList.add('emoji');
    emoji.innerText = ['🍎', '🍌', '🍇', '🍓', '🍒'][Math.floor(Math.random() * 5)];
    emoji.style.left = Math.random() * (gameArea.offsetWidth - 30) + 'px';
    emoji.style.top = '0px';
    gameArea.appendChild(emoji);

    let fallInterval = setInterval(() => {
        let top = parseInt(emoji.style.top);
        if (top > gameArea.offsetHeight) {
            clearInterval(fallInterval);
            emoji.remove();
        } else {
            emoji.style.top = (top + 5) + 'px';
            
            // Collisione
            const bRect = basket.getBoundingClientRect();
            const eRect = emoji.getBoundingClientRect();

            if (eRect.bottom >= bRect.top && eRect.left < bRect.right && eRect.right > bRect.left) {
                score++;
                scoreElement.innerText = `Punti: ${score}`;
                clearInterval(fallInterval);
                emoji.remove();
            }
        }
    }, 20);

    setTimeout(createEmoji, 1000);
}

startBtn.addEventListener('click', () => {
    score = 0;
    scoreElement.innerText = "Punti: 0";
    gameActive = true;
    startBtn.style.display = 'none';
    createEmoji();
});