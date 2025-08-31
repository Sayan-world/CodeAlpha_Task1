// Global variables
    let currentImageIndex = 0;
    const images = document.querySelectorAll('.img-gallery img');
    const imageSources = Array.from(images).map(img => img.src);
        
// DOM elements
    const fullImgBox = document.getElementById("fullImgBox");
    const fullImg = document.getElementById("fullImg");
    const imageCounter = document.getElementById("imageCounter");
        
// Function to open full image view
function openFullImg(pic, index) {
    currentImageIndex = index;
    fullImgBox.style.display = "flex";
    fullImg.src = pic;
    updateImageCounter();
            
// Prevent body scrolling when lightbox is open
    document.body.style.overflow = 'hidden';
        }
        
// Function to close full image view
function closeFullImg() {
    fullImgBox.style.display = "none";
            
// Re-enable body scrolling
    document.body.style.overflow = 'auto';
        }
        
// Function to navigate between images
function navigate(direction) {
    currentImageIndex += direction;
            
// Handle wrap-around for continuous navigation
    if (currentImageIndex < 0) {
        currentImageIndex = imageSources.length - 1;
    } else if (currentImageIndex >= imageSources.length) {
        currentImageIndex = 0;
    }
            
    fullImg.src = imageSources[currentImageIndex];
    updateImageCounter();
}
        
// Function to update the image counter text
function updateImageCounter() {
    imageCounter.textContent = `${currentImageIndex + 1} / ${imageSources.length}`;
}
        
// Add keyboard navigation
document.addEventListener('keydown', function(event) {
    if (fullImgBox.style.display === 'flex') {
        if (event.key === 'ArrowLeft') {
            navigate(-1);
    } else if (event.key === 'ArrowRight') {
        navigate(1);
    } else if (event.key === 'Escape') {
        closeFullImg();
        }
    }
});
        
 // Close lightbox when clicking outside the image
fullImgBox.addEventListener('click', function(event) {
    if (event.target === fullImgBox) {
        closeFullImg();
    }
});



