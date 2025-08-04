"use strict";

let goldenNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;

document.querySelector(".check").addEventListener("click", function () {
  const guess = Number(document.querySelector(".guess").value);
  console.log(guess, typeof guess);

  //When there is no input
  if (!guess) {
    document.querySelector(".message").textContent = "⛔ No Number";

    //When the guess is correct
  } else if (guess === goldenNumber) {
    document.querySelector(".message").textContent = "🥳 You Win !";
    document.querySelector(".number").textContent = goldenNumber;

    document.querySelector("body").style.backgroundColor = "#60b347";
    document.querySelector(".number").style.width = "30rem";

    if (score > highscore) {
      highscore = score;
      document.querySelector(".highscore").textContent = highscore;
    }

    //When the guess is different
  } else if (guess !== goldenNumber) {
    if (score > 1) {
      document.querySelector(".message").textContent =
        guess > goldenNumber ? "📉 Lower" : "📈 Higher";
      score--;
      document.querySelector(".score").textContent = score;
    } else {
      document.querySelector(".message").textContent = "💥 You Lose!";
      document.querySelector(".score").textContent = 0;
    }
  }
});

document.querySelector(".again").addEventListener("click", function () {
  goldenNumber = Math.trunc(Math.random() * 20) + 1;

  document.querySelector(".score").textContent = 20;
  document.querySelector(".number").textContent = "?";
  document.querySelector(".message").textContent = "Start Guessing...";
  document.querySelector(".guess").value = "";

  document.querySelector("body").style.backgroundColor = "#222";
  document.querySelector(".number").style.width = "15rem";
});

document.querySelector(".guess").addEventListener("focus", function () {
  document.querySelector(".guess").select();
});
