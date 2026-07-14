

const reveals = document.querySelectorAll(".reveal");


const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        

        if(entry.isIntersecting){

           

            entry.target.classList.add("active");

        }

    });

},{
    threshold:0.2
});

reveals.forEach((section)=>{

    revealObserver.observe(section);

});