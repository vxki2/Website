const images = ["image1.jpg", "image2.jpg", "image3.jpg"];
let currentIndex = 0;
const slider = document.querySelector(".slider img");

function changeImage() {
    currentIndex = (currentIndex + 1) % images.length;
    slider.src = images[currentIndex];
}

setInterval(changeImage, 3000);
