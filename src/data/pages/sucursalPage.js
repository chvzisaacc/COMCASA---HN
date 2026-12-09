const sucursalPageData = {
    sucursal: {
        hero: {
            breadcrumbInicio: "Inicio",
            breadcrumbActual: "Sucursal",
            etiqueta: "NUESTRA SUCURSAL",
            titulo: "Visita nuestra sala de exhibición y taller.",
            descripcion: "Conoce en persona nuestra colección de mármol, granito, cantera, travertino, laja y piedra caliza 100% hondureña. Recibe asesoría técnica directa para tu proyecto residencial o comercial.",
            imagen: "./images/sucursal/sucursal-showroom.jpg",
            imagenAlt: "Sala de exhibición de piedra natural en la sucursal de COMCASA HN",
            destacados: [
                { valor: "Tegucigalpa", etiqueta: "M.D.C., Honduras" },
                { valor: "80 m²/día", etiqueta: "Capacidad de corte" },
                { valor: "100%", etiqueta: "Piedra natural" }
            ]
        },
        informacion: {
            etiqueta: "01 / INFORMACIÓN DE LA SUCURSAL",
            titulo: "Todo lo que necesitas para visitarnos.",
            tarjetas: [
                {
                    numero: "01",
                    titulo: "Ubicación",
                    lineas: [
                        "Tegucigalpa, M.D.C., Francisco Morazán, Honduras.",
                        "Dirección exacta por confirmar con nuestro equipo comercial antes de tu visita."
                    ],
                    nota: "Contamos con área de estacionamiento para clientes y acceso para vehículos de carga."
                },
                {
                    numero: "02",
                    titulo: "Horarios de atención",
                    lineas: [
                        "Lunes a Viernes: 9:00 a.m. – 6:00 p.m.",
                        "Sábados: 9:00 a.m. – 2:00 p.m.",
                        "Domingos: Cerrado"
                    ],
                    nota: "Atención con cita previa disponible para constructoras y arquitectos."
                },
                {
                    numero: "03",
                    titulo: "Atención directa",
                    lineas: [
                        "Teléfono / WhatsApp: +504 3149-9649",
                        "Correo: hncomcasa@gmail.com"
                    ],
                    nota: "Confirma disponibilidad de lotes y coordina tu visita o retiro de pedido.",
                    enlaceTexto: "Escribir por WhatsApp",
                    enlaceUrl: "https://wa.me/50431499649?text=Hola%20COMCASA%20HN%2C%20quisiera%20coordinar%20una%20visita%20a%20la%20sucursal."
                }
            ],
            mapa: {
                etiqueta: "CÓMO LLEGAR",
                titulo: "Ubicados en Tegucigalpa, M.D.C.",
                descripcion: "Desde nuestra sede central atendemos clientes particulares, estudios de arquitectura y proyectos de construcción en todo el país, coordinando envíos seguros directo a obra.",
                iframeSrc: "https://www.openstreetmap.org/export/embed.html?bbox=-87.2650%2C14.0450%2C-87.1450%2C14.1250&layer=mapnik",
                iframeTitle: "Mapa de ubicación de COMCASA HN en Tegucigalpa, Honduras",
                botonTexto: "Solicitar ubicación por WhatsApp",
                botonUrl: "https://wa.me/50431499649?text=Hola%20COMCASA%20HN%2C%20%C2%BFme%20pueden%20compartir%20la%20ubicaci%C3%B3n%20exacta%20de%20la%20sucursal%3F"
            }
        },
        espacios: {
            etiqueta: "02 / NUESTRAS INSTALACIONES",
            titulo: "Recorre los espacios de nuestra sucursal.",
            descripcion: "Cada área está pensada para que evalúes texturas, tonalidades y acabados reales antes de tomar una decisión para tu obra.",
            galeria: [
                {
                    numero: "01 / FACHADA Y ACCESO",
                    titulo: "Recepción y estacionamiento",
                    descripcion: "Ingreso cómodo para clientes y transporte de materiales, con exhibición exterior de enchapes rústicos y piedra natural.",
                    imagen: "./images/sucursal/sucursal-fachada.jpg",
                    imagenAlt: "Fachada principal y entrada de la sucursal de COMCASA HN"
                },
                {
                    numero: "02 / SALA DE EXHIBICIÓN",
                    titulo: "Muestrario de piedra natural",
                    descripcion: "Compara vetas, formatos y acabados de mármol, travertino, pizarra, laja y piedra caliza bajo iluminación natural y cálida.",
                    imagen: "./images/sucursal/sucursal-showroom.jpg",
                    imagenAlt: "Interior de la sala de exhibición con muestras de mármol, travertino y pizarra"
                },
                {
                    numero: "03 / TALLER DE TRANSFORMACIÓN",
                    titulo: "Corte a medida con discos diamantados",
                    descripcion: "Área técnica equipada para dimensionar piezas según plano, con control de calidad contra grietas y acabados precisos.",
                    imagen: "./images/sucursal/sucursal-taller.jpg",
                    imagenAlt: "Taller de corte de piedra natural en COMCASA HN"
                },
                {
                    numero: "04 / PATIO DE MATERIALES",
                    titulo: "Almacenamiento y despacho a obra",
                    descripcion: "Lotes organizados en tarimas de laja, bloques estructurales y enchapes listos para carga inmediata o envío programado.",
                    imagen: "./images/sucursal/sucursal-patio.jpg",
                    imagenAlt: "Patio de materiales y despacho de piedra natural en COMCASA HN"
                }
            ]
        },
        servicios: {
            etiqueta: "03 / QUÉ OFRECEMOS EN SUCURSAL",
            titulo: "Experiencia presencial pensada para tu proyecto.",
            lista: [
                {
                    numero: "01",
                    titulo: "Asesoría personalizada",
                    descripcion: "Te ayudamos a elegir el tipo de piedra ideal según uso: fachadas, pisos, muros interiores, terrazas o áreas húmedas."
                },
                {
                    numero: "02",
                    titulo: "Evaluación de muestras físicas",
                    descripcion: "Observa el tono, textura y grosor real de cada lote para asegurar armonía con los materiales de tu obra."
                },
                {
                    numero: "03",
                    titulo: "Cotización y cortes a medida",
                    descripcion: "Trae tus medidas o planos y definimos cantidades, formato de corte, tiempos de producción y presupuesto formal."
                },
                {
                    numero: "04",
                    titulo: "Retiro y coordinación logística",
                    descripcion: "Puedes retirar tu pedido directamente en sucursal o programar la entrega a domicilio y a obra en todo Honduras."
                }
            ]
        },
        cta: {
            etiqueta: "AGENDA TU VISITA",
            titulo: "¿Quieres ver la piedra en persona antes de cotizar?",
            descripcion: "Escríbenos para confirmar horario, preparar las muestras que necesitas o coordinar una reunión técnica con tu arquitecto o constructora.",
            botonPrincipalTexto: "Agendar por WhatsApp",
            botonPrincipalUrl: "https://wa.me/50431499649?text=Hola%20COMCASA%20HN%2C%20deseo%20agendar%20una%20visita%20a%20la%20sucursal.",
            botonSecundarioTexto: "Ir a Contáctenos",
            botonSecundarioUrl: "contactenos.html"
        }
    }
};

export default sucursalPageData;
