// PET STATS
let hunger = 50;
let happiness = 50;

// PET ELEMENTS
const petFace = document.getElementById("petFace");
const petMessage = document.getElementById("petMessage");
const hungerDisplay = document.getElementById("hunger");
const happinessDisplay = document.getElementById("happiness");

function clamp(value) {
    return Math.max(0, Math.min(100, value));
}

function animatePet() {
    petFace.classList.remove("hop");
    void petFace.offsetWidth;
    petFace.classList.add("hop");
}

// UPDATE THE GAME DISPLAY
function updatePet() {
    hunger = clamp(hunger);
    happiness = clamp(happiness);

    hungerDisplay.textContent = hunger;
    happinessDisplay.textContent = happiness;
}

// FEED YOUR PET
function feedPet() {
    hunger += 10;
    petFace.textContent = "(ᵔᴥᵔ)";
    petMessage.textContent = "Yum! That was delicious!";
    animatePet();
    updatePet();
}

// PLAY WITH YOUR PET
function playPet() {
    hunger += 5;
    happiness += 10;
    petFace.textContent = "(✧ω✧)";
    petMessage.textContent = "Wheee! Let's go again!";
    animatePet();
    updatePet();
}

// GIVE YOUR PET LOVE
function lovePet() {
    happiness += 10;
    petFace.textContent = "(♥ω♥)";
    petMessage.textContent = "You're the best friend!";
    animatePet();
    updatePet();
}

// CONNECT BUTTONS TO FUNCTIONS
document.getElementById("feedBtn").addEventListener("click", feedPet);
document.getElementById("playBtn").addEventListener("click", playPet);
document.getElementById("loveBtn").addEventListener("click", lovePet);

// DECREASE FOOD AND LOVE OVER TIME
setInterval(function () {
    hunger -= 1;

    if (hunger < 30) {
        happiness -= 1;
    }

    updatePet();
}, 1000);

// START THE GAME
updatePet();
