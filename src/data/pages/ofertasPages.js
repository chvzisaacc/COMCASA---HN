const formato = (n) => `L ${n.toLocaleString('en-US')}`;

const precioConDescuento = (precio, descuento) => Math.round(precio * (1 - descuento / 100));

const productos = [
  {
    seleccion: 'cantera',
    imagen: 'rustico-relieve.jpg',
    alt: 'Pilas de piezas de cantera rústica con relieve natural en tonos rosados y café',
    nombre: 'Rústico Relieve',
    precioBase: 480,
    descuento: 10,
  },
  {
    seleccion: 'laja',
    imagen: 'laja-pizarra.jpg',
    alt: 'Pilas de lajas pizarra de formato irregular en tono café',
    nombre: 'Laja Pizarra',
    precioBase: 420,
    descuento: 8,
  },
  {
    seleccion: 'slate',
    imagen: 'enchape-slate.jpg',
    alt: 'Pared de enchape Slate con piezas cuadradas en tonos oxidados, grises y negros',
    nombre: 'Enchape Slate',
    precioBase: 650,
    descuento: 12,
  },
  {
    seleccion: 'piedra negra',
    imagen: 'black-stone-wall.jpg',
    alt: 'Pared de Black Stone Wall con piezas de piedra oscura cortadas a medida',
    nombre: 'Black Stone Wall',
    precioBase: 780,
    descuento: 5,
  },
].map(({ precioBase, ...p }) => ({
  ...p,
  precioAnterior: formato(precioBase),
  precioActual: formato(precioConDescuento(precioBase, p.descuento)),
}));

const ofertasPageData = {
  hero: {
    tituloLinea1: 'Una oportunidad',
    tituloLinea2: 'para crear algo único.',
    texto: 'Materiales seleccionados con precios especiales para tu próximo proyecto.',
    imagen: 'rustico-plano.jpg',
    alt: 'Pared de enchape rústico plano de cantera en cortes finos de tonos rosados y crema',
  },
  temporizador: {
    etiqueta: 'Tiempo para aprovechar',
    unidades: [
      { valor: '48', unidad: 'horas' },
      { valor: '00', unidad: 'minutos' },
      { valor: '00', unidad: 'segundos' },
    ],
    aviso: 'Temporizador de demostración; vigencia por confirmar.',
  },
  productos,
};

export default ofertasPageData;