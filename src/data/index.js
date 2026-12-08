import indexPageData from './pages/indexPages.js';
import blogData from './pages/blog.js';
import preguntasData from './pages/preguntas.js';

export const getData = (page) => {
    let contextData = {};
    switch (page) {
        case "/index.html":
        case "/blog.html":
            contextData = { ...contextData, ...blogData };
            break;
        case "/preguntas.html":
            contextData = { ...contextData, ...preguntasData };
            break;
        default:
            contextData = { ...contextData, ...indexPageData };
            break;
    }
    return { ...contextData, ...getAllPageContext() };
};

function getAllPageContext() {
    return {
        siteName: "COMCASA HN",
        navLinks: [
            { href: "index.html", label: "Inicio" },
            { href: "acerca-de-nosotros.html", label: "Acerca de nosotros" },
            { href: "catalogo.html", label: "Catálogo" },
            { href: "ofertas.html", label: "Ofertas" },
            { href: "como-comprar.html", label: "Cómo comprar" },
            { href: "galeria.html", label: "Galería de imágenes" },
            { href: "blog.html", label: "Blog" },
            { href: "preguntas.html", label: "Preguntas frecuentes" },
            { href: "sucursal.html", label: "Sucursal" },
            { href: "contactenos.html", label: "Contáctenos" }
        ]
    };
}

export default getData;
