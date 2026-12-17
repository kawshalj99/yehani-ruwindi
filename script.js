
// ==========================================
// ROMANTIC WEBSITE - YEHANI RUWINDI
// ==========================================

// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // FLOATING HEARTS
    // ======================================

    const heartLayer = document.getElementById("heartLayer");

    function releaseHearts(amount = 20) {

        if (!heartLayer) return;

        const symbols = ["♥", "♡", "✦"];

        for (let i = 0; i < amount; i++) {

            const heart = document.createElement("span");

            heart.className = "floating-heart";

            heart.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            heart.style.left = `${Math.random() * 100}%`;

            heart.style.fontSize =
                `${12 + Math.random() * 22}px`;

            heart.style.animationDuration =
                `${2.8 + Math.random() * 2.2}s`;

            heart.style.animationDelay =
                `${Math.random() * 0.6}s`;

            heartLayer.appendChild(heart);

            setTimeout(() => heart.remove(), 6000);
        }
    }


    // ======================================
    // SEND LOVE BUTTON
    // ======================================

    const sendLoveButton = document.getElementById("sendLove");

    if (sendLoveButton) {

        sendLoveButton.addEventListener("click", function () {

            releaseHearts(25);

        });
    }


    // ======================================
    // RANDOM WISH BUTTON
    // ======================================

    const wishes = [

        "May the kindest things happen to you. ♡",

        "May your heart always feel loved and understood. ✦",

        "May every new chapter bring you something beautiful. ♡",

        "May you never run out of reasons to smile. ♥",

        "May all the little dreams in your heart find their way to you. ✧"

    ];

    const wishButton = document.getElementById("wishButton");

    const wishResult = document.getElementById("wishResult");

    if (wishButton && wishResult) {

        wishButton.addEventListener("click", function () {

            const randomWish =
                wishes[Math.floor(Math.random() * wishes.length)];

            wishResult.textContent = randomWish;

            releaseHearts(30);

            wishButton.innerHTML =
                'One wish sent your way <span>♥</span>';

            setTimeout(function () {

                wishButton.innerHTML =
                    'Make another wish <span>♡</span>';

            }, 2600);

        });
    }


    // ======================================
    // PERMANENT PHOTO GALLERY
    // No file upload functionality
    // ======================================

    const galleryImages = document.querySelectorAll(".photo-slot img");

    galleryImages.forEach(function (img) {

        const slot = img.closest(".photo-slot");

        if (!slot) return;

        function showImage() {

            slot.classList.add("has-image");

        }

        function hideImage() {

            slot.classList.remove("has-image");

        }

        img.addEventListener("load", showImage);

        img.addEventListener("error", hideImage);

        // Handle images already loaded by the browser
        if (img.complete) {

            if (img.naturalWidth > 0) {
                showImage();
            } else {
                hideImage();
            }
        }
    });


    // ======================================
    // SCROLL REVEAL ANIMATIONS
    // ======================================

    if ("IntersectionObserver" in window) {

        const targets = document.querySelectorAll(
            ".qualities article, .letter, .wish, .photo-slot, .quote"
        );

        targets.forEach(function (element) {

            element.classList.add("reveal");

        });

        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            { threshold: 0.12 }

        );

        targets.forEach(function (element) {

            observer.observe(element);

        });
    }


    // ======================================
    // MAGICAL BIRTHDAY SURPRISE
    // ======================================

    const blowButton = document.getElementById("blowCandles");

    const birthdaySection = document.getElementById("birthday");

    if (blowButton && birthdaySection) {

        blowButton.addEventListener("click", function () {

            // Turn off the candles
            birthdaySection.classList.add("blown");

            // Change button text
            blowButton.textContent = "A wish made with love ❤️";

            // Prevent repeated clicks
            blowButton.disabled = true;

            // Release magical floating hearts
            releaseHearts(40);

            console.log("Birthday surprise activated!");

        });

    } else {

        console.error(
            "Birthday button or birthday section was not found."
        );

    }

});
