// ==========================
// MOBILE MENU
// ==========================

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.querySelector(".navbar");


if(menuToggle && navbar){

    menuToggle.addEventListener("click",()=>{

        navbar.classList.toggle("active");

    });

}





// ==========================
// HEADER SCROLL EFFECT
// ==========================

window.addEventListener("scroll",()=>{


    const header = document.querySelector(".navbar");


    if(header){

        if(window.scrollY > 50){

            header.classList.add("scrolled");

        }

        else{

            header.classList.remove("scrolled");

        }

    }


});






// ==========================
// CARD REVEAL
// ==========================

const reveals = document.querySelectorAll(".schedule-card");


window.addEventListener("scroll",()=>{


    reveals.forEach(card=>{


        const top = card.getBoundingClientRect().top;


        if(top < window.innerHeight - 100){


            card.classList.add("reveal");


            setTimeout(()=>{


                card.classList.add("active");


            },100);


        }


    });


});






// ==========================
// CUSTOM CURSOR
// ==========================

const cursor = document.querySelector(".cursor");
const dot = document.querySelector(".cursor-dot");


if(cursor && dot){


    document.addEventListener("mousemove",(e)=>{


        cursor.style.left = e.clientX + "px";

        cursor.style.top = e.clientY + "px";


        dot.style.left = e.clientX + "px";

        dot.style.top = e.clientY + "px";


    });


}







// ==========================
// PAGE LOADER
// ==========================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if(loader){

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        },500);

    }

});







// ==========================
// SCROLL PROGRESS BAR
// ==========================


const progress = document.getElementById("progress");

window.addEventListener("scroll",()=>{

    const scroll =
        document.documentElement.scrollTop;

    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    progress.style.width =
        (scroll/height)*100 + "%";

});









// ==========================
// SECTION REVEAL OBSERVER
// ==========================


const observer = new IntersectionObserver(entries=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){


            entry.target.classList.add("show");


        }


    });



},{threshold:0.15});





document.querySelectorAll("section").forEach(section=>{


    section.classList.add("reveal");


    observer.observe(section);


});







// ==========================
// MOUSE GLOW
// ==========================


const glow = document.querySelector(".mouse-glow");


if(glow){


    document.addEventListener("mousemove",(e)=>{


        glow.style.left = e.clientX + "px";


        glow.style.top = e.clientY + "px";


    });


}

const menuBtn = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if(window.scrollY > 50){
        navbar.classList.add("scrolled");
    }else{
        navbar.classList.remove("scrolled");
    }
});