const characters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ?!@#$%^&*()/\\'
const delay = 20;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function prepareScramble(elem) {

    // Remember the original text and element
    const text = elem.textContent;
    const original = [...elem.childNodes];
    let timer;

    // On hover, begin scramble animation
    elem.addEventListener('mouseenter', () => {
        if(reducedMotion.matches) return; // Don't animate for reduced motion users
        clearInterval(timer); // Clear timer for fresh start
        let i = 0;

        timer = setInterval(() => {

            // If effect finishes, reset element to original state
            if(i === text.length) {
                clearInterval(timer);
                elem.replaceChildren(...original);
                return;
            }

            // Get the original text up until the index, and generate scrambled letters past that point
            const before = text.slice(0, i);
            const after = text.slice(i).replace(/[a-zA-Z/]/g, () => {
                return characters[Math.floor(Math.random()*characters.length)];
            });

            // Set the element's text
            elem.textContent = `${before}${after}`;
            i++; // Next index

        }, delay);

    });

}

document.querySelectorAll('.fx-scramble').forEach(prepareScramble);
