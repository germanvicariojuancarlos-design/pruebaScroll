gsap.registerPlugin(ScrollTrigger);

let figura = document.getElementsByClassName("shape-fixed");


//un estado inicial que vamos a modificar al hacer scroll

gsap.set(figura,  {
    rotation: 0,
    backgroundColor: "hsl(0,100%,50%)", //tono, saturación, luz
    opacity: 1,
    borderRadius: "5%"
});

//definir animación a partir del scroll

gsap.to(figura,{
    rotation: 360,
    borderRadius: "50%",
    opacity: 0.3,
    backgroundColor: "hsl(360,100%,50%)",
    ease: "none",
    scrollTrigger:{
        trigger: "body", //en donde va a suceder esa animación
        start: "top top", 
        end: "bottom bottom",
        scrub: true
    }
});

let figura2 = document.getElementsByClassName("shape-fixed-2");

gsap.set(figura2,  {
    rotation: 0,
    x:0,
    backgroundColor: "hsl(0,100%,50%)", //tono, saturación, luz
    opacity: 1,
    borderRadius: "5%"
});

//definir animación a partir del scroll

gsap.to(figura2,{
    rotation: 360,
    x:1200,
    borderRadius: "50%",
    opacity: 0.3,
    backgroundColor: "hsl(130, 97%, 50%)",
    ease: "none",
    scrollTrigger:{
        trigger: "body", //en donde va a suceder esa animación
        start: "top top", 
        end: "bottom bottom",
        scrub: true
    }
});