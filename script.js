let currentScreen = 1;

function nextScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
        screen.classList.add('hidden');
    });

    // Show target screen
    const target = document.getElementById(`screen-${screenId}`);
    if (target) {
        target.classList.remove('hidden');
        target.classList.add('active');
        currentScreen = screenId;
    }
}

function moveNoButton() {
    const btn = document.getElementById('no-btn');
    const container = document.querySelector('.buttons-container');

    // Random position within the window (safe area)
    const maxX = window.innerWidth - btn.clientWidth - 20;
    const maxY = window.innerHeight - btn.clientHeight - 20;

    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    // Apply fixed position to move it anywhere on screen
    btn.style.position = 'fixed';
    btn.style.left = `${newX}px`;
    btn.style.top = `${newY}px`;

    // Shrink slightly
    const currentScale = parseFloat(btn.getAttribute('data-scale')) || 1;
    const newScale = Math.max(0.5, currentScale - 0.1);
    btn.style.transform = `scale(${newScale})`;
    btn.setAttribute('data-scale', newScale);

    // Change text randomly
    const texts = [
        "Are you sure? 🥺",
        "Aap mujhse pyaar nh krte? 🥺",
        "That button is broken 😌",
        "Really? 💔",
        "Don't do this! 🛑"
    ];
    const randomText = texts[Math.floor(Math.random() * texts.length)];
    btn.innerText = randomText;
}

function handleYes() {
    nextScreen(4);
    triggerConfetti();
}

function triggerConfetti() {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}
