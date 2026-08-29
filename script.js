const GoodButton = document.getElementById("Good");
const BadButton = document.getElementById("Bad");
const hint = document.getElementById("hint");

// When Good is clicked
GoodButton.addEventListener("click", function() {
    hint.textContent = "pta si minu pen yaka please NO Banana eating !  🤣🤩"
});

// Make the Bad button move away
BadButton.addEventListener("mouseover", function() {
    const maxX = window.innerWidth - BadButton.offsetWidth - 20;
    const maxY = window.innerHeight - BadButton.offsetHeight - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    BadButton.style.position = "fixed";
    BadButton.style.left = randomX + "px";
    BadButton.style.top = randomY + "px";
});