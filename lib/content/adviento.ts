// =====================================================
// CALENDARIO DE ADVIENTO 2026 — reglas, en un solo sitio
// =====================================================
// La web solo ANUNCIA el calendario: todo ocurre dentro de la app, que es la
// que abre cada ventana, sabe qué días ha completado cada persona y concede
// el regalo. Aquí no se recoge ningún dato. Si la app cambia fechas o reglas
// (js/adviento.js y la tabla de días en su base de datos), hay que cambiarlas
// también aquí: esta página no debe prometer nada que la app no haga.

/** Primer día del calendario. */
export const ADVIENTO_INICIO = '2026-11-29';
/** Último día: Navidad. */
export const ADVIENTO_FIN = '2026-12-25';
/** Días que dura (29 de noviembre a 25 de diciembre, ambos incluidos). */
export const ADVIENTO_DIAS = 27;
/** Días que se pueden fallar sin perder el regalo. */
export const ADVIENTO_FALLOS = 3;
/** Días completados necesarios para recibir el regalo. */
export const ADVIENTO_MINIMO = ADVIENTO_DIAS - ADVIENTO_FALLOS;
/** Meses de Premium que se regalan. */
export const ADVIENTO_MESES_PREMIUM = 3;

/** Último día en que se puede empezar y todavía llegar al mínimo. */
export const ADVIENTO_ULTIMO_DIA_REGALO = '2026-12-02';

/**
 * En qué momento está el calendario. La página cambia sola con la fecha para
 * no ofrecer el regalo a quien ya no puede ganarlo:
 * - 'abierto': quien empiece hoy aún puede ganar el regalo.
 * - 'sin-regalo': el calendario sigue, pero empezando hoy ya no se llega.
 * - 'terminado': pasó la Navidad.
 */
export type AdvientoFase = 'abierto' | 'sin-regalo' | 'terminado';

/** `hoy` en formato AAAA-MM-DD, hora de Madrid. */
export function advientoFase(hoy: string): AdvientoFase {
  if (hoy <= ADVIENTO_ULTIMO_DIA_REGALO) return 'abierto';
  if (hoy <= ADVIENTO_FIN) return 'sin-regalo';
  return 'terminado';
}

/** La fecha de hoy en Madrid, AAAA-MM-DD. */
export function hoyEnMadrid(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date());
}

/** Fechas señaladas del camino (solo calendario litúrgico, comprobable). */
export const ADVIENTO_HITOS = [
  { fecha: 'Domingo 29 de noviembre', titulo: 'Primer domingo de Adviento', texto: 'Empieza el calendario. Primera vela de la corona.' },
  { fecha: 'Domingo 6 de diciembre', titulo: 'Segundo domingo de Adviento', texto: 'Segunda vela de la corona.' },
  { fecha: 'Martes 8 de diciembre', titulo: 'La Inmaculada Concepción', texto: 'Solemnidad de la Virgen, en pleno Adviento.' },
  { fecha: 'Domingo 13 de diciembre', titulo: 'Tercer domingo, «Gaudete»', texto: 'El domingo de la alegría. Tercera vela.' },
  { fecha: 'Domingo 20 de diciembre', titulo: 'Cuarto domingo de Adviento', texto: 'Cuarta vela. Últimos días antes de Navidad.' },
  { fecha: 'Jueves 24 de diciembre', titulo: 'Nochebuena', texto: 'La penúltima ventana.' },
  { fecha: 'Viernes 25 de diciembre', titulo: 'Navidad', texto: 'La última ventana: el Niño Jesús llega al Belén.' },
];

/** Lo único que queda por responder cuando el calendario ya ha terminado. */
const FAQS_TERMINADO = [
  {
    question: '¿Todavía puedo hacer el calendario?',
    answer:
      'No. El calendario de 2026 terminó el 25 de diciembre y sus ventanas ya no se pueden completar. La app sigue abierta todo el año para rezar cada día.',
  },
  {
    question: '¿Cómo recibo los 3 meses de Premium?',
    answer: `No tienes que pedirlos. Si completaste ${ADVIENTO_MINIMO} de los ${ADVIENTO_DIAS} días, los activamos en tu cuenta de la app después de Navidad. No hay que poner ninguna tarjeta y, cuando pasan los tres meses, el Premium se termina solo: no se renueva ni se cobra nada.`,
  },
];

export const advientoFaqs = (fase: AdvientoFase) =>
  fase === 'terminado' ? FAQS_TERMINADO : advientoFaqsEnMarcha(fase);

const advientoFaqsEnMarcha = (fase: AdvientoFase) => [
  {
    question: '¿Qué tengo que hacer cada día?',
    answer:
      'Abrir en la app la ventana del día. Dentro hay un reto para hacer en la propia app, una intención por la que rezamos todos y una oración. Al terminar, se añade una figura a tu Belén.',
  },
  {
    question: '¿Y si un día no puedo?',
    answer: `No pasa nada. El calendario tiene ${ADVIENTO_DIAS} días y para recibir el regalo basta con completar ${ADVIENTO_MINIMO}: puedes fallar hasta ${ADVIENTO_FALLOS}. Cada ventana se completa en su día.`,
  },
  {
    question: '¿Puedo empezar con el calendario ya en marcha?',
    answer:
      fase === 'abierto'
        ? `Sí, puedes empezar cualquier día y seguir hasta Navidad. Para optar al regalo solo se pueden fallar ${ADVIENTO_FALLOS} días, así que el último día para empezar y recibirlo es el miércoles 2 de diciembre.`
        : `Sí, puedes empezar cualquier día y seguir hasta Navidad. El regalo ya no se puede ganar empezando ahora: solo se pueden fallar ${ADVIENTO_FALLOS} días, y el último día para empezar y recibirlo fue el miércoles 2 de diciembre.`,
  },
  {
    question: '¿Cómo recibo los 3 meses de Premium?',
    answer:
      'No tienes que pedirlos. Si completas los días necesarios, los activamos en tu cuenta de la app después de Navidad. No hay que poner ninguna tarjeta y, cuando pasan los tres meses, el Premium se termina solo: no se renueva ni se cobra nada.',
  },
  {
    question: '¿Cuesta algo participar?',
    answer:
      'No. El calendario es gratis y está abierto a todo el que tenga la app. Solo necesitas una cuenta, que también es gratis, para que se guarden tus días.',
  },
  {
    question: '¿Por qué tiene 27 días y no 25?',
    answer:
      'Porque este año el Adviento empieza el domingo 29 de noviembre, y el calendario empieza con él: dos ventanas en noviembre, el 29 y el 30, y luego una por día del 1 al 25 de diciembre.',
  },
  {
    question: 'No me aparece el calendario en la app, ¿qué hago?',
    answer:
      'Actualiza la app desde Google Play. Si todavía no te sale, ábrela en el navegador, en app.refugioenlapalabra.com, con tu misma cuenta: allí está siempre la última versión.',
  },
];
