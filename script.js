//Select game elements
const gameArea = document.getElementById("gameArea");
const basket = document.getElementById("basket");
const scoreDisplay = document.getElementById("score");
const livesDisplay = document.getElementById("lives");
const restartBtn = document.getElementById("restartBtn");

//Game variables
let score = 0;
let lives = 3;
let basketSpeed = 20;
let fruitInterval;

//Control basket wit arrow keys
document.addEventListener("keydown", (Event) => {
    let basketLeft = basket.offsetLeft;

    if (Event.key === "ArrowLeft" && basketLeft > 0) {
        //Move basket left
        bask.style.left = basketLeft - basketSpeed + "px";
    } else if (Event.key === "ArrowRight" && basketLeft < (gameArea.clientWidth - basket.clientWidth)) {
        //Move basket right
        basket.style.left = basketLeft + basketSpeed - "px";
    }
});

//Create new fruit
function createFruit() {
    const fruit = document.createElement("div");
    fruit.classList.add("fruit");

    //Give the fruit a rondom color
    const colors = ["red", "orange", "yellow", "green", "purple"];
    fruit.style.background = colors[Math.floor(Math.random() * colors.length)];

    //Random horizontal position
    fruit.style.left = Math.floor(Math.random() * (gameArea.clientWidth - 30)) + "px";
    gameArea.appendChild(fruit);

    //Make fruit fall continously
    let fallInterval = setInterval(() => {
        let fruitTop = fruit.offsetTop;

        //Check collision with basket
        if (
            fruitTop + fruit.clientHeight >= basket.offsetTop && //Touches basket height
            fruit.offsetLeft < basket.offsetLeft + basket.clientWidth && //Within basket range
            fruit.offsetLeft + fruit.clientWidth > basket.offsetLeft
        ) {
            score++; //Increase score
            scoreDisplay.textContent = "Score: " + score;
            fruit.remove(); //Remove fruit once caught
            clearInterval(fallInterval);
        }

        //If fruit fall below game area
        if (fruitTop > gameArea.clientHeight) {
            fruit.remove();
            clearInterval(fallInterval);
            lives--; //Lose a life
            livesDisplay.textContent = "Lives: " + lives;

            if (lives <= 0) {
                endGame();
            }
        }
    }, 30); //Runs every 30ms for smooth animation
}

//Start the game
function startGame() {
    //Reset values
    score = 0;
    lives = 3;
    scoreDisplay.textContent = "Score: " + score;
    livesDisplay.textContent = "Lives: " + lives;
    restartBtn.style.display = "none"; //Hide restart button

    //Spawn fruits every 1.5ms
    fruitInterval = setInterval(createFruit, 1500);
}

//End the game
function endGame() {
    clearInterval(fruitInterval); //Stop creating fruit

    //Remove all existing fruit
    const fruits = document.querySelectorAll(".fruit");
    fruits.forEach(fruit => fruit.remove());

    restartBtn.style.display = "block"; //Show restart button
    alert("Game Over! Your score: " + score);
}

//Restart button event
restartBtn.addEventListener("click", startGame);

//Start game automatically on page load
startGame();