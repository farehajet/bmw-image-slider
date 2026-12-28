const sliderImage = document.getElementById("sliderImage");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const images = [
    "images/IMG 0.JPG",
    "images/IMG 1.JPG",
    "images/IMG 2.JPG",
    "images/IMG 3.JPG",
    "images/IMG 4.JPG",
    "images/IMG 5.JPG",
    "images/IMG 6.JPG",
    "images/IMG 7.JPG",
    "images/IMG 8.JPG",
    "images/IMG 9.JPG",
    "images/IMG 10.JPG"
];

let currentIndex = 0;

// Update Image
function showImage() {

    sliderImage.style.opacity = "0";

    setTimeout(() => {
        sliderImage.src = images[currentIndex];
        sliderImage.style.opacity = "1";
    }, 200);
}

// Next Button
nextBtn.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    showImage();

});

// Previous Button
prevBtn.addEventListener("click", () => {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }
    showImage();

});

//Count Update

const imageCounter = document.getElementById("imageCounter");

function showImage() {
    sliderImage.style.opacity = "0";

    setTimeout(() => {
        sliderImage.src = images[currentIndex];
        sliderImage.style.opacity = "1";
        imageCounter.textContent =
            `${String(currentIndex).padStart(2, "0")} / 10`
    }, 200);

}