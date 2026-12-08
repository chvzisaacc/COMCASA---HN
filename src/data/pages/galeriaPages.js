// Columnas (mismo sistema que grid.less del ejemplo)
const ancho_8 = "col-12 col-m-6 col-l-8";
const ancho_6 = "col-12 col-m-6 col-l-6";
const ancho_4 = "col-12 col-m-6 col-l-4";
const ancho_3 = "col-12 col-m-6 col-l-3";

const galeriaPageData = {
    galeria_titulo: "Galería de proyectos",
    galeria_descripcion: "Piedra 100% natural para enchape, muros, paredes y pisos. Cortes a medida.",

    carrusel_titulo: "Proyectos terminados",
    carrusel_descripcion: "Casas y espacios que ya lucen nuestra piedra.",
    galeriaCarrusel: [
        {
            "img": "./src/images/galeria-proyectos-1.jpg",
            "img_alt": "Entrada de casa con arco y paredes de piedra irregular junto a una puerta de madera",
            "titulo": "Entrada principal",
            "descripcion": "Piedra irregular",
        },
        {
            "img": "./src/images/galeria-proyectos-2.jpg",
            "img_alt": "Terraza con piscina y pared enchapada iluminada de noche",
            "titulo": "Terraza con piscina",
            "descripcion": "Enchape en exteriores",
        },
        {
            "img": "./src/images/galeria-proyectos-3.jpg",
            "img_alt": "Pared de sala enchapada con piedra oscura detrás de un televisor",
            "titulo": "Pared de sala",
            "descripcion": "Enchape en interiores",
        },
        {
            "img": "./src/images/galeria-proyectos-4.jpg",
            "img_alt": "Fachada de casa de dos pisos con columna enchapada en piedra",
            "titulo": "Fachada moderna",
            "descripcion": "Columna enchapada",
        },
        {
            "img": "./src/images/galeria-proyectos-5.jpg",
            "img_alt": "Fila de casas con detalles de piedra natural en la fachada",
            "titulo": "Proyecto residencial",
            "descripcion": "Detalles en fachada",
        },
        {
            "img": "./src/images/galeria-proyectos-6.jpg",
            "img_alt": "Pared de entrada enchapada con piezas pequeñas de piedra entre dos ventanas",
            "titulo": "Pared de entrada",
            "descripcion": "Mosaico de piedra",
        },
        {
            "img": "./src/images/galeria-proyectos-7.jpg",
            "img_alt": "Muro de piedra irregular gris junto a una planta",
            "titulo": "Muro de piedra irregular",
            "descripcion": "Piedra laja",
        },
        {
            "img": "./src/images/galeria-proyectos-8.jpg",
            "img_alt": "Barra baja enchapada con piedra natural bajo una ventana",
            "titulo": "Barra enchapada",
            "descripcion": "Enchape en interiores",
        }
    ],

    galeriaSecciones: [
        {
            seccion_titulo: "Enchape de paredes y fachadas",
            seccion_descripcion: "Piedra natural que no se pinta ni se repella.",
            imagenes: [
                {
                    "img": "./src/images/galeria-enchape-1.jpg",
                    "img_alt": "Pared enchapada con piedra natural en tonos crema, rosa y dorado",
                    "titulo": "Enchape rústico",
                    "descripcion": "Textura natural",
                    "columnas": ancho_8,
                    "tamano": "grande",
                },
                {
                    "img": "./src/images/galeria-enchape-2.jpg",
                    "img_alt": "Esquina de una casa en construcción enchapada con piedra natural",
                    "titulo": "Enchape en esquinas",
                    "descripcion": "Obra en proceso",
                    "columnas": ancho_4,
                    "tamano": "grande",
                },
                {
                    "img": "./src/images/galeria-enchape-3.jpg",
                    "img_alt": "Patio con piscina y paredes enchapadas con piedra natural",
                    "titulo": "Patio con piscina",
                    "descripcion": "Enchape en exteriores",
                    "columnas": ancho_6,
                    "tamano": "",
                },
                {
                    "img": "./src/images/galeria-enchape-4.jpg",
                    "img_alt": "Pared interior enchapada con piedra junto a una escalera de madera",
                    "titulo": "Pared de escalera",
                    "descripcion": "Enchape en interiores",
                    "columnas": ancho_6,
                    "tamano": "",
                }
            ]
        },
        {
            seccion_titulo: "Muros y bloques",
            seccion_descripcion: "Muros perimetrales y paredes levantadas con bloque de piedra.",
            imagenes: [
                {
                    "img": "./src/images/galeria-muros-3.jpg",
                    "img_alt": "Muro de piedra laja gris y dorada en un jardín",
                    "titulo": "Muro de piedra laja",
                    "descripcion": "",
                    "columnas": ancho_6,
                    "tamano": "grande",
                },
                {
                    "img": "./src/images/galeria-muros-4.jpg",
                    "img_alt": "Bloques de piedra natural apilados listos para entrega",
                    "titulo": "Bloques listos",
                    "descripcion": "Cortados a medida",
                    "columnas": ancho_6,
                    "tamano": "grande",
                },
                {
                    "img": "./src/images/galeria-muros-1.jpg",
                    "img_alt": "Trabajadores levantando paredes con bloque de piedra natural",
                    "titulo": "Construcción con bloque",
                    "descripcion": "Obra en proceso",
                    "columnas": ancho_8,
                    "tamano": "",
                },
                {
                    "img": "./src/images/galeria-muros-2.jpg",
                    "img_alt": "Muro perimetral de bloques de piedra con vetas rojizas",
                    "titulo": "Muro perimetral",
                    "descripcion": "",
                    "columnas": ancho_4,
                    "tamano": "",
                }
            ]
        },
        {
            seccion_titulo: "Pisos y mosaicos",
            seccion_descripcion: "Losas y mosaicos para patios, corredores y terrazas.",
            imagenes: [
                {
                    "img": "./src/images/galeria-pisos-2.jpg",
                    "img_alt": "Patio con piso de piedra natural en varios tonos y juego de comedor",
                    "titulo": "Piso de patio",
                    "descripcion": "Tonos combinados",
                    "columnas": ancho_6,
                    "tamano": "grande",
                },
                {
                    "img": "./src/images/galeria-pisos-3.jpg",
                    "img_alt": "Mosaico de piedra natural en patrón de espiga",
                    "titulo": "Mosaico en espiga",
                    "descripcion": "",
                    "columnas": ancho_3,
                    "tamano": "grande",
                },
                {
                    "img": "./src/images/galeria-pisos-4.jpg",
                    "img_alt": "Pieza de mosaico en espiga sobre una mesa de trabajo",
                    "titulo": "Pieza de mosaico",
                    "descripcion": "Hecho en nuestro taller",
                    "columnas": ancho_3,
                    "tamano": "grande",
                }
            ]
        },
        {
            seccion_titulo: "Nuestros productos",
            seccion_descripcion: "Algunas de las piezas que fabricamos.",
            imagenes: [
                {
                    "img": "./src/images/galeria-productos-4.jpg",
                    "img_alt": "Placas de piedra natural con vetas rojizas y grises de diferentes tamaños",
                    "titulo": "Placas veteadas",
                    "descripcion": "Cortes a medida",
                    "columnas": ancho_8,
                    "tamano": "grande",
                },
                {
                    "img": "./src/images/galeria-productos-3.jpg",
                    "img_alt": "Lavamanos tallados en piedra natural",
                    "titulo": "Lavamanos de piedra",
                    "descripcion": "",
                    "columnas": ancho_4,
                    "tamano": "grande",
                },
                {
                    "img": "./src/images/galeria-productos-1.jpg",
                    "img_alt": "Losas cuadradas de piedra natural apiladas",
                    "titulo": "Losas para piso",
                    "descripcion": "",
                    "columnas": ancho_6,
                    "tamano": "",
                },
                {
                    "img": "./src/images/galeria-productos-2.jpg",
                    "img_alt": "Piezas de enchape de piedra natural sobre una tarima",
                    "titulo": "Piezas de enchape",
                    "descripcion": "",
                    "columnas": ancho_6,
                    "tamano": "",
                }
            ]
        },
        {
            seccion_titulo: "Taller y cantera",
            seccion_descripcion: "De la montaña a tu proyecto.",
            imagenes: [
                {
                    "img": "./src/images/galeria-taller-1.jpg",
                    "img_alt": "Pared de roca natural en la cantera",
                    "titulo": "La cantera",
                    "descripcion": "",
                    "columnas": ancho_4,
                    "tamano": "grande",
                },
                {
                    "img": "./src/images/galeria-taller-4.jpg",
                    "img_alt": "Losas gruesas de piedra natural apiladas en el taller",
                    "titulo": "Losas en el taller",
                    "descripcion": "",
                    "columnas": ancho_8,
                    "tamano": "grande",
                },
                {
                    "img": "./src/images/galeria-taller-2.jpg",
                    "img_alt": "Piedra en bruto recién extraída en el taller",
                    "titulo": "Piedra en bruto",
                    "descripcion": "",
                    "columnas": ancho_6,
                    "tamano": "",
                },
                {
                    "img": "./src/images/galeria-taller-3.jpg",
                    "img_alt": "Bloque de piedra recién cortado junto a la máquina de corte",
                    "titulo": "Corte de bloques",
                    "descripcion": "",
                    "columnas": ancho_6,
                    "tamano": "",
                }
            ]
        }
    ]
}

export default galeriaPageData;
