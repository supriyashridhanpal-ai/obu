let currentScene = 1;
const totalScenes = 9;
const audio = document.getElementById('backgroundMusic');
const musicBtn = document.getElementById('musicBtn');
let balloonsPopped = 0;
let hasStarted = false;

// Initialize
window.addEventListener('load', () => {
    createConfetti();
    loadPhotos();
    
    // Enable audio on first user interaction
    document.addEventListener('click', () => {
        if (!hasStarted) {
            hasStarted = true;
            audio.play().catch(err => console.log('Audio autoplay prevented'));
            musicBtn.classList.remove('paused');
            musicBtn.classList.add('playing');
        }
    }, { once: true });
});

// Music Control
musicBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        musicBtn.classList.remove('paused');
        musicBtn.classList.add('playing');
    } else {
        audio.pause();
        musicBtn.classList.remove('playing');
        musicBtn.classList.add('paused');
    }
});

// Scene Navigation
function nextScene() {
    if (currentScene < totalScenes) {
        document.getElementById(`scene${currentScene}`).classList.remove('active');
        currentScene++;
        document.getElementById(`scene${currentScene}`).classList.add('active');
        
        // Special handling for Scene 3 (balloons)
        if (currentScene === 3) {
            setupBalloons();
        }
        
        // Special handling for Scene 4 (gift box)
        if (currentScene === 4) {
            triggerGiftAnimation();
        }
    }
}

// Balloons Setup
function setupBalloons() {
    const balloons = document.querySelectorAll('.balloon');
    balloons.forEach(balloon => {
        balloon.classList.remove('popped');
        balloon.addEventListener('click', popBalloon);
    });
    balloonsPopped = 0;
}

// Pop Balloon
function popBalloon(event) {
    const balloon = event.currentTarget;
    if (balloon.classList.contains('popped')) return;
    
    balloon.classList.add('popped');
    balloonsPopped++;
    
    const message = balloon.getAttribute('data-message');
    showBalloonMessage(balloon, message);
    createConfetti();
    
    if (balloonsPopped === 5) {
        setTimeout(() => {
            nextScene();
        }, 2000);
    }
}

// Show Balloon Message
function showBalloonMessage(balloon, message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'balloon-message';
    messageDiv.textContent = message;
    
    const rect = balloon.getBoundingClientRect();
    messageDiv.style.position = 'fixed';
    messageDiv.style.left = rect.left + rect.width / 2 + 'px';
    messageDiv.style.top = rect.top + rect.height / 2 + 'px';
    messageDiv.style.transform = 'translate(-50%, -50%)';
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 2000);
}

// Gift Box Animation
function triggerGiftAnimation() {
    const giftContainer = document.getElementById('giftContainer');
    giftContainer.innerHTML = '🎁';
    giftContainer.style.animation = 'none';
    setTimeout(() => {
        giftContainer.style.animation = 'popUp 1s ease-out';
        createHearts();
    }, 100);
}

// Create Hearts
function createHearts() {
    const giftContainer = document.getElementById('giftContainer');
    const heartSymbols = ['💕', '💖', '💗', '💓', '💝'];
    
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart-explosion';
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.style.left = (50 + (Math.random() - 0.5) * 40) + '%';
            heart.style.top = (50 + (Math.random() - 0.5) * 40) + '%';
            heart.style.animationDelay = '0s';
            giftContainer.appendChild(heart);
            
            setTimeout(() => heart.remove(), 1000);
        }, i * 100);
    }
}

// Load Photos
function loadPhotos() {
    const photosGrid = document.getElementById('photosGrid');
    const photoCount = 6;
    
    for (let i = 1; i <= photoCount; i++) {
        const card = document.createElement('div');
        card.className = 'photo-card';
        
        const img = document.createElement('img');
        img.src = `photos/${i}.jpg`;
        img.alt = `Memory ${i}`;
        img.onerror = function() {
            this.style.display = 'none';
            card.textContent = `💕 Memory ${i} 💕`;
        };
        
        card.appendChild(img);
        photosGrid.appendChild(card);
    }
}

// Create Confetti
function createConfetti() {
    const colors = ['#ff1493', '#ff69b4', '#ffb3d9', '#ffc0e7', '#ff9ec0'];
    const count = 50;
    
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 4000);
        }, i * 20);
    }
}

// Confetti Background for Scene 8
function createConfettiBackground() {
    const confettiBg = document.getElementById('confettiBg');
    if (!confettiBg) return;
    
    const colors = ['#ff1493', '#ff69b4', '#ffb3d9', '#ffc0e7'];
    
    for (let i = 0; i < 30; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + '%';
        piece.style.animationDelay = Math.random() * 3 + 's';
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.width = (Math.random() * 10 + 5) + 'px';
        piece.style.height = (Math.random() * 10 + 5) + 'px';
        confettiBg.appendChild(piece);
    }
}

// Replay
function replay() {
    currentScene = 1;
    document.querySelectorAll('.scene').forEach(scene => {
        scene.classList.remove('active');
    });
    document.getElementById('scene1').classList.add('active');
    
    // Reset balloons
    setupBalloons();
    createConfetti();
}

// Initialize confetti background when Scene 8 loads
const scene8Observer = new MutationObserver((mutations) => {
    if (document.getElementById('scene8').classList.contains('active')) {
        const confettiBg = document.getElementById('confettiBg');
        if (confettiBg && confettiBg.children.length === 0) {
            createConfettiBackground();
        }
    }
});

scene8Observer.observe(document.getElementById('scene8'), {
    attributes: true,
    attributeFilter: ['class']
});

