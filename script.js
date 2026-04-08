// Créer les étoiles animées
function createStars() {
    const starsContainer = document.querySelector('.stars');
    const starCount = 100;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        starsContainer.appendChild(star);
    }
}

// Compte à rebours jusqu'à l'anniversaire
function updateCountdown() {
    // Cette fonction n'est plus utilisée
    // Le compte à rebours a été remplacé par un affichage statique de la date
}

// Effet de confettis
function createConfetti() {
    const canvas = document.createElement('canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9999';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const particles = [];

    function Particle() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height - canvas.height;
        this.size = Math.random() * 5 + 5;
        this.speed = Math.random() * 3 + 2;
        this.color = ['#FF6B6B', '#FF8E7F', '#FFB347', '#FFE66D', '#95E1D3'][Math.floor(Math.random() * 5)];
    }

    Particle.prototype.draw = function() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.size, this.size);
    };

    Particle.prototype.update = function() {
        this.y += this.speed;
        this.x += (Math.random() - 0.5) * 2;
    };

    // Créer les particules
    for (let i = 0; i < 50; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particles.length; i++) {
            particles[i].draw();
            particles[i].update();

            if (particles[i].y > canvas.height) {
                particles.splice(i, 1);
            }
        }

        if (particles.length > 0) {
            requestAnimationFrame(animate);
        } else {
            document.body.removeChild(canvas);
        }
    }

    animate();
}

// Ajouter des bruits de clic interactifs sur les cartes de messages
function addInteractivity() {
    const messageCards = document.querySelectorAll('.message-card');
    messageCards.forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(1.05)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });

    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            createHearts(this);
        });
    });
}

// Créer des cœurs qui montent
function createHearts(element) {
    const heart = document.createElement('div');
    heart.innerHTML = '💕';
    heart.style.position = 'fixed';
    heart.style.left = element.getBoundingClientRect().left + 'px';
    heart.style.top = element.getBoundingClientRect().top + 'px';
    heart.style.fontSize = '30px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '10000';
    document.body.appendChild(heart);

    let y = element.getBoundingClientRect().top;
    let opacity = 1;

    const interval = setInterval(() => {
        y -= 5;
        opacity -= 0.025;
        heart.style.top = y + 'px';
        heart.style.opacity = opacity;

        if (opacity <= 0) {
            clearInterval(interval);
            document.body.removeChild(heart);
        }
    }, 50);
}

// Initialiser au chargement
window.addEventListener('load', () => {
    createStars();
    updateCountdown();
    addInteractivity();
});

// Redessiner les étoiles si la fenêtre est redimensionnée
window.addEventListener('resize', () => {
    const starsContainer = document.querySelector('.stars');
    starsContainer.innerHTML = '';
    createStars();
});