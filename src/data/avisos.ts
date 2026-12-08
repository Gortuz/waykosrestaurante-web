// Avisos de temporada: menús especiales y fechas importantes.
// Una entrada por temporada. La cinta, la sección de la portada y el formulario de
// reservas leen de aquí. Fuera de las fechas no se muestra nada.
//
// Para una fecha nueva: agregar una entrada, subir el PDF a public/menus/ y publicar.
// "hasta" es el último día visible; al día siguiente el aviso se oculta solo en el
// navegador (el sitio es estático), aunque no se vuelva a publicar.

import type { Lang } from '../i18n/utils';

type Texto = Record<Lang, string>;

export interface MenuEspecial {
  n: number;
  precio: string;
  minimoPersonas?: number;
  principal: Texto;
}

export interface Temporada {
  id: string;
  desde: string; // AAAA-MM-DD
  hasta: string; // AAAA-MM-DD, inclusive
  titulo: Texto;
  subtitulo: Texto;
  cinta: Texto;
  cintaEnlace: Texto;
  pdf: string;
  // Adornos de la sección y la cinta (dibujos en public/temporada/). Sin valor: sin adornos.
  decoracion?: 'navidad';
  // Menú corto para el formulario y el mensaje de WhatsApp ("Menú navideño #2")
  nombreMenu: Texto;
  menus: MenuEspecial[];
  // Partes comunes a todos los menús (entradas, postres, bebidas)
  comunes: { titulo: Texto; nota?: Texto; items: Texto[] }[];
  condiciones: Texto[];
}

export const TEMPORADAS: Temporada[] = [
  {
    id: 'navidad-2026',
    desde: '2026-12-01',
    hasta: '2026-12-31',
    titulo: { es: 'Menú navideño 2026', en: 'Christmas menu 2026' },
    subtitulo: { es: 'Reservas abiertas.', en: 'Bookings are open.' },
    cinta: { es: 'Menú navideño 2026. Reservas abiertas.', en: 'Christmas menu 2026. Bookings are open.' },
    cintaEnlace: { es: 'Ver los menús', en: 'See the menus' },
    pdf: '/menus/navidad-2026.pdf',
    decoracion: 'navidad',
    nombreMenu: { es: 'Menú navideño', en: 'Christmas menu' },
    menus: [
      {
        n: 1,
        precio: '16.00',
        principal: {
          es: 'Jugoso rollo de pollo al horno cubierto con salsa cremosa de champiñones. Servido con nuestro tradicional arroz navideño y ensalada de temporada.',
          en: 'Juicy oven-baked chicken roll topped with a creamy mushroom sauce. Served with our traditional Christmas rice and seasonal salad.',
        },
      },
      {
        n: 2,
        precio: '18.00',
        principal: {
          es: '200 g de cordero en salsa intensa de vino tinto. Servido con papas salteadas a las finas hierbas y selección de vegetales horneados.',
          en: '200 g of lamb in a rich red wine sauce. Served with herb-sautéed potatoes and a selection of roasted vegetables.',
        },
      },
      {
        n: 3,
        precio: '20.00',
        minimoPersonas: 10,
        principal: {
          es: 'Medallones de cerdo, glaseados en salsa artesanal de uvilla y panela orgánica. Servido con pastel de papa al horno y ensalada de temporada.',
          en: 'Pork medallions glazed in a house-made goldenberry and organic panela sauce. Served with baked potato gratin and seasonal salad.',
        },
      },
      {
        n: 4,
        precio: '22.00',
        minimoPersonas: 10,
        principal: {
          es: 'Medallones de pavo sellados, servidos con salsa de mango o champiñones a elección. Se acompaña con pastel de brócoli al horno y ensalada de temporada.',
          en: 'Seared turkey medallions with your choice of mango or mushroom sauce. Served with baked broccoli gratin and seasonal salad.',
        },
      },
    ],
    comunes: [
      {
        titulo: { es: 'Entrantes', en: 'Starters' },
        nota: { es: 'Elegir uno', en: 'Choose one' },
        items: [
          { es: 'Panecook de champiñones y vegetales', en: 'Mushroom and vegetable panecook' },
          { es: 'Maduro con queso', en: 'Sweet plantain with cheese' },
          { es: 'Ceviche de camarón', en: 'Shrimp ceviche' },
        ],
      },
      {
        titulo: { es: 'Postres', en: 'Desserts' },
        nota: { es: 'Elegir uno', en: 'Choose one' },
        items: [
          { es: 'Cheesecake de frutos rojos', en: 'Red berry cheesecake' },
          { es: 'Carrot cake', en: 'Carrot cake' },
          { es: 'Mousse de café y cacao', en: 'Coffee and cacao mousse' },
        ],
      },
      {
        titulo: { es: 'Bebidas', en: 'Drinks' },
        items: [
          { es: 'Copa de vino', en: 'Glass of wine' },
          { es: 'Limonada rosa', en: 'Pink lemonade' },
        ],
      },
    ],
    condiciones: [
      {
        es: 'Haz tu pedido por nuestra página web o WhatsApp con al menos 48 horas de anticipación.',
        en: 'Place your order on our website or by WhatsApp at least 48 hours in advance.',
      },
      { es: 'Confirma tu fecha abonando el 50 % de anticipo.', en: 'Confirm your date with a 50% deposit.' },
      { es: 'Aceptamos todos los métodos de pago.', en: 'We accept all payment methods.' },
    ],
  },
];

// Temporada activa en la fecha de compilación (hora de Ecuador). El navegador vuelve
// a comprobar "hasta" con la fecha del visitante.
const hoyEcuador = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Guayaquil' });
export const temporadaActiva: Temporada | undefined = TEMPORADAS.find(
  (t) => t.desde <= hoyEcuador && hoyEcuador <= t.hasta
);
