var img1 = document.querySelector(".img1");
var img2 = document.querySelector(".img2");
var heading = document.querySelector("h1");

function roll() {
  var random1 = Math.floor(Math.random() * 6) + 1;
  var random2 = Math.floor(Math.random() * 6) + 1;

  img1.setAttribute("src", "images/dice" + random1 + ".png");
  img2.setAttribute("src", "images/dice" + random2 + ".png");

  if (random1 < random2) {
    heading.innerHTML = "Player 2 wins";
  } else if (random1 === random2) {
    heading.innerHTML = "Draw";
  } else {
    heading.innerHTML = "Player 1 wins";
  }
}