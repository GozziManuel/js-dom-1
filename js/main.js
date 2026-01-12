const button = document.getElementById("button");
const whiteLamp = document.querySelector(".d-none");
console.log(whiteLamp);
button.addEventListener("click", function () {
  whiteLamp.remove(".d-none");
  whiteLamp.addEventListener(".d-block");
});
