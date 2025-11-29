const API_KEY = "DEMO_KEY";
const URL = "https://api.nasa.gov/planetary/apod";

const titulo = document.getElementById("titulo");
const fecha = document.getElementById("fecha");
const parteImagen = document.getElementById("parteImagen");
const explicacion = document.getElementById("explicacion");
const botonFavoritos = document.getElementById("botonFavoritos");
const listaFavoritos = document.getElementById("lista");


window.onload = () => {
    cargarAPOD();
    mostrarFavoritos();
};

function cargarAPOD(date = "") {
    let endpoint = `${URL}?api_key=${API_KEY}`;
    if (date) endpoint += `&date=${date}`;

    fetch(endpoint)
        .then(res => res.json())
        .then(data => {
            console.log("DATA:", data);
            mostrarAPOD(data);
        })
        .catch(err => {
            parteImagen.innerHTML = "<p>Error al cargar la imagen.</p>";
            console.log(err);
        });
}

function mostrarAPOD(data) {
    titulo.textContent = data.title || "Sin título";
    fecha.textContent = data.date || "Fecha desconocida";
    explicacion.textContent = data.explanation || "Sin explicación disponible";

    parteImagen.innerHTML = "";

    if (data.media_type === "image") {
        parteImagen.innerHTML = `<img src="${data.url}" style="max-width:100%; border-radius:10px;">`;
    } else if (data.media_type === "video") {
        parteImagen.innerHTML = `<iframe src="${data.url}" width="560" height="315"></iframe>`;
    } else {
        parteImagen.innerHTML = "<p>Contenido no disponible.</p>";
    }


    botonFavoritos.onclick = () => guardarFavorito(data);
}

function buscarImagen() {
    const date = document.getElementById("selectorFecha").value;

    if (!date) return alert("Selecciona una fecha.");

    const hoy = new Date().toISOString().split("T")[0];
    if (date > hoy) return alert("No existen imágenes futuras.");

    cargarAPOD(date);
}

function guardarFavorito(data) {
    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    if (favoritos.some(item => item.date === data.date)) {
        alert("Esta APOD ya está en favoritos.");
        return;
    }

    favoritos.push({ title: data.title, date: data.date });
    localStorage.setItem("favoritos", JSON.stringify(favoritos));

    mostrarFavoritos();
}

