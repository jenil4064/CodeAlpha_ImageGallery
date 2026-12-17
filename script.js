
// Select HTML elements
const filterButtons = document.querySelectorAll(".filter-btn");
const imageCards = document.querySelectorAll(".image-card");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const caption = document.getElementById("caption");
const imageCounter = document.getElementById("imageCounter");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// Store visible images
let visibleImages = Array.from(imageCards);
let currentIndex = 0;
let lastFocusedCard = null;


// 1. CATEGORY FILTERING

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Highlight selected button
        button.classList.add("active");

        const filter = button.dataset.filter;

        // Filter images
        imageCards.forEach(card => {

            const category = card.dataset.category;

            card.hidden =
                filter !== "all" && category !== filter;

        });

        // Update visible images
        visibleImages = Array.from(imageCards).filter(
            card => !card.hidden
        );

    });

});


// 2. OPEN LIGHTBOX

imageCards.forEach(card => {

    card.addEventListener("click", () => {

        currentIndex = visibleImages.indexOf(card);
        lastFocusedCard = card;

        showImage();

        lightbox.showModal();

        // Disable background scrolling
        document.body.style.overflow = "hidden";

    });

});


// 3. DISPLAY CURRENT IMAGE

function showImage() {

    const selectedCard = visibleImages[currentIndex];

    const image = selectedCard.querySelector("img");

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    caption.textContent = image.alt;

    imageCounter.textContent =
        `${currentIndex + 1} / ${visibleImages.length}`;

}


// 4. NEXT IMAGE

function nextImage() {

    currentIndex =
        (currentIndex + 1) % visibleImages.length;

    showImage();

}


// 5. PREVIOUS IMAGE

function previousImage() {

    currentIndex =
        (currentIndex - 1 + visibleImages.length)
        % visibleImages.length;

    showImage();

}


// 6. CLOSE LIGHTBOX

function closeLightbox() {

    lightbox.close();

}

lightbox.addEventListener("close", () => {

    document.body.style.overflow = "";

    if (lastFocusedCard) {
        lastFocusedCard.focus();
    }

});


// 7. BUTTON EVENTS

nextBtn.addEventListener("click", nextImage);

prevBtn.addEventListener("click", previousImage);

closeBtn.addEventListener("click", closeLightbox);


// 8. KEYBOARD NAVIGATION

document.addEventListener("keydown", event => {

    if (!lightbox.open) {
        return;
    }

    if (event.key === "ArrowRight") {

        event.preventDefault();
        nextImage();

    } else if (event.key === "ArrowLeft") {

        event.preventDefault();
        previousImage();

    }

    // Escape is handled automatically by dialog.

});


// 9. CLOSE BY CLICKING OUTSIDE IMAGE

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});
