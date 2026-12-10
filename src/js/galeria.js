// Carrusel de la galería: flechas, puntos y cambio automático
const carrusel = document.querySelector('[data-role="galeria-carrusel"]');

if (carrusel) {
    const slides = carrusel.querySelectorAll('.carrusel-slide');
    const puntos = carrusel.querySelectorAll('.carrusel-punto');
    let actual = 0;

    const mostrar = (indice) => {
        actual = (indice + slides.length) % slides.length;
        slides.forEach((slide, i) => slide.classList.toggle('activo', i === actual));
        puntos.forEach((punto, i) => punto.classList.toggle('activo', i === actual));
    };

    carrusel.querySelector('.anterior').addEventListener('click', () => mostrar(actual - 1));
    carrusel.querySelector('.siguiente').addEventListener('click', () => mostrar(actual + 1));
    puntos.forEach((punto, i) => punto.addEventListener('click', () => mostrar(i)));

    setInterval(() => mostrar(actual + 1), 5000);
}
