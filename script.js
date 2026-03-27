// Theme toggle functionality
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  body.classList.add(savedTheme);
  updateToggleIcon(savedTheme);
} else {
  // Default to dark mode
  updateToggleIcon('dark-mode');
}

themeToggle.addEventListener('click', () => {
  body.classList.toggle('light-mode');
  const currentTheme = body.classList.contains('light-mode') ? 'light-mode' : 'dark-mode';
  localStorage.setItem('theme', currentTheme);
  updateToggleIcon(currentTheme);
});

function updateToggleIcon(theme) {
  themeToggle.textContent = theme === 'light-mode' ? '☀️' : '🌙';
}

// Profile selection and localStorage functionality
const profileLinks = document.querySelectorAll('.profile-link');

profileLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    // Get the figure element with image and name
    const figure = link.querySelector('figure');
    const img = figure.querySelector('img');
    const figcaption = figure.querySelector('figcaption');

    // Store profile data in localStorage
    const profileData = {
      nome: figcaption.textContent,
      imagem: img.src,
      alt: img.alt
    };

    localStorage.setItem('profileAtivo', JSON.stringify(profileData));
  });
});