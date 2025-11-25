// ===============================
// 3.1 VARIABLES Y TIPOS DE DATOS
// ===============================

// String
let nombreMascota = "Rocky";

// Number
let edadMascota = 3;

// Boolean
let esCariñosa = true;

console.log("Nombre:", nombreMascota);
console.log("Edad:", edadMascota);
console.log("Es cariñosa:", esCariñosa);

// ===============================
// 3.2 OPERADORES Y EXPRESIONES
// ===============================

let edadHumana = edadMascota * 7;
let mensajeEdad = nombreMascota + " tendría " + edadHumana + " años humanos.";

console.log(mensajeEdad);

// ===============================
// 3.3 CONDICIONALES Y CICLOS
// ===============================

const tipo = document.getElementById("tipo");

tipo.addEventListener("change", function () {

    let seleccion = tipo.value;

    if (seleccion === "perro") {
        console.log("Elegiste un perro 🐶");
    } else if (seleccion === "gato") {
        console.log("Elegiste un gato 🐱");
    } else {
        console.log("Elegiste un loro 🦜");
    }

    const mascotas = ["perro", "gato", "loro"];
    console.log("Listado de mascotas:");

    for (let i = 0; i < mascotas.length; i++) {
        console.log(" - " + mascotas[i]);
    }
}); // ← ESTA LLAVE FALTABA

// ===============================
// 3.4 FUNCIONES Y EVENTOS
// ===============================

function mensajeFinal() {
    alert("¡Gracias por compartir información sobre tu mascota! 🐾");
}

const formulario = document.getElementById("formMascota");

formulario.addEventListener("submit", function(event){
    event.preventDefault();
    mensajeFinal();
});

// ===============================
// 3.5 MANIPULACIÓN DEL DOM
// ===============================



// Botón para mostrar/ocultar
const intro = document.querySelector(".introduccion");
const btnToggle = document.createElement("button");

btnToggle.textContent = "Mostrar / Ocultar información";
btnToggle.style.margin = "20px";
btnToggle.style.padding = "10px";

intro.insertAdjacentElement("beforebegin", btnToggle);

btnToggle.addEventListener("click", function () {
    if (intro.style.display === "none") {
        intro.style.display = "block";
    } else {
        intro.style.display = "none";
    }
});
