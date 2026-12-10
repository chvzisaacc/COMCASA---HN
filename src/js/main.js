import "./contactenos.js";

console.log("COMCASA HN cargado");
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
