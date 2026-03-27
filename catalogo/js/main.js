import { categories } from './data.js';
import { createCarousel } from './components/Carousel.js';

document.addEventListener('DOMContentLoaded', () => {
    // Retrieve active profile from localStorage
    const profileAtivo = localStorage.getItem('profileAtivo');
    
    if (profileAtivo) {
        const profileData = JSON.parse(profileAtivo);
        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');
        
        if (kidsLink) kidsLink.textContent = profileData.nome;
        if (profileIcon) profileIcon.src = profileData.imagem;
    }

    const container = document.getElementById('main-content');
    
    if (container) {
        categories.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }
});
