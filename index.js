// CATEGORY IMAGE COLLAPSE ON SCROLL
window.addEventListener("scroll", function () {
    const category = document.querySelector(".first");
    if (!category) return;

    if (window.scrollY > 50) {
        category.classList.add("scrolled");
    } else {
        category.classList.remove("scrolled");
    }
});


// CAROUSEL + MOVING DOTS
const container = document.querySelector(".second .container");
const carousel = document.querySelector(".second");
const dots = document.querySelectorAll(".second .dot");

let index = 0;
let interval;
let resetTimeout;
const originalSlides = 4;
function getSlideWidth() {
    if (!container || !container.children.length) return 320;
    const firstSlide = container.children[0];
    const styles = window.getComputedStyle(container);
    const gap = parseFloat(styles.columnGap || styles.gap) || 0;
    return firstSlide.getBoundingClientRect().width + gap;
} // four banners; fifth image duplicates the first

function updateDots() {
    dots.forEach(function (dot, i) {
        dot.classList.toggle("active", i === index % originalSlides);
    });
}

function moveSlide() {
    if (!container) return;

    index++;
    container.style.transition = "transform 0.5s ease";
    container.style.transform = `translateX(-${index * getSlideWidth()}px)`;
    updateDots();

    if (index === originalSlides) {
        clearTimeout(resetTimeout);
        resetTimeout = setTimeout(function () {
            container.style.transition = "none";
            index = 0;
            container.style.transform = "translateX(0)";
            container.offsetHeight;
            container.style.transition = "transform 0.5s ease";
            updateDots();
        }, 500);
    }
}

function startSlide() {
    if (!container) return;
    clearInterval(interval);
    interval = setInterval(moveSlide, 2000);
}

function stopSlide() {
    clearInterval(interval);
}

if (container && carousel) {
    updateDots();
    startSlide();
    carousel.addEventListener("mouseenter", stopSlide);
    carousel.addEventListener("mouseleave", startSlide);
}


// HIGHLIGHT THE CATEGORY SELECTED IN THE URL
const params = new URLSearchParams(window.location.search);
const selectedCategory = params.get("category") || "Foryou";
const categoryLinks = document.querySelectorAll(".first .box a");

categoryLinks.forEach(function (link) {
    const nameElement = link.querySelector(".content p");
    if (!nameElement) return;

    const categoryName = nameElement.textContent.trim();
    if (categoryName.toLowerCase() === selectedCategory.toLowerCase()) {
        link.classList.add("active");
    }
});
