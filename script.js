let currentPage = 0;
const pages = document.querySelectorAll(".page");
const prevBtn = document.getElementById("prevBtn");

/* SONIDO */
const pageSound = new Audio("page.mp3");
pageSound.volume = 0.25;

function playPageSound() {
    pageSound.currentTime = 0;
    pageSound.play();
}

/* MOSTRAR PÁGINA */
function showPage(index, direction = "next") {
    pages.forEach(page => {
        page.classList.remove("active", "slide-left", "slide-right");
    });

    const page = pages[index];
    page.classList.add("active");
    page.classList.add(direction === "next" ? "slide-right" : "slide-left");

    prevBtn.style.visibility = index === 0 ? "hidden" : "visible";
}

/* NAVEGACIÓN */
function nextPage() {
    if (currentPage < pages.length - 1) {
        currentPage++;
        playPageSound();
        showPage(currentPage, "next");
    }
}

function prevPage() {
    if (currentPage > 0) {
        currentPage--;
        playPageSound();
        showPage(currentPage, "prev");
    }
}

/* CONTADOR */
const fechaInicio = new Date("2025-07-22");
function actualizarContador() {
    const hoy = new Date();
    const dias = Math.floor((hoy - fechaInicio) / (1000 * 60 * 60 * 24));
    const contador = document.getElementById("contador");
    if (contador) contador.textContent = `${dias} días juntos 💖`;
}
actualizarContador();

/* 🔒 PRIVADO */
const contenidoPrivado = document.getElementById("contenido-privado");
if (contenidoPrivado) contenidoPrivado.style.display = "none";

function checkPassword() {
    const pass = document.getElementById("password").value;
    if (pass === "NANIEMI") {
        document.getElementById("login").style.display = "none";
        contenidoPrivado.style.display = "block";
    } else {
        alert("Contraseña incorrecta");
    }
}

/* VIDEO FADE */
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("video-visible");
        }
    });
});

document.querySelectorAll("video").forEach(v => observer.observe(v));

/* INICIO */
showPage(currentPage);
