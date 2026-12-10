
// Dialogue for each character

const dialogue = {
    1: [
        "Oh! Hello there.",
        "What are you looking at?",
        "Have you explored the whole website yet?",
        "There might be something hidden here..."
    ],

    2: [
        "Welcome to the toybox!",
        "I hope you like it here.",
        "Have you seen the art gallery?",
        "Come visit again soon! ♡"
    ],

    3: [
        "♪ ♫ ♪",
        "I'm in charge of the music.",
        "Do you have a favorite song?",
        "La la la..."
    ],

    4: [
        "...",
        "What do you want?",
        "Why are you still clicking me?",
        "Don't you have somewhere to be?",
        "You're quite persistent.",
        "Fine.",
        "There is something I could show you.",
        "But you can't tell anyone.",
        "Promise?",
        "Follow me."
    ]
};

// Track how many times each character is clicked

const clickCounts = {
    1: 0,
    2: 0,
    3: 0,
    4: 0
};

const characters = document.querySelectorAll(".character");
const bubble = document.getElementById("speech-bubble");

let bubbleTimer;

// Listen for character clicks

characters.forEach(character => {

    character.addEventListener("click", () => {

        const id = character.dataset.character;
        const lines = dialogue[id];

        const index = clickCounts[id] % lines.length;

        bubble.textContent = lines[index];
        bubble.style.display = "block";

        clickCounts[id]++;

        clearTimeout(bubbleTimer);

        // Unlock the secret room after 10 clicks

        if (id === "4" && clickCounts[id] === 10) {

            setTimeout(() => {
                window.location.href = "secrets/secret-room.html";
            }, 1500);

            return;
        }

        // Hide the speech bubble after 5 seconds

        bubbleTimer = setTimeout(() => {
            bubble.style.display = "none";
        }, 5000);

    });

});
