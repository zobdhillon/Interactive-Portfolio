const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

function firstPageAnim() {
    var tl = gsap.timeline();

    tl.from("#nav", {
        y: -10,
        opacity: 0,
        duration: 1.5,
        ease: Expo.easeInOut
    })
        .to(".bounding-elem", {
            y: 0,
            ease: Expo.easeInOut,
            duration: 2,
            stagger: .2,
            delay: -1
        })
        .from("#hero-footer", {
            y: -10,
            ease: Expo.easeInOut,
            duration: 1.5,
            opacity: 0,
            delay: -1
        })
}

var timeout;

function circleSkew() {
    var xscale = 1;
    var yscale = 1;

    var xprev = 0;
    var yprev = 0;

    window.addEventListener("mousemove", (e) => {
        clearTimeout(timeout);
        xscale = gsap.utils.clamp(.8, 1.2, e.clientX - xprev);
        yscale = gsap.utils.clamp(.8, 1.2, e.clientY - yprev);

        xprev = e.clientX;
        yprev = e.clientY;

        circleMoveFollower(xscale, yscale)

        timeout = setTimeout(() => {
            document.querySelector("#mini-circle").style.transform = 
            `translate(${e.clientX}px, ${e.clientY}px) scale(1, 1)`
        }, 100)
    })
}

function circleMoveFollower(xscale, yscale) {
    window.addEventListener("mousemove", (e) => {
        document.querySelector("#mini-circle").style.transform = 
            `translate(${e.clientX}px, ${e.clientY}px) scale(${xscale}, ${yscale})`
    })
}


circleSkew();
circleMoveFollower();
firstPageAnim()


document.querySelectorAll(".imgAnim").forEach((elem) => {
    var rotate = 0;
    var diffrot = 0;

    elem.addEventListener("mouseleave", (e) => {

        gsap.to(elem.querySelector("img"), {
            opacity: 0,
            ease: Power3,
            duration: 0.5
        })
    })

    elem.addEventListener("mousemove", (e) => {
        var diff = e.clientY - elem.getBoundingClientRect().top;
        diffrot = e.clientX - rotate;
        rotate = e.clientX;

        gsap.to(elem.querySelector("img"), {
            opacity: 1,
            ease: Power3,
            top: diff,
            left: e.clientX,
            rotate: gsap.utils.clamp(-20, 20, diffrot * 0.2),
        })
    })
})

const circle = document.querySelector("#mini-circle")




