

const keyEl = document.getElementById("key");
const newGameBtn = document.getElementById("newGame");

const keys = ["a", "s", "d", "f", "g", "h", "j", "k", "l", "q"];

let currentKeyIndex = 0;

function startGame() {
  currentKeyIndex = Math.floor(Math.random() * keys.length);
  keyEl.textContent = keys[currentKeyIndex];
}

document.addEventListener("keydown", (e) => {
  if (e.key === keys[currentKeyIndex]) {
    PNotify.success({ text: "Правильно!" });
    startGame();
  } else {
    PNotify.error({ text: "Неправильна клавіша!" });
  }
});

document.addEventListener("keypress", (e) => e.preventDefault());

newGameBtn.addEventListener("click", startGame);

startGame();
