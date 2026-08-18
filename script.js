const images = [
    "images/banner1.jpg",
    "images/banner2.jpg",
    "images/banner3.jpg"
];

let currentImage = 0;

function showImage(index, direction) {
    currentImage = (index + images.length) % images.length;
    const sliderImage = document.getElementById("sliderImage");

    if (!sliderImage) {
        return;
    }

    sliderImage.classList.remove("is-fading-next", "is-fading-prev");
    sliderImage.classList.add(direction === "prev" ? "is-fading-prev" : "is-fading-next");

    setTimeout(function () {
        sliderImage.src = images[currentImage];
        sliderImage.classList.remove("is-fading-next", "is-fading-prev");
    }, 250);
}

document.addEventListener("DOMContentLoaded", function () {
    const nextButton = document.querySelector(".next");
    const prevButton = document.querySelector(".prev");

    if (!nextButton || !prevButton) {
        return;
    }

    nextButton.addEventListener("click", function () {
        nextButton.classList.remove("is-pressed");
        void nextButton.offsetWidth;
        nextButton.classList.add("is-pressed");
        setTimeout(function () {
            nextButton.classList.remove("is-pressed");
        }, 240);
        showImage(currentImage + 1, "next");
    });

    prevButton.addEventListener("click", function () {
        prevButton.classList.remove("is-pressed");
        void prevButton.offsetWidth;
        prevButton.classList.add("is-pressed");
        setTimeout(function () {
            prevButton.classList.remove("is-pressed");
        }, 240);
        showImage(currentImage - 1, "prev");
    });
});