
// Get HTML elements

const gift = document.getElementById("mystery-gift");
const message = document.getElementById("secret-message");
const secretContent = document.getElementById("secret-content");

// Track clicks

let clicks = 0;

// Mysterious dialogue

const messages = [
    "Open it?",
    "You sure?",
    "Wow, kinda greedy, huh?",
    "Pretty messed up honestly. What if it belongs to someone else?",
    "Do you ever think about anyone but yourself?",
    "Jesus christ man, look at yourself.",
    "Piggy want present slop, oink oink."
    "Well, whatever, here you go I guess. ♡"
];

// Listen for clicks

gift.addEventListener("click", () => {

    clicks++;

    if (clicks <= messages.length) {
        message.textContent = messages[clicks - 1];
    }

    // Unlock secret

    if (clicks === 5) {

        gift.textContent = "💌";

        secretContent.hidden = false;

    }

    // Dialogue after opening the gift

    if (clicks > 5) {
        message.textContent =
            "I hope you're excited for... Nothing!";
    }

});
