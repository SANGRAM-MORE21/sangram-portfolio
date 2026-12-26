
var timeout;

const scroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true,
});

// Hero animation
function firstPageAnim() {
    var tl = gsap.timeline();

    tl.from("#nav", {
        y: "-10",
        opacity: 0,
        duration: 1.5,
        ease: "expo.inOut",
    })
    .to(".boundingelem", {
        y: 0,
        ease: "expo.inOut",
        duration: 2,
        delay: -1,
        stagger: 0.2,
    })
    .from("#herofooter", {
        y: -10,
        opacity: 0,
        duration: 1.5,
        delay: -1,
        ease: "expo.inOut",
    });
}

firstPageAnim();

// Mouse follower
var minicircle = document.querySelector("#minicircle");

var xscale = 1;
var yscale = 1;

var xprev = 0;
var yprev = 0;

window.addEventListener("mousemove", function (dets) {

    clearTimeout(timeout);

    xscale = gsap.utils.clamp(0.8, 1.2, 1 + Math.abs(dets.clientX - xprev) * 0.01);
    yscale = gsap.utils.clamp(0.8, 1.2, 1 + Math.abs(dets.clientY - yprev) * 0.01);

    xprev = dets.clientX;
    yprev = dets.clientY;

    gsap.to(minicircle, {
        x: dets.clientX,
        y: dets.clientY,
        scaleX: xscale,
        scaleY: yscale,
        duration: 0.3,
        ease: "power3.out"
    });

    timeout = setTimeout(function () {
        gsap.to(minicircle, {
            scaleX: 1,
            scaleY: 1,
            duration: 0.3
        });
    }, 100);
});

// Project image hover effect
document.querySelectorAll(".elem").forEach(function (elem) {

    var rotate = 0;
    var diffrot = 0;

    var image = elem.querySelector("img");

    elem.addEventListener("mouseleave", function () {
        gsap.to(image, {
            opacity: 0,
            ease: "power3.out",
            duration: 0.5,
        });
    });

    elem.addEventListener("mousemove", function (dets) {

        var rect = elem.getBoundingClientRect();

        var diff = dets.clientY - rect.top;
        var diffX = dets.clientX - rect.left;

        diffrot = dets.clientX - rotate;
        rotate = dets.clientX;

        gsap.to(image, {
            opacity: 1,
            ease: "power3.out",
            top: diff,
            left: diffX,
            rotate: gsap.utils.clamp(-20, 20, diffrot * 0.5),
        });
    });
});

// Update smooth scrolling after images load
window.addEventListener("load", function () {
    scroll.update();
});
//my skills section animation

// MY SKILLS ANIMATION

const skillCards = document.querySelectorAll(".skill-box");

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            gsap.fromTo(entry.target,
                {
                    y: 50,
                    opacity: 0
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: "power3.out"
                }
            );

            skillObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

skillCards.forEach((card) => {
    skillObserver.observe(card);
});
