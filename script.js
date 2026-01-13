let number  = 0;
const numberCambiar = document.querySelector("#number");
const aumentar = document.querySelector("#botonIn");
const disminuir = document.querySelector("#botonDe");
const reset = document.querySelector("#botonReset");
const error = document.querySelector("#error");

aumentar.addEventListener("click", function(event) {
    if (number < 10) {
        number = Number(numberCambiar.textContent) + 1;
        numberCambiar.textContent = number;
    } else{
        alert("Has superado de 10");
    }
});

disminuir.addEventListener("click", function(event) {
    if (number > 0) {
        number = Number(numberCambiar.textContent) - 1;
        numberCambiar.textContent = number;
    } else {
        error.textContent = "No puedes disminuirlo";
        setTimeout(function(){
            error.textContent = "";
        }, 1000)
    }
});

reset.addEventListener("click", function(event) {
    numberCambiar.textContent = 0;
    number = 0;
});