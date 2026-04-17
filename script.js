document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('main-header');

    // Changer le style du header lors du défilement
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
});