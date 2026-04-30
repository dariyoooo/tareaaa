// Loader
window.addEventListener("load", () => {
    document.getElementById("loader").style.display = "none";
});

// Cursor animado
const cursor = document.getElementById("cursor");
document.addEventListener("mousemove", e => {
    cursor.style.top = e.clientY + "px";
    cursor.style.left = e.clientX + "px";
});

// Scroll con offset
function irA(seccion){
    const el = document.getElementById(seccion);
    const y = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: y, behavior: "smooth" });
}

// Navbar
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        irA(link.getAttribute("href").replace("#",""));
    });
});

// Modo oscuro
const btn = document.getElementById("modoBtn");
btn.addEventListener("click", () => {
    document.body.classList.toggle("light");
});

// Animaciones scroll
const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if(e.isIntersecting){
            e.target.classList.add("active");
        }
    });
});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Modal
const modal = document.getElementById("modal");
const texto = document.getElementById("modalTexto");

function mostrarInfo(info){
    texto.textContent = info;
    modal.style.display = "flex";
}

document.getElementById("cerrarModal").onclick = () => {
    modal.style.display = "none";
};

// Formulario
document.getElementById("formulario").addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("estadoForm").textContent = "Enviado 👍";
});