const marquee = document.getElementById('marquee');
const toggle = document.getElementById('marquee-toggle');

const items = Array.from(marquee.querySelectorAll('.marquee-item'));
const previous = document.getElementById('marquee-previous');
const next = document.getElementById('marquee-next');

let targetIndex = null;
let settleTimer;

// Duplicate each group so the loop is seamless
for (const group of marquee.querySelectorAll('.marquee-group')) {
    const copy = group.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    group.after(copy);
}

// Toggle the marquee animation when the button is pressed
toggle.addEventListener('click', () => {
    const paused = marquee.classList.toggle('anim-paused');
    toggle.setAttribute('aria-pressed', paused);
});

// Measure the marquee layout
function measure() {
    const step = items[1].getBoundingClientRect().left - items[0].getBoundingClientRect().left; // Step: Gap from one item to the next
    const lastIndex = Math.ceil((marquee.scrollWidth - marquee.clientWidth) / step); // Last index: Find the index such that the last item is in frame
    return { step, lastIndex };
}


// Horizontally scroll one item left or right
function scrollByItem(direction) {
    clearTimeout(settleTimer);

    const { step, lastIndex } = measure();
    const currentIndex = targetIndex ?? Math.round(marquee.scrollLeft / step); // Current index: Divides the scroll by the step or reuses target index if stored
    targetIndex = Math.min(Math.max(currentIndex + direction, 0), lastIndex); // Target index: Adds or subtracts from the current index

    marquee.scrollTo({ left: targetIndex * step }); // Scroll to the target item
}

// Disable buttons when first or last item shown
// Previous: enabled when index is greater than 1/2
// Next: enabled when position is less than the midpoint between the penultimate and final positions
function updateButtons() {
    const { step, lastIndex } = measure();
    const ultimatePosition = marquee.scrollWidth - marquee.clientWidth;
    const penultimatePosition = (lastIndex - 1) * step;

    previous.setAttribute('aria-disabled', marquee.scrollLeft <= step / 2); // First item is shown, disable previous
    next.setAttribute('aria-disabled', marquee.scrollLeft >= (penultimatePosition + ultimatePosition) / 2); // Last item is shown, disable next
}

// Update buttons on marquee scroll
// Once scrolling settles, return to reading the true position
marquee.addEventListener('scroll', () => {
    updateButtons();
    clearTimeout(settleTimer);
    settleTimer = setTimeout(() => { targetIndex = null; }, 150);
});

window.addEventListener('resize', updateButtons); // Update on resize
updateButtons(); // Update on start

previous.addEventListener('click', () => scrollByItem(-1)); // Scroll left once on previous press
next.addEventListener('click', () => scrollByItem(1)); // Scroll right once on next press