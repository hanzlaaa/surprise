// Floating Hearts Background
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerHTML = '💖';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 2 + 3 + 's';
    document.getElementById('hearts-container').appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 300);

// Screen Navigation
const screens = {
    welcome: document.getElementById('welcome-screen'),
    quiz: document.getElementById('quiz-screen'),
    wheel: document.getElementById('wheel-screen'),
    cards: document.getElementById('cards-screen'),
    game: document.getElementById('game-screen'),
    final: document.getElementById('final-screen'),
};

function showScreen(screenName) {
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
        screen.classList.add('hidden');
    });
    screens[screenName].classList.remove('hidden');
    screens[screenName].classList.add('active');
}

document.getElementById('open-surprise-btn').addEventListener('click', () => {
    showScreen('quiz');
});

// Quiz Logic
const quizOptions = document.querySelectorAll('.quiz-btn');
const quizFeedback = document.getElementById('quiz-feedback');
const nextQuizBtn = document.getElementById('next-quiz-btn');

quizOptions.forEach(btn => {
    btn.addEventListener('click', () => {
        quizFeedback.textContent = "Correct! You're brilliant! 🤓✨";
        quizFeedback.classList.remove('hidden');
        nextQuizBtn.classList.remove('hidden');
    });
});

nextQuizBtn.addEventListener('click', () => {
    showScreen('wheel');
});

// Wheel Logic
const spinBtn = document.getElementById('spin-btn');
const wheel = document.getElementById('wheel');
const wheelResult = document.getElementById('wheel-result');
const nextWheelBtn = document.getElementById('next-wheel-btn');

const slices = [
    "Joke 😂", "Compliment 💖", "Virtual Hug 🤗", 
    "Lucky Msg 🍀", "Funny Memory 🤪", "Pizza 🍕"
];

// Add text to wheel
slices.forEach((sliceText, i) => {
    const sliceEl = document.createElement('div');
    sliceEl.className = `wheel-item w-${i}`;
    sliceEl.innerHTML = `<span>${sliceText}</span>`;
    wheel.appendChild(sliceEl);
});

let currentRotation = 0;

spinBtn.addEventListener('click', () => {
    spinBtn.disabled = true;
    const spins = Math.floor(Math.random() * 5) + 5; // 5 to 9 full rotations
    const sliceAngle = 360 / slices.length;
    const randomSlice = Math.floor(Math.random() * slices.length);
    
    // Calculate rotation to land on the random slice
    const stopAngle = (spins * 360) + (randomSlice * sliceAngle) + (sliceAngle / 2);
    
    currentRotation += stopAngle;
    wheel.style.transform = `rotate(${currentRotation}deg)`;
    
    wheelResult.textContent = "Spinning... 🌀";
    wheelResult.classList.remove('hidden');
    
    setTimeout(() => {
        // The winning slice depends on rotation mod 360
        // Because of how the CSS is set up, we just pick randomly for fun!
        // Actually, let's just show a funny predetermined array of responses
        const rewards = [
            "You won a Joke: Why do we tell actors to 'break a leg'? Because every play has a cast! 🎭",
            "You won a Compliment: You're more fun than bubble wrap! 🎈",
            "You won a Virtual Hug: *SQUEEZE!* 🤗",
            "You won a Lucky Msg: Today, you'll find a dollar in your pocket! 💵",
            "You won a Funny Memory: Remember when we couldn't stop laughing for no reason? Good times. 🤣",
            "You won Pizza: 🍕🍕🍕 (it's virtual, but still tasty!)"
        ];
        
        const randomReward = rewards[Math.floor(Math.random() * rewards.length)];
        wheelResult.textContent = randomReward;
        nextWheelBtn.classList.remove('hidden');
        spinBtn.disabled = false;
    }, 4000);
});

nextWheelBtn.addEventListener('click', () => {
    showScreen('cards');
});

// Flip Cards Logic
const flipCards = document.querySelectorAll('.flip-card');
let flippedCount = 0;
const nextCardsBtn = document.getElementById('next-cards-btn');
nextCardsBtn.classList.add('hidden'); // hidden initially

flipCards.forEach(card => {
    card.addEventListener('click', () => {
        if (!card.classList.contains('flipped')) {
            card.classList.add('flipped');
            flippedCount++;
            if (flippedCount === flipCards.length) {
                setTimeout(() => {
                    nextCardsBtn.classList.remove('hidden');
                }, 1000);
            }
        }
    });
});

nextCardsBtn.addEventListener('click', () => {
    showScreen('game');
    startGame();
});

// Game Logic
let score = 0;
const gameArea = document.getElementById('game-area');
const scoreDisplay = document.getElementById('score');
const gameAchievement = document.getElementById('game-achievement');
const nextGameBtn = document.getElementById('next-game-btn');
let gameInterval;

function updateScoreDisplay() {
    let scoreEl = document.getElementById('score');
    if(scoreEl) {
        scoreEl.textContent = score;
    }
}

function createStar() {
    if (score >= 5) return; // Stop creating stars if won
    
    const star = document.createElement('div');
    star.classList.add('star');
    star.innerHTML = '⭐';
    
    const maxX = gameArea.clientWidth - 40;
    const maxY = gameArea.clientHeight - 40;
    
    star.style.left = Math.floor(Math.random() * maxX) + 'px';
    star.style.top = Math.floor(Math.random() * maxY) + 'px';
    
    star.addEventListener('click', () => {
        score++;
        updateScoreDisplay();
        star.remove();
        
        if (score >= 5) {
            clearInterval(gameInterval);
            // keep the score display visible and clear remaining stars
            document.querySelectorAll('.star').forEach(s => s.remove());
            gameAchievement.classList.remove('hidden');
            nextGameBtn.classList.remove('hidden');
        }
    });
    
    gameArea.appendChild(star);
    
    setTimeout(() => {
        if (gameArea.contains(star)) {
            star.remove();
        }
    }, 1500);
}

function startGame() {
    score = 0;
    gameArea.innerHTML = '<p id="score-display">Stars: <span id="score">0</span> / 5</p>';
    gameInterval = setInterval(createStar, 800);
}

nextGameBtn.addEventListener('click', () => {
    showScreen('final');
    triggerConfetti();
});

// Final Screen Logic
const dontClickBtn = document.getElementById('dont-click-btn');
const jokeText = document.getElementById('joke-text');

dontClickBtn.addEventListener('click', () => {
    jokeText.classList.remove('hidden');
    dontClickBtn.classList.add('hidden');
});

// Confetti Effect
function triggerConfetti() {
    const colors = ['#ff9a9e', '#fecfef', '#a18cd1', '#8fd3f4', '#ffd1ff', '#ffdf00'];
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.opacity = Math.random() + 0.5;
        
        const fallDuration = Math.random() * 3 + 2;
        confetti.style.animation = `fall ${fallDuration}s linear forwards`;
        
        document.getElementById('confetti-container').appendChild(confetti);
    }
}

// Add falling animation dynamically
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @keyframes fall {
    0% { transform: translateY(0) rotate(0deg); opacity: 1; }
    100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
  }
`;
document.head.appendChild(styleSheet);
