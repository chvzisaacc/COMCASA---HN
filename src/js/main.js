import "./contactenos.js";

console.log("COMCASA HN cargado");

const botonMenu = document.querySelector(".menu-hamburguesa");
const navegacion = document.querySelector(".navegacion-principal");

if (botonMenu && navegacion) {
    botonMenu.addEventListener("click", () => {
        const abierto = navegacion.classList.toggle("abierto");
        botonMenu.classList.toggle("abierto", abierto);
        botonMenu.setAttribute("aria-expanded", abierto ? "true" : "false");
        botonMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });

    navegacion.querySelectorAll("a").forEach((enlace) => {
        enlace.addEventListener("click", () => {
            navegacion.classList.remove("abierto");
            botonMenu.classList.remove("abierto");
            botonMenu.setAttribute("aria-expanded", "false");
            botonMenu.setAttribute("aria-label", "Abrir menú");
        });
    });
}
import './galeria.js';
import './catalogo.js';

const cards = document.querySelectorAll(".page-blog .card");

if (cards.length) {
    const input = document.getElementById("blog-q");
    const chips = document.querySelectorAll(".page-blog .chip");
    const counter = document.getElementById("blog-count");
    let category = "all";

    const apply = () => {
        const q = input.value.trim().toLowerCase();
        let visible = 0;
        cards.forEach((card) => {
            const okCat = category === "all" || card.dataset.category === category;
            const okText = !q || card.textContent.toLowerCase().includes(q);
            card.hidden = !(okCat && okText);
            if (!card.hidden) visible++;
        });
        counter.textContent = visible;
    };

    chips.forEach((chip) =>
        chip.addEventListener("click", () => {
            chips.forEach((c) => c.setAttribute("aria-pressed", "false"));
            chip.setAttribute("aria-pressed", "true");
            category = chip.dataset.filter;
            apply();
        })
    );
    input.addEventListener("input", apply);
}
