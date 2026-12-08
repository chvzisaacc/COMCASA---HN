const piedras = {
  slate: 'Slate',
  laja: 'Laja',
  cantera: 'Cantera',
  natural: 'Piedra natural',
};

const categorias = {
  enchape: 'Enchapes',
  bloque: 'Bloques',
  mosaico: 'Mosaicos, paneles y listelos',
  lavabo: 'Lavabos',
};

const categoriaMeta = {
  enchape: 'Enchape',
  bloque: 'Bloque',
  mosaico: 'Mosaico',
  lavabo: 'Lavabo',
};

const usos = {
  interior: 'Interior',
  exterior: 'Exterior',
  pared: 'Pared',
  piso: 'Piso',
};

const opciones = (mapa) => Object.entries(mapa).map(([valor, texto]) => ({ valor, texto }));

const capitalizar = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1);

const lista = (items) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} y ${items[items.length - 1]}` : items[0];

const productos = [
  {
    categoria: 'enchape',
    piedra: 'slate',
    uso: ['pared'],
    imagen: 'enchape-slate.jpg',
    alt: 'Pared de enchape Slate con piezas cuadradas de 10x10 cm en tonos oxidados, grises y negros',
    nombre: 'Enchape Slate',
    descripcion: 'Cortes a medida de 10x10 cm con grosores variados. Caja de 1 m².',
  },
  {
    categoria: 'enchape',
    piedra: 'slate',
    uso: ['pared'],
    imagen: 'enchape-slate-3m.jpg',
    alt: 'Pared de enchape Slate 3M con piezas rectangulares en tonos café, naranja y gris oscuro',
    nombre: 'Enchape Slate 3M',
    descripcion: 'Cortes en tres medidas: 12"x6", 6"x6" y 6"x3". Caja de 1 m².',
  },
  {
    categoria: 'enchape',
    piedra: 'slate',
    uso: ['pared', 'interior', 'exterior'],
    imagen: 'domino-slate-wall.jpg',
    alt: 'Pared de Domino Slate Wall con piezas alargadas de piedra en tonos café y gris',
    nombre: 'Domino Slate Wall',
    descripcion: 'Piezas a medida con grosores distintos, en colores 100% naturales tipo Slate.',
  },
  {
    categoria: 'enchape',
    piedra: 'laja',
    uso: ['pared', 'piso'],
    imagen: 'laja-pizarra.jpg',
    alt: 'Pilas de lajas pizarra de formato irregular en tono café',
    nombre: 'Laja Pizarra',
    descripcion: 'Formato irregular en tono café con vetas blancas, amarillas y negras. Grosor de ½" o 1".',
  },
  {
    categoria: 'enchape',
    piedra: 'laja',
    uso: ['pared', 'piso'],
    imagen: 'laja-blanco-cafe-beige.jpg',
    alt: 'Superficie de laja en tono blanco con vetas café y beige',
    nombre: 'Laja blanco, café y beige',
    descripcion: 'Laja multicolores de formato irregular. Importada de Guatemala.',
  },
  {
    categoria: 'enchape',
    piedra: 'laja',
    uso: ['pared', 'piso'],
    imagen: 'laja-blanco-multicolor.jpg',
    alt: 'Piedras laja apiladas en tono blanco con vetas multicolor',
    nombre: 'Laja blanco multicolor',
    descripcion: 'Laja multicolores de formato irregular. Importada de Guatemala.',
  },
  {
    categoria: 'enchape',
    piedra: 'laja',
    uso: ['pared', 'piso'],
    imagen: 'laja-blanco-piscas-negras.jpg',
    alt: 'Pilas de lajas en tonos blanco y beige',
    nombre: 'Laja blanco con piscas negras',
    descripcion: 'Laja multicolores de acabado brillante. Importada de Guatemala.',
  },
  {
    categoria: 'enchape',
    piedra: 'laja',
    uso: ['pared', 'piso'],
    imagen: 'laja-verde-vetas-blancas.jpg',
    alt: 'Piedras laja de tono verde con vetas blancas',
    nombre: 'Laja verde con vetas blancas',
    descripcion: 'Laja multicolores de formato irregular. Importada de Guatemala.',
  },
  {
    categoria: 'enchape',
    piedra: 'laja',
    uso: ['pared', 'piso'],
    imagen: 'laja-verde-vetas-amarillas.jpg',
    alt: 'Piedra laja de tono verde oscuro con vetas amarillas y acabado brillante',
    nombre: 'Laja verde con vetas amarillas',
    descripcion: 'Laja multicolores de acabado brillante. Importada de Guatemala.',
  },
  {
    categoria: 'enchape',
    piedra: 'cantera',
    uso: ['interior', 'exterior'],
    imagen: 'rustico-relieve.jpg',
    alt: 'Pilas de piezas de cantera rústica con relieve natural en tonos rosados y café',
    nombre: 'Rústico Relieve',
    descripcion: 'Cantera de relieve natural en cortes de 10x30, 15x30 y 20x40 cm, o en formato dominó. Nuestro producto estrella.',
  },
  {
    categoria: 'enchape',
    piedra: 'cantera',
    uso: ['interior', 'exterior'],
    imagen: 'rustico-plano.jpg',
    alt: 'Enchape rústico plano de cantera en cortes finos de tonos rosados y crema',
    nombre: 'Rústico Plano',
    descripcion: 'Cantera hecha a mano con relieve plano. Grosor de 1 cm y altura de 5 o 10 cm. Precio garantizado.',
  },
  {
    categoria: 'bloque',
    piedra: 'natural',
    uso: ['pared', 'interior', 'exterior'],
    imagen: 'bloques-estructurales.jpg',
    alt: 'Construcción con bloques estructurales de piedra natural en tonos claros',
    nombre: 'Bloques estructurales',
    descripcion: 'Piedra natural 100% sólida de 11 cm de altura y 14 cm de grosor, en formato liso o cara rústica.',
  },
  {
    categoria: 'mosaico',
    piedra: 'natural',
    uso: ['interior', 'exterior'],
    imagen: 'mosaicos-paneles-listelos.jpg',
    alt: 'Mosaicos y paneles de piedra natural pegados en malla en distintos estilos',
    nombre: 'Mosaicos, paneles y listelos',
    descripcion: 'Elaborados por manos hondureñas y pegados en malla, en variedad de estilos y formas.',
  },
  {
    categoria: 'enchape',
    piedra: 'natural',
    uso: ['pared', 'interior', 'exterior'],
    imagen: 'black-stone-wall.jpg',
    alt: 'Pared de Black Stone Wall con piezas de piedra oscura cortadas a medida',
    nombre: 'Black Stone Wall',
    descripcion: 'Piezas cortadas a medida y empacadas en su caja. Piedra 100% natural.',
  },
  {
    categoria: 'lavabo',
    piedra: 'natural',
    uso: ['interior', 'exterior'],
    imagen: 'lavabos-artesanales.jpg',
    alt: 'Lavabos artesanales de piedra natural en tonos crema y rosado',
    nombre: 'Lavabos artesanales',
    descripcion: 'Elaborados por manos hondureñas, terminados y listos para usar, en variedad de estilos y colores.',
  },
].map((p) => ({
  ...p,
  usoAttr: p.uso.join(' '),
  meta: [
    categoriaMeta[p.categoria],
    piedras[p.piedra],
    capitalizar(lista(p.uso.map((u) => usos[u].toLowerCase()))),
  ].join(' · '),
}));

const catalogoPageData = {
  productos,
  totalResultados: productos.length,
  filtros: {
    piedras: opciones(piedras),
    usos: opciones(usos),
    categorias: opciones(categorias),
  },
};

export default catalogoPageData;