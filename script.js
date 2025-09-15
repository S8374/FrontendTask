
// Mobile menu functionality
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', function () {
    mobileMenu.classList.toggle('active');

    // Animate hamburger icon
    const spans = menuToggle.querySelectorAll('span');
    if (mobileMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close menu when clicking outside
document.addEventListener('click', function (event) {
    if (mobileMenu.classList.contains('active') &&
        !event.target.closest('#mobileMenu') &&
        !event.target.closest('#menuToggle')) {
        mobileMenu.classList.remove('active');

        // Reset hamburger icon
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close menu when a link is clicked
const mobileLinks = mobileMenu.querySelectorAll('a');
mobileLinks.forEach(link => {
    link.addEventListener('click', function () {
        mobileMenu.classList.remove('active');

        // Reset hamburger icon
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Image thumbnail switcher
const thumbs = document.querySelectorAll('.thumb');
const mainImg = document.getElementById('main-img');

thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
        // Remove active class from all thumbs
        thumbs.forEach(t => t.classList.remove('active'));

        // Add active class to clicked thumb
        thumb.classList.add('active');

        // Change main image
        mainImg.src = thumb.src;

        // Add a slight zoom effect
        mainImg.style.transform = 'scale(1.05)';
        setTimeout(() => {
            mainImg.style.transform = 'scale(1)';
        }, 300);
    });
});

// Collapsible sections
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(item => {
    item.addEventListener("click", function () {
        this.classList.toggle("active");
        const content = this.nextElementSibling;

        if (content.style.maxHeight) {
            content.style.maxHeight = null;
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
});

// Add to cart animation
const addButton = document.querySelector('.btn-add');

addButton.addEventListener('click', function () {
    this.innerHTML = 'Added to Cart <i class="fas fa-check"></i>';
    this.style.background = '#00b894';

    setTimeout(() => {
        this.innerHTML = 'Add to Cart →';
        this.style.background = '#ff6600';
    }, 2000);
});

(function () {
    const thumbs = document.querySelectorAll('.thumb');
    const mainImg = document.querySelector('.main-img');

    if (!mainImg || thumbs.length === 0) return;

    thumbs.forEach(thumb => {
        // ensure thumb is keyboard-focusable
        thumb.tabIndex = 0;

        const activate = () => {
            thumbs.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');

            // if it's an <img>, copy src/alt
            if (thumb.tagName === 'IMG') {
                mainImg.src = thumb.src;
                if (thumb.alt) mainImg.alt = thumb.alt;
            } else {
                const src = thumb.getAttribute('data-src') || thumb.getAttribute('src');
                if (src) mainImg.setAttribute('src', src);
            }
        };

        thumb.addEventListener('click', activate);

        // keyboard accessibility: Enter or Space triggers click
        thumb.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                activate();
            }
        });
    });
})();


// Loading screen functionality
document.addEventListener('DOMContentLoaded', function () {
    const loadingScreen = document.getElementById('loadingScreen');

    // Minimum display time for the loading screen (2 seconds)
    const minLoadingTime = 2000;
    const startTime = Date.now();

    // Hide loading screen when everything is loaded
    window.addEventListener('load', function () {
        const elapsedTime = Date.now() - startTime;
        const remainingTime = Math.max(0, minLoadingTime - elapsedTime);

        setTimeout(function () {
            loadingScreen.classList.add('content-loaded');

            // Remove from DOM after transition completes
            setTimeout(function () {
                loadingScreen.style.display = 'none';
            }, 500);
        }, remainingTime);
    });

    // Fallback: Hide loading screen after 5 seconds max
    setTimeout(function () {
        if (!loadingScreen.classList.contains('content-loaded')) {
            loadingScreen.classList.add('content-loaded');
            setTimeout(function () {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    }, 5000);
});