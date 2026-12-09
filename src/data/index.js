import indexPageData from './pages/indexPages.js';
import sucursalPageData from './pages/sucursalPage.js';
import contactenosPageData from './pages/contactenosPage.js';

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

export default function getPageContext() {
    return {
        ...getAllPageContext(),
        ...indexPageData,
        ...sucursalPageData,
        ...contactenosPageData
    };
}
