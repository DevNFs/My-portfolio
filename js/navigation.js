
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (!entry.isIntersecting) return;

        

        navLinks.forEach((link) => {
            link.classList.remove("active-link");
        });

        const activeLink = document.querySelector(
            `.nav-links a[href="#${entry.target.id}"]`
        );

        

        if (activeLink) {
            activeLink.classList.add("active-link");
        }

    });

}, {
    threshold: 0.2
});

sections.forEach((section) => {
    observer.observe(section);
});

/*
let lastScroll = 0;

const header = document.querySelector('.header-section');

window.addEventListener('scroll',()=>{

    const current = window.scrollY;

    if(current > lastScroll){

        header.style.transform =
        'translate(-50%, -120%)';

    }else{

        header.style.transform =
        'translate(-50%, 0)';

    }

    lastScroll = current;

});
*/