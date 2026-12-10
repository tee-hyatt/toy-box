
// Temporary surprise content
const surprises = [
    "♡",
    "✧",
    "You found a little secret!",
    "୨୧",
    "Have a lovely day!",
    "☆",
    "You found a bunny! 🐇"
];

// Get the HTML elements
const content = document.getElementById("surprise-content");
const button = document.getElementById("surprise-button");

// Remember the previous surprise
const previous = Number(
    sessionStorage.getItem("lastSurprise") ?? -1
);

// Select a random surprise
let randomIndex;

do {
    randomIndex = Math.floor(
        Math.random() * surprises.length
    );
} while (
    randomIndex === previous && surprises.length > 1
);

// Display content after the first button press
if (previous !== -1) {
    content.textContent = surprises[randomIndex];

    sessionStorage.setItem(
        "lastSurprise",
        randomIndex
    );
}

// Refresh the page when the button is clicked
button.addEventListener("click", function () {

    if (previous === -1) {
        sessionStorage.setItem("lastSurprise", randomIndex);
    }

    window.location.reload();

});
