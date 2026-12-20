window.addEventListener("scroll", function () {
    const category = document.querySelector(".first");

    if (window.scrollY > 50) {
        category.classList.add("scrolled");
    } else {
        category.classList.remove("scrolled");
    }
});




const container = document.querySelector(".second .container");
const carousel = document.querySelector(".second");

let index = 0;
let interval;

function startSlide() {
    interval = setInterval(function () {
        index++;

        container.style.transform = `translateX(-${index * 310}px)`;

        if (index === 5) {
            setTimeout(function () {
                container.style.transition = "none";
                index = 0;
                container.style.transform = "translateX(0)";

                container.offsetHeight;

                container.style.transition = "transform 0.5s ease";
            }, 500);
        }
    }, 2000);
}

function stopSlide() {
    clearInterval(interval);
}

startSlide();

carousel.addEventListener("mouseenter", stopSlide);
carousel.addEventListener("mouseleave", startSlide);
