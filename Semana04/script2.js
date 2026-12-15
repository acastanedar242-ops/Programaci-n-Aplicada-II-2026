let titulo = document.querySelector("h1");
let parrafo = document.querySelector("#parrafo");

console.log(titulo);
console.log(parrafo);
console.log(titulo.textContent);

function saludar() {
    alert("Hola UNC");
}

let botonSaludar = document.getElementById("btnSaludo");
console.log(btnSaludar);
//botonSaludar.addEventListener("click", saludar);                     otra forma de llamar a la función
botonsaludar.onclick = () => {
    alert("Hola Sistemas");
}

