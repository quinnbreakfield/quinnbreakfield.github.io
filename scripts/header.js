const header = document.querySelector('header');
const touch = window.matchMedia('(hover: none)');
let lastWidth;

// Lock the header height on touch devices, so a collapsing address bar can't resize it
function lockHeight() {
    if (!touch.matches || window.innerWidth === lastWidth) return; // Only the height changed, ignore
    lastWidth = window.innerWidth;

    header.style.height = ''; // Return to the CSS height
    header.style.height = `${header.offsetHeight}px`; // Lock it in pixels
}

window.addEventListener('resize', lockHeight); // Update on resize, including rotation
lockHeight(); // Lock on start
