const menuBtn = document.querySelector('.menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');
const overlay = document.querySelector('.menu-overlay');
const menuLinks = document.querySelectorAll('.mobile-menu a');

function toggleMenu() {

    menuBtn.classList.toggle('active');
    mobileMenu.classList.toggle('show');
    overlay.classList.toggle('show');

    document.body.classList.toggle('no-scroll');

}

menuBtn.addEventListener('click', toggleMenu);

overlay.addEventListener('click', toggleMenu);

menuLinks.forEach(link => {

    link.addEventListener('click', toggleMenu);

});