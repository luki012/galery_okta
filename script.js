
// Mengambil elemen HTML
const fullImgBox = document.getElementById("fullImgBox");
const fullImg = document.getElementById("fullImg");
const closeBtn = document.getElementById("closeBtn");

const galleryImages = document.querySelectorAll(".image-gallery img");

// Membuka gambar ukuran penuh
function openFullImg(imageSrc, imageAlt) {

    fullImg.src = imageSrc;
    fullImg.alt = imageAlt;

    fullImgBox.classList.add("active");

    document.body.style.overflow = "hidden";

}

// Menutup gambar
function closeFullImg() {

    fullImgBox.classList.remove("active");

    document.body.style.overflow = "";

}

// Event setiap gambar diklik
galleryImages.forEach((image) => {

    image.addEventListener("click", () => {

        openFullImg(image.src, image.alt);

    });

});

// Event tombol close
closeBtn.addEventListener("click", closeFullImg);

// Menutup ketika area hitam diklik
fullImgBox.addEventListener("click", (event) => {

    if (event.target === fullImgBox) {
        closeFullImg();
    }

});

// Menutup menggunakan tombol Escape
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeFullImg();
    }

});