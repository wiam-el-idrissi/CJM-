// Animation de rotation des départements
document.addEventListener('DOMContentLoaded', function() {
    const deptCards = document.querySelectorAll('.dept-card');
    
    // Fonction pour gérer le clic sur les cartes
    deptCards.forEach(card => {
        const link = card.querySelector('.dept-link');
        const closeBtn = card.querySelector('.close-details');
        
        link.addEventListener('click', (e) => {
            e.preventDefault();
            card.classList.add('active');
        });
        
        closeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            card.classList.remove('active');
        });
    });

    // Animation automatique de rotation
    function rotateDepartments() {
        let currentIndex = 0;
        
        setInterval(() => {
            // Réinitialiser toutes les cartes
            deptCards.forEach(card => card.classList.remove('active'));
            
            // Activer la carte courante
            if (deptCards[currentIndex]) {
                deptCards[currentIndex].classList.add('active');
                
                // Désactiver après un délai
                setTimeout(() => {
                    deptCards[currentIndex].classList.remove('active');
                }, 5000);
            }
            
            // Passer à la carte suivante
            currentIndex = (currentIndex + 1) % deptCards.length;
        }, 7000); // Intervalle total entre les rotations (7s)
    }
    
    // Démarrer l'animation après un délai initial
    setTimeout(rotateDepartments, 3000);

    // Gestion du formulaire d'inscription
    const registrationForm = document.querySelector('.inscription-form');
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Merci pour votre inscription! Nous vous contacterons bientôt.');
            this.reset();
        });
    }

    // Gestion du formulaire d'événement
    const eventForm = document.querySelector('#inscriptionparticipants form');
    if (eventForm) {
        eventForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const eventName = this.querySelector('#selectedEvent').value;
            alert(`Merci pour votre inscription à l'événement "${eventName}"!`);
            this.reset();
        });
    }

    // Smooth scrolling pour les liens d'ancrage
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
            
            // Mettre à jour la classe active dans la navigation
            document.querySelectorAll('nav a').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
        });
    });

    // Animation des barres de chargement
    const bars = document.querySelectorAll('.bar');
    bars.forEach(bar => {
        bar.style.animation = `show-bars .5s ease-in-out forwards`;
        bar.style.animationDelay = `calc(.1s * ${bar.style.getPropertyValue('--i')})`;
    });
});