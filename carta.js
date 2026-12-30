// Carta de respaldo de La Keka: si el panel del local responde, manda la suya (ver script.js).
// Los precios son los de su carta en Uber Eats (leídos el 30-12-2026). Sin precio = «Consultar».
// Cada producto: [nombre, precio, detalle, foto].
const CARTA_BASE = [
  { id: 'trozos', t: 'Pasteles por trozo', items: [
    ['Selva negra', 4490, 'Bizcocho de chocolate, mermelada de guinda y trozos de chocolate', 'fotos/p/selva-trozo.webp'],
    ['Cheesecake de maracuyá', 4490, 'Base de galletas y pulpa de maracuyá', 'fotos/p/maracuya.webp'],
    ['Torta de yogur', 4490, 'Base de galletas y yogur de frutilla', 'fotos/p/yogur.webp'],
    ['Panqueque de trufa', 4490, 'Panqueque de chocolate y ganache de trufa', 'fotos/p/trufa.webp'],
  ] },
  { id: 'enteras', t: 'Para llevar a la mesa', items: [
    ['Pie de limón familiar', 15990, 'Crema de limón y merengue suizo', 'fotos/p/pie.webp'],
    ['Torta selva negra', 0, 'Crema, guindas y chocolate en trozos', 'fotos/p/selva.webp'],
    ['Brazo de reina manjar nuez', 11690, 'Relleno de manjar y nueces', 'fotos/p/brazo-nuez.webp'],
    ['Brazo de reina de coco', 11690, 'Relleno de manjar, cubierto de coco rallado', 'fotos/p/brazo-coco.webp'],
    ['Caja de cuatro', 0, 'Cuatro sabores en una caja', 'fotos/p/caja.webp'],
    ['Torta de chocolate', 24690, 'Bizcocho de chocolate, manjar y ganache'],
    ['Torta San Jorge', 0],
    ['Bandeja de repollitos', 13490, 'De chantilly, frambuesa y manjar'],
  ] },
  { id: 'chicos', t: 'Dulces de a uno', items: [
    ['Chilenos', 1800, 'Masa de hojarasca rellena de manjar', 'fotos/p/chilenos.webp'],
    ['Cachito', 1690, 'Masa de milhojas rellena de manjar'],
    ['Palmera', 1990, 'Masa de milhojas'],
    ['Pañuelos', 0],
  ] },
  { id: 'salado', t: 'Empanadas y pan', items: [
    ['Empanada de pino', 0], ['Empanada de queso', 0], ['Empanada camarón queso', 0], ['Empanada napolitana', 0],
    ['Hallullas', 0], ['Dobladas', 0], ['Pan especial', 0],
  ] },
  { id: 'tomar', t: 'Para tomar', items: [['Café', 0], ['Bebida en lata', 1500]] },
];
