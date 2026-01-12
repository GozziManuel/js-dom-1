const button = document.getElementById("button");
const whiteLamp = document.querySelector(".d-none");
const yellowLamp = document.querySelector(".d-block");
console.log(whiteLamp);
button.addEventListener("click", function () {
  whiteLamp.classList.remove("d-none");
  whiteLamp.classList.add("d-block");
});
