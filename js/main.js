const button = document.getElementById("button");
const whiteLamp = document.querySelector(".d-none");
const yellowLamp = document.querySelector(".d-block");
console.log(whiteLamp);
button.addEventListener("click", function () {
  if (whiteLamp.classList == "d-none") {
    whiteLamp.classList.remove("d-none");
    whiteLamp.classList.add("d-block");
    yellowLamp.classList.remove("d-block");
    yellowLamp.classList.add("d-none");
    button.innerHTML = "Spegni";
  } else {
    whiteLamp.classList.add("d-none");
    whiteLamp.classList.remove("d-block");
    yellowLamp.classList.add("d-block");
    yellowLamp.classList.remove("d-none");
    button.innerHTML = "Accendi";
  }
});
