const sucursalPageData = {
    sucursal: {
        hero: {
            breadcrumbInicio: "Inicio",
            breadcrumbActual: "Sucursal",
            etiqueta: "NUESTRA SUCURSAL · TEGUCIGALPA",
            titulo: "Conoce nuestra sucursal en Anillo Periférico Sur.",
            descripcion: "Encuentra nuestra sede principal en Tegucigalpa, M.D.C., equipada con sala de exhibición de piedra 100% natural, taller de corte y patio de materiales con acceso para clientes y carga.",
            imagen: "./src/images/sucursal/sucursal-showroom.jpg",
            imagenAlt: "Sala de exhibición de piedra natural en la sucursal de COMCASA HN",
            destacados: [
                { valor: "Anillo Periférico", etiqueta: "Sur, Tegucigalpa" },
                { valor: "Lun – Sáb", etiqueta: "Horario de atención" },
                { valor: "2245-5400", etiqueta: "Teléfono de sucursal" }
            ]
        },
        informacion: {
            etiqueta: "01 / INFORMACIÓN DE LA SUCURSAL",
            titulo: "Ubicación, horarios y acceso.",
            tarjetas: [
                {
                    numero: "01",
                    titulo: "Dirección exacta",
                    lineas: [
                        "Anillo Periférico Sur, 400 mts adelante del Nuevo Local de Larach & Cía.",
                        "Entre Yonker Gutiérrez y Gasolinera Texaco Nuevo Mundo.",
                        "Tegucigalpa, M.D.C., Francisco Morazán, Honduras."
                    ],
                    nota: "Referencias cercanas: Mega Larach Periférico, Supermercados La Colonia #29, Parque Empresarial Periférico, HCH TV y Gasolinera Los Olivos."
                },
                {
                    numero: "02",
                    titulo: "Horarios y recepción",
                    lineas: [
                        "Lunes a Viernes: 9:00 a.m. – 6:00 p.m.",
                        "Sábados: 9:00 a.m. – 2:00 p.m.",
                        "Domingos: Cerrado"
                    ],
                    nota: "Teléfono fijo en sucursal: +504 2245-5400. Estacionamiento disponible para vehículos particulares y de carga."
                }
            ],
            mapa: {
                etiqueta: "CÓMO LLEGAR",
                titulo: "Anillo Periférico Sur, Tegucigalpa",
                descripcion: "Ubicados a 400 metros adelante del Nuevo Local de Larach & Cía, entre Yonker Gutiérrez y Gasolinera Texaco Nuevo Mundo, con acceso directo sobre el Anillo Periférico.",
                imagen: "./src/images/sucursal/mapa-ubicacion-comcasa.jpg",
                imagenAlt: "Mapa de ubicación de COMCASA HN en Anillo Periférico Sur, Tegucigalpa",
                referencias: [
                    "A 400 mts de Mega Larach Periférico",
                    "Entre Yonker Gutiérrez y Texaco Nuevo Mundo",
                    "Cerca de La Colonia #29 y Gasolinera Los Olivos"
                ],
                botonTexto: "Abrir en Google Maps",
                botonUrl: "https://www.google.com/maps/search/?api=1&query=Anillo+Periferico+Sur+Texaco+Nuevo+Mundo+Tegucigalpa+Honduras"
            }
        },
        espacios: {
            etiqueta: "02 / INSTALACIONES",
            titulo: "Espacios de nuestra sucursal.",
            descripcion: "Recorre las áreas físicas de nuestra sede en Tegucigalpa.",
            galeria: [
                {
                    numero: "01 / FACHADA Y ACCESO",
                    titulo: "Entrada sobre Anillo Periférico Sur",
                    descripcion: "Ingreso directo y estacionamiento amplio para clientes y vehículos de carga, con exhibición exterior de piedra natural.",
                    imagen: "./src/images/sucursal/sucursal-fachada.jpg",
                    imagenAlt: "Fachada principal y entrada de la sucursal de COMCASA HN"
                },
                {
                    numero: "02 / SALA DE EXHIBICIÓN",
                    titulo: "Muestrario presencial",
                    descripcion: "Área interior con exhibidores de mármol, travertino, pizarra, laja y piedra caliza para apreciar tonos y texturas reales.",
                    imagen: "./src/images/sucursal/sucursal-showroom.jpg",
                    imagenAlt: "Interior de la sala de exhibición en la sucursal de COMCASA HN"
                },
                {
                    numero: "03 / TALLER",
                    titulo: "Área de transformación y corte",
                    descripcion: "Espacio técnico dentro de la sucursal destinado al dimensionado y acabado de piezas de piedra natural.",
                    imagen: "./src/images/sucursal/sucursal-taller.jpg",
                    imagenAlt: "Taller de corte de piedra natural en la sucursal de COMCASA HN"
                },
                {
                    numero: "04 / PATIO DE MATERIALES",
                    titulo: "Zona de inventario y carga",
                    descripcion: "Patio organizado con tarimas de laja, enchapes y bloques listos para retiro directo en sucursal.",
                    imagen: "./src/images/sucursal/sucursal-patio.jpg",
                    imagenAlt: "Patio de materiales en la sucursal de COMCASA HN"
                }
            ]
        }
    }
};

export default sucursalPageData;
