let img = document.getElementById("bigphone");
let container = document.querySelector(".container");

function changeColor(src) {
    img.src= src;

}
function background(color, btn){
    container.style.background = color;
}

