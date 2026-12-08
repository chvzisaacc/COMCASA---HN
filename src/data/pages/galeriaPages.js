// Columnas (mismo sistema que grid.less del ejemplo)
const ancho_12 = "col-12 col-m-12 col-l-12";
const ancho_8 = "col-12 col-m-6 col-l-8";
const ancho_6 = "col-12 col-m-6 col-l-6";
const ancho_4 = "col-12 col-m-6 col-l-4";
const ancho_3 = "col-12 col-m-6 col-l-3";

const galeriaPageData = {
    galeria_titulo: "Galería de proyectos",
    galeria_descripcion: "Piedra 100% natural para enchape, muros, paredes y pisos. Cortes a medida.",

    carrusel_titulo: "Nuestro trabajo",
    carrusel_descripcion: "Piedra natural que transforma cada espacio.",
    galeriaCarrusel: [
        {
            "img": "./src/images/galeria-carrusel-1.jpg",
            "img_alt": "Piedra laja en tonos beige y azul apilada en dos columnas",
            "titulo": "Piedra laja",
            "descripcion": "Variedad de tonos",
            "texto": "Lajas naturales en tonos cálidos y fríos para pisos, muros y fachadas.",
        },
        {
            "img": "./src/images/galeria-carrusel-2.jpg",
            "img_alt": "Piedra laja irregular en tonos rojizos y dorados apilada en capas",
            "titulo": "Laja irregular",
            "descripcion": "Pisos y caminos",
            "texto": "Piezas irregulares ideales para caminos, patios y jardines con aspecto rústico.",
        },
        {
            "img": "./src/images/galeria-carrusel-3.jpg",
            "img_alt": "Muro de piedra laja gris y dorada en un jardín",
            "titulo": "Muro de piedra laja",
            "descripcion": "Muros y jardines",
            "texto": "Muros que combinan resistencia y belleza natural para tus espacios exteriores.",
        },
        {
            "img": "./src/images/galeria-carrusel-4.jpg",
            "img_alt": "Piedra laja apilada en una esquina del patio de la empresa",
            "titulo": "Laja lista para entrega",
            "descripcion": "Cortes a medida",
            "texto": "Tenemos piedra disponible y la cortamos a la medida de tu proyecto.",
        },
        {
            "img": "./src/images/galeria-carrusel-5.jpg",
            "img_alt": "Tres lavamanos tallados en piedra natural sobre una tarima de madera",
            "titulo": "Lavamanos de piedra",
            "descripcion": "Piezas únicas",
            "texto": "Lavamanos tallados en una sola pieza de piedra natural, ninguno es igual a otro.",
        },
        {
            "img": "./src/images/galeria-carrusel-6.jpg",
            "img_alt": "Terraza con piscina y pared enchapada iluminada de noche",
            "titulo": "Terraza con piscina",
            "descripcion": "Enchape en exteriores",
            "texto": "Paredes enchapadas que no se pintan ni se repellan y lucen de día y de noche.",
        }
    ],

    galeriaSecciones: [
        {
            seccion_titulo: "Proyectos terminados",
            seccion_descripcion: "Casas y espacios que ya lucen nuestra piedra.",
            imagenes: [
                {
                    "img": "./src/images/galeria-proyectos-1.jpg",
                    "img_alt": "Entrada de casa con arco y paredes de piedra irregular junto a una puerta de madera",
                    "titulo": "Entrada principal",
                    "descripcion": "Piedra irregular",
                    "columnas": ancho_3,
                    "tamano": "",
                },
                {
                    "img": "./src/images/galeria-proyectos-3.jpg",
                    "img_alt": "Pared de sala enchapada con piedra oscura detrás de un televisor",
                    "titulo": "Pared de sala",
                    "descripcion": "Enchape en interiores",
                    "columnas": ancho_3,
                    "tamano": "",
                },
                {
                    "img": "./src/images/galeria-proyectos-4.jpg",
                    "img_alt": "Fachada de casa de dos pisos con columna enchapada en piedra",
                    "titulo": "Fachada moderna",
                    "descripcion": "Columna enchapada",
                    "columnas": ancho_3,
                    "tamano": "",
                },
                {
                    "img": "./src/images/galeria-proyectos-5.jpg",
                    "img_alt": "Fila de casas con detalles de piedra natural en la fachada",
                    "titulo": "Proyecto residencial",
                    "descripcion": "Detalles en fachada",
                    "columnas": ancho_3,
                    "tamano": "",
                },
                {
                    "img": "./src/images/galeria-proyectos-6.jpg",
                    "img_alt": "Pared de entrada enchapada con piezas pequeñas de piedra entre dos ventanas",
                    "titulo": "Pared de entrada",
                    "descripcion": "Mosaico de piedra",
                    "columnas": ancho_4,
                    "tamano": "",
                },
                {
                    "img": "./src/images/galeria-proyectos-7.jpg",
                    "img_alt": "Muro de piedra irregular gris junto a una planta",
                    "titulo": "Muro de piedra irregular",
                    "descripcion": "Piedra laja",
                    "columnas": ancho_4,
                    "tamano": "",
                },
                {
                    "img": "./src/images/galeria-proyectos-8.jpg",
                    "img_alt": "Barra baja enchapada con piedra natural bajo una ventana",
                    "titulo": "Barra enchapada",
                    "descripcion": "Enchape en interiores",
                    "columnas": ancho_4,
                    "tamano": "",
                }
            ]
        },
        {
            seccion_titulo: "Enchape y muros",
            seccion_descripcion: "Piedra natural que no se pinta ni se repella.",
            imagenes: [
                {
                    "img": "./src/images/galeria-enchape-2.jpg",
                    "img_alt": "Trabajadores levantando paredes con bloque de piedra natural",
                    "titulo": "Construcción con bloque",
                    "descripcion": "Obra en proceso",
                    "columnas": ancho_8,
                    "tamano": "grande",
                },
                {
                    "img": "./src/images/galeria-enchape-1.jpg",
                    "img_alt": "Esquina de una casa en construcción enchapada con piedra natural",
                    "titulo": "Enchape en esquinas",
                    "descripcion": "Obra en proceso",
                    "columnas": ancho_4,
                    "tamano": "grande",
                },
                {
                    "img": "./src/images/galeria-enchape-5.jpg",
                    "img_alt": "Pared enchapada con piedra natural en tonos crema, rosa y dorado",
                    "titulo": "Enchape rústico",
                    "descripcion": "Textura natural",
                    "columnas": ancho_4,
                    "tamano": "",
                },
                {
                    "img": "./src/images/galeria-enchape-6.jpg",
                    "img_alt": "Patio con piscina y paredes enchapadas con piedra natural",
                    "titulo": "Patio con piscina",
                    "descripcion": "Enchape en exteriores",
                    "columnas": ancho_4,
                    "tamano": "",
                },
                {
                    "img": "./src/images/galeria-enchape-7.jpg",
                    "img_alt": "Muro perimetral de bloques de piedra con vetas rojizas",
                    "titulo": "Muro perimetral",
                    "descripcion": "Bloque de piedra",
                    "columnas": ancho_4,
                    "tamano": "",
                },
                {
                    "img": "./src/images/galeria-enchape-3.jpg",
                    "img_alt": "Bloques de piedra natural apilados listos para entrega",
                    "titulo": "Bloques listos",
                    "descripcion": "Cortados a medida",
                    "columnas": ancho_8,
                    "tamano": "",
                },
                {
                    "img": "./src/images/galeria-enchape-4.jpg",
                    "img_alt": "Pared interior enchapada con piedra junto a una escalera de madera",
                    "titulo": "Pared de escalera",
                    "descripcion": "Enchape en interiores",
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
                    "img": "./src/images/galeria-pisos-1.jpg",
                    "img_alt": "Losas cuadradas de piedra natural apiladas",
                    "titulo": "Losas para piso",
                    "descripcion": "",
                    "columnas": ancho_6,
                    "tamano": "grande",
                },
                {
                    "img": "./src/images/galeria-pisos-2.jpg",
                    "img_alt": "Mosaico de piedra natural en patrón de espiga",
                    "titulo": "Mosaico en espiga",
                    "descripcion": "",
                    "columnas": ancho_3,
                    "tamano": "grande",
                },
                {
                    "img": "./src/images/galeria-pisos-3.jpg",
                    "img_alt": "Pieza de mosaico en espiga sobre una mesa de trabajo",
                    "titulo": "Pieza de mosaico",
                    "descripcion": "Hecho en nuestro taller",
                    "columnas": ancho_3,
                    "tamano": "grande",
                },
                {
                    "img": "./src/images/galeria-pisos-4.jpg",
                    "img_alt": "Patio con piso de piedra natural en varios tonos y sillas",
                    "titulo": "Piso de patio",
                    "descripcion": "Tonos combinados",
                    "columnas": ancho_12,
                    "tamano": "",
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
                    "img": "./src/images/galeria-productos-1.jpg",
                    "img_alt": "Lavamanos tallados en piedra natural",
                    "titulo": "Lavamanos de piedra",
                    "descripcion": "",
                    "columnas": ancho_4,
                    "tamano": "grande",
                },
                {
                    "img": "./src/images/galeria-productos-2.jpg",
                    "img_alt": "Piezas de enchape de piedra natural sobre una tarima",
                    "titulo": "Piezas de enchape",
                    "descripcion": "",
                    "columnas": ancho_6,
                    "tamano": "",
                },
                {
                    "img": "./src/images/galeria-productos-3.jpg",
                    "img_alt": "Piezas cuadradas de piedra natural en varios tonos sobre una mesa",
                    "titulo": "Piezas para piso",
                    "descripcion": "Tonos variados",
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
                    "img": "./src/images/galeria-taller-2.jpg",
                    "img_alt": "Losas gruesas de piedra natural apiladas en el taller",
                    "titulo": "Losas en el taller",
                    "descripcion": "",
                    "columnas": ancho_8,
                    "tamano": "grande",
                },
                {
                    "img": "./src/images/galeria-taller-3.jpg",
                    "img_alt": "Piedra en bruto recién extraída en el taller",
                    "titulo": "Piedra en bruto",
                    "descripcion": "",
                    "columnas": ancho_6,
                    "tamano": "",
                },
                {
                    "img": "./src/images/galeria-taller-4.jpg",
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
