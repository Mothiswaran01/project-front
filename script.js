const images = document.querySelectorAll('.gallery img');
let currentIndex = 0;

function openLightbox(index) {
    currentIndex = index;
    showImage();
    document.getElementById('lightbox').style.display = 'flex';
}

function closeLightbox() {
    document.getElementById('lightbox').style.display = 'none';
}

function changeImage(step) {
    currentIndex += step;

    if (currentIndex < 0) currentIndex = images.length - 1;
    if (currentIndex >= images.length) currentIndex = 0;

    showImage();
}

function showImage() {
    const img = images[currentIndex];
    document.getElementById('lightImg').src = img.src;
    document.getElementById('caption').innerText = img.dataset.name;
}

function filterImages(category) {
    images.forEach(img => {
        img.style.display =
            category === 'all' || img.dataset.category === category
            ? 'block'
            : 'none';
    });
}
