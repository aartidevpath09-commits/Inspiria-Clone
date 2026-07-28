const mouseGlow = document.querySelector(".mouse-glow");


if(mouseGlow){

document.addEventListener("mousemove",(e)=>{

    mouseGlow.style.left = e.clientX + "px";

    mouseGlow.style.top = e.clientY + "px";

});

}