const root = document.querySelector(':root');
let n = 2;
const N = n;

const KEY_HANDLERS = {
    KeyE: () => {
        root.style.setProperty('--d', `${n}px`);
        n = N-n;
    },
};

document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea')) return;
    const handler = KEY_HANDLERS[e.code];
    if (handler) {handler();}
});

/* ------------------------- */

// const MAX_DPR = 2;
// const DOT_LEVELS = 6;
// const DOT_SPACING = 24;
// const DOT_SIZE = 1 / 10;
// const NOISE_SCALE = 1 / 1200;
// const ANIM_SPEED = 1 / 10_000;
//
// const DOT_COLOR = "#E5E8ED";
// const cv = document.getElementById('cv');
// const ctx = cv.getContext('2d');
//
// let width = 0, height = 0, lastTime = 0;
//
// function resize() {
//
//     // Get the screen size, in CSS pixels.
//     const rect = cv.getBoundingClientRect();
//     width = rect.width;
//     height = rect.height;
//
//     // Set the canvas size to the screen size, in real pixels.
//     const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
//     cv.width = Math.round(width * dpr);
//     cv.height = Math.round(height * dpr);
//
//     // Set the context in terms of CSS pixels.
//     ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
//     ctx.fillStyle = DOT_COLOR;
//
// }
//
// function drawFrame(elapsed) {
//     if(!width || !height) return;
//
//     // Calculate the z, based on time.
//     lastTime = elapsed;
//     const z = elapsed * ANIM_SPEED;
//
//     // Clear the canvas and begin drawing.
//     ctx.clearRect(0,0, width, height);
//     ctx.beginPath();
//
//     // Iterate through values on the x-axis, incrementing by the spacing.
//     for (let x = 0; x < width + DOT_SPACING; x += DOT_SPACING) {
//
//         // Iterate through values on the y-axis, incrementing by the spacing.
//         for (let y = 0; y < height + DOT_SPACING; y += DOT_SPACING) {
//
//             // Calculate the Perlin noise value for the x, y, and z.
//             let value = Math.abs(noise.simplex3(x * NOISE_SCALE, y * NOISE_SCALE, z));
//
//             // Reduce Perlin noise values as they near the center of the screen.
//             const fx = Math.max(0, 4 * x * (width - x) / (width * width));
//             const fy = Math.max(0, 4 * y * (height - y) / (height * height));
//             value *= 1 - fx * fy;
//
//             // Calculate the radius by discretizing the Perlin value and multiplying by the spacing and dot size.
//             const r = Math.floor(value*DOT_LEVELS) * (DOT_SPACING * DOT_SIZE);
//             if (r===0) continue;
//
//             // Create the circle at the (x, y) position with the calculated radius.
//             ctx.moveTo(x + r, y);
//             ctx.arc(x, y, r, 0, 2 * Math.PI);
//         }
//
//     }
//
//     // Draw the circles.
//     ctx.fill();
// }
//
// // On resize and start, update the canvas and redraw.
// new ResizeObserver(() => {
//     resize();
//     drawFrame(lastTime);
// }).observe(cv);
//
// // Redraw every frame.
// let start;
// function step(timestamp) {
//     if (start === undefined) start = timestamp;
//     const elapsed = timestamp - start;
//
//     drawFrame(elapsed);
//     requestAnimationFrame(step);
// }
//
// // Set the seed of the Perlin noise.
// noise.seed(Math.random());
//
// // Only draw one frame for reduced motion users; otherwise, begin the animation.
// if(matchMedia('(prefers-reduced-motion: reduce)').matches)
//     lastTime = Math.random() * 1000;
// else
//     requestAnimationFrame(step);
