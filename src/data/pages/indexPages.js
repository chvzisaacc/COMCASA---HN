const indexPageData = {
  header: {
    brand: {
      title: "COMCASA HN",
      subtitle: "Piedra natural",
      logo: "/images/Logo.jpg",
      url: "index.html"
    },
    cta: {
      label: "Solicitar cotización",
      url: "contactenos.html"
    },
    navigation: [
      { label: "Inicio", url: "index.html", active: true },
      { label: "Acerca de nosotros", url: "acerca-de-nosotros.html", active: false },
      { label: "Catálogo", url: "catalogo.html", active: false },
      { label: "Ofertas", url: "ofertas.html", active: false },
      { label: "Cómo comprar", url: "como-comprar.html", active: false },
      { label: "Galería de imágenes", url: "galeria.html", active: false },
      { label: "Blog", url: "blog.html", active: false },
      { label: "Preguntas frecuentes", url: "preguntas.html", active: false },
      { label: "Sucursal", url: "sucursal.html", active: false },
      { label: "Contáctenos", url: "contactenos.html", active: false }
    ]
  },
  footer: {
    brand: {
      logoUrl: "/images/Logo.jpg",
      title: "COMCASA HN",
      subtitle: "PIEDRA NATURAL",
      tagline1: "La fuerza de la naturaleza.",
      tagline2: "La esencia de tus espacios.",
      description: "Transformación y comercialización de mármol, granito, cantera y travertino."
    },
    explore: {
      heading: "EXPLORA",
      col1: [
        { label: "Inicio", url: "/" },
        { label: "Acerca de nosotros", url: "/acerca-de-nosotros" },
        { label: "Catálogo", url: "/catalogo" },
        { label: "Ofertas", url: "/ofertas" },
        { label: "Cómo comprar", url: "/como-comprar" }
      ],
      col2: [
        { label: "Galería de imágenes", url: "/galeria" },
        { label: "Blog", url: "/blog" },
        { label: "Preguntas frecuentes", url: "/faq" },
        { label: "Sucursal", url: "/sucursal" },
        { label: "Contáctenos", url: "/contacto" }
      ]
    },
    contact: {
      heading: "CONTACTO",
      phone: "+504 3149-9649",
      phoneHref: "tel:+50431499649",
      email: "hncomcasa@gmail.com",
      address: "Anillo Periférico Sur, 600 mts adelante del nuevo local de Larach & Cia, adelante de Yonker Gutiérrez.",
      hoursWeek: "Lun–Vie 9:00–18:00",
      hoursSat: "Sáb 9:00–14:00",
      hoursNote: "Horarios por confirmar"
    },
    socialSection: {
      heading: "SIGAMOS EN CONTACTO",
      socials: [
        { name: "Instagram", url: "https://www.instagram.com/comcasahn?avpt=eTVqaDJtczl0cDhr" },
        { name: "Facebook", url: "https://www.facebook.com/share/1HgVVtkXQu/" },
        { name: "TikTok", url: "https://www.tiktok.com/@sosasalomon?_r=1&_t=ZS-9C47vD6WqSS" }
      ],
      whatsapp: {
        label: "Escríbenos por WhatsApp",
        url: "https://wa.me/50431499649"
      }
    },
    bottom: {
      copyright: "© 2026 Comcasa HN. Todos los derechos reservados."
    }
  },
  heroIndex: {
    backgroundImage: "/images/hero.jpg",
    eyebrow: "MATERIA PRIMA. POSIBILIDADES INFINITAS.",
    title: "La esencia natural de tu próximo proyecto.",
    subtitleLine1: "Mármol, granito, cantera y travertino.",
    subtitleLine2: "Transformamos la piedra en espacios que perduran.",
    primaryCta: {
      label: "Ver catálogo",
      url: "/catalogo"
    },
    secondaryCta: {
      label: "Cotizar mi proyecto",
      url: "/cotizacion"
    },
    footnote: "Para tu hogar. Para grandes obras.",
    badge: {
      eyebrow: "LA PIEDRA, EN SU MEJOR EXPRESIÓN.",
      text: "Espacios que se sienten naturales."
    }
  }
};

export default indexPageData;
