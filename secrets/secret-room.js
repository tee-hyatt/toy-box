
// Get HTML elements

const gift = document.getElementById("mystery-gift");
const message = document.getElementById("secret-message");
const secretContent = document.getElementById("secret-content");

// Track clicks

let clicks = 0;

// Mysterious dialogue

const messages = [
    "Oh? You want to open it?",
    "Are you sure?",
    "You're quite curious, aren't you?",
    "Alright... just don't tell anyone.",
    "It's yours now. ♡"
];

// Listen for clicks

gift.addEventListener("click", () => {

    clicks++;

    if (clicks <= messages.length) {
        message.textContent = messages[clicks - 1];
    }

    // Unlock secret content

    if (clicks === 5) {

        gift.textContent = "💌";

        secretContent.hidden = false;

    }

    // Dialogue after opening the gift

    if (clicks > 5) {
        message.textContent =
            "There's nothing else inside... or is there?";
    }

});
