/* =========================
   MOBILE MENU
========================= */

const navbar = document.querySelector('.navbar');
const navLinks = document.querySelector('.nav-links');

// Create menu button
const menuBtn = document.createElement('button');

menuBtn.classList.add('menu-btn');
menuBtn.innerHTML = '☰';

navbar.appendChild(menuBtn);

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    menuBtn.innerHTML = navLinks.classList.contains('active')
        ? '✕'
        : '☰';
});

// Close menu after clicking a link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuBtn.innerHTML = '☰';
    });
});


/* =========================
   SCROLL ANIMATION
========================= */

const sections = document.querySelectorAll('.section');

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }

    });

}, {
    threshold: 0.15
});

sections.forEach(section => {
    section.classList.add('hidden');
    observer.observe(section);
});


/* =========================
   BACK TO TOP BUTTON
========================= */

const topBtn = document.createElement('button');

topBtn.innerHTML = '↑';
topBtn.classList.add('top-btn');

document.body.appendChild(topBtn);

window.addEventListener('scroll', () => {

    if (window.scrollY > 400) {
        topBtn.classList.add('visible');
    } else {
        topBtn.classList.remove('visible');
    }

});

topBtn.addEventListener('click', () => {

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

});


/* =========================
   WELCOME MESSAGE
========================= */

window.addEventListener('load', () => {

    console.log('Bienvenue chez Coopérative SFA 🌿');
    console.log('تعاونية صفا لتجفيف الخضر والفواكه');

});