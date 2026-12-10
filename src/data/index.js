import indexPageData from './pages/indexPages.js';
import catalogoPageData from './pages/catalogoPages.js';
import ofertasPageData from './pages/ofertasPages.js';
import comoComprarPageData from './pages/comoComprarPage.js';
import blogData from './pages/blog.js';
import preguntasData from './pages/preguntas.js';
import galeriaPageData from './pages/galeriaPages.js';
import sucursalPageData from './pages/sucursalPage.js';
import contactenosPageData from './pages/contactenosPage.js';

function getAllPageContext() {
    return {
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

function getSharedLayout(page) {
    const actual = (page || "/index.html").replace("/", "");
    return {
        header: {
            ...indexPageData.header,
            navigation: indexPageData.header.navigation.map((item) => ({
                ...item,
                active: item.url === actual
            }))
        },
        footer: indexPageData.footer
    };
}

export default function getPageContext(page) {
    let pageData;
    switch (page) {
        case "/catalogo.html":
            pageData = catalogoPageData;
            break;
        case "/ofertas.html":
            pageData = ofertasPageData;
            break;
        case "/como-comprar.html":
            pageData = comoComprarPageData;
            break;
        case "/blog.html":
            pageData = blogData;
            break;
        case "/preguntas.html":
            pageData = preguntasData;
            break;
        case "/galeria.html":
            pageData = galeriaPageData;
            break;
        case "/sucursal.html":
            pageData = sucursalPageData;
            break;
        case "/contactenos.html":
            pageData = contactenosPageData;
            break;
        case "/index.html":
        default:
            pageData = indexPageData;
            break;
    }
    return {
        ...getAllPageContext(),
        ...pageData,
        ...getSharedLayout(page)
    };
}