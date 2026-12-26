// Toggle class active
const hamburger = document.querySelector('#hamburger-menu');
const navbarNav = document.querySelector('.navbar-nav');

hamburger.addEventListener('click', function(e) {
    e.preventDefault();
    navbarNav.classList.toggle('active');
});

// Klik di luar navbar
document.addEventListener('click', function(e) {
    if (
        !hamburger.contains(e.target) &&
        !navbarNav.contains(e.target)
    ) {
        navbarNav.classList.remove('active');
    }
});