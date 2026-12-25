const heading = document.querySelector('.fx-reveal');
const words = heading.textContent.split(' ');
let index = 0;

heading.setAttribute('aria-label', heading.textContent); // Screen readers keep the text

// Map each word for heading children
const headingChildren = words.flatMap((word) => {

    // Create span for each word
    const wordSpan = document.createElement('span');
    wordSpan.className = 'reveal-word';
    wordSpan.setAttribute('aria-hidden', 'true');

    // Iterate through letters
    for (const letter of word) {

        // Create span for each letter
        const span = document.createElement('span');
        span.className = 'reveal-letter';
        span.textContent = letter;

        // Set the CSS index property
        span.style.setProperty('--i', index++);

        // Add the letter to this word span
        wordSpan.append(span);

    }

    return [wordSpan, ' '];

});

// Populate the heading with the word spans
heading.replaceChildren(...headingChildren);
