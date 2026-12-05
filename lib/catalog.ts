export const WEIGHTS = [50, 100, 250, 500, 1000] as const;
export type Weight = (typeof WEIGHTS)[number];
export type Product = {
  id: string;
  name: string;
  short: string;
  category: string;
  tag: string;
  image: number;
  imageUrl?: string;
  description: string;
  ingredients: string;
  texture: string;
  prices: Record<Weight, number>;
  useNote?: string;
};
export const products: Product[] = [
  {
    id: 'corazones-pollo',
    name: 'Corazones de pollo',
    short: 'Pequeños bocados, mucho sabor.',
    category: 'Deshidratados',
    tag: 'Nuevo · pollo',
    image: -1,
    imageUrl: '/images/corazones-pollo.webp',
    description:
      'Corazones de pollo deshidratados en piezas pequeñas, para variar sus premios de cada día. Se pueden dividir según el tamaño de tu perro; cada bolsa se vende por peso neto del producto terminado.',
    ingredients:
      'Corazón de pollo. Contiene pollo; consulta si tu mascota necesita evitar esta proteína.',
    texture: 'Firme · piezas pequeñas de tamaño variable',
    prices: { 50: 59, 100: 99, 250: 229, 500: 429, 1000: 799 },
  },
  {
    id: 'muslo-pollo',
    name: 'Tiritas de muslo de pollo',
    short: 'Su nuevo premio para compartir contigo.',
    category: 'Deshidratados',
    tag: 'Nuevo · sin hueso',
    image: -1,
    imageUrl: '/images/muslo-pollo.webp',
    description:
      'Carne de muslo de pollo sin hueso ni piel, deshidratada en tiritas. Una alternativa para quienes prefieren premios de carne. Divide las tiras en bocados adecuados antes de ofrecerlas.',
    ingredients: 'Carne de muslo de pollo sin hueso ni piel. Contiene pollo.',
    texture: 'Fibrosa · tiras de tamaño variable',
    prices: { 50: 69, 100: 119, 250: 279, 500: 529, 1000: 999 },
  },
  {
    id: 'galletas-higado',
    name: 'Galletas de hígado y trigo',
    short: 'Pequeños bocados. Grandes momentos.',
    category: 'Galletas',
    tag: 'Para cada paseo',
    image: 0,
    description:
      'Bocados crujientes elaborados con hígado de res y harina de trigo. Una recompensa para acompañar sus paseos, juegos y nuevos aprendizajes.',
    ingredients:
      'Hígado de res y harina de trigo. Contiene trigo. Consulta la receta completa y los alérgenos del lote al confirmar tu pedido.',
    texture: 'Crujiente · fácil de porcionar',
    prices: { 50: 39, 100: 69, 250: 159, 500: 289, 1000: 529 },
  },
  {
    id: 'traquea-res',
    name: 'Tráquea de res',
    short: 'Un ratito para saborear.',
    category: 'Masticables',
    tag: 'Para masticar',
    image: 1,
    description:
      'Piezas de tráquea de res deshidratada para disfrutar momentos de masticación. Su forma y tamaño varían naturalmente; cada bolsa se vende por peso neto.',
    ingredients: 'Tráquea de res.',
    texture: 'Firme · piezas de tamaño variable',
    prices: { 50: 59, 100: 109, 250: 249, 500: 459, 1000: 849 },
  },
  {
    id: 'higado-res',
    name: 'Hígado de res',
    short: 'Mucho sabor en cada lámina.',
    category: 'Deshidratados',
    tag: 'Un ingrediente',
    image: 2,
    description:
      'Láminas de hígado de res deshidratado con sabor intenso y textura crujiente. Divide las piezas de acuerdo con el tamaño de tu perro.',
    ingredients: 'Hígado de res.',
    texture: 'Crujiente · en láminas',
    prices: { 50: 55, 100: 99, 250: 229, 500: 419, 1000: 779 },
  },
  {
    id: 'pechuga-pollo',
    name: 'Pechuga de pollo',
    short: 'Así de simple. Así de rico.',
    category: 'Deshidratados',
    tag: 'Un ingrediente',
    image: 3,
    description:
      'Tiras de pechuga de pollo deshidratada de un solo ingrediente. Un premio sencillo para consentir a tu compañero en sus momentos favoritos.',
    ingredients: 'Pechuga de pollo.',
    texture: 'En tiras · fácil de porcionar',
    prices: { 50: 69, 100: 129, 250: 299, 500: 559, 1000: 1049 },
  },
  {
    id: 'pulmon-res',
    name: 'Pulmón de res',
    short: 'Ligero, crujiente y muy suyo.',
    category: 'Deshidratados',
    tag: 'Bocados ligeros',
    image: 4,
    description:
      'Bocados ligeros de pulmón de res deshidratado. Una opción práctica para dividir en pequeñas recompensas durante los paseos y el entrenamiento.',
    ingredients: 'Pulmón de res.',
    texture: 'Poroso · ligero y crujiente',
    prices: { 50: 49, 100: 89, 250: 199, 500: 369, 1000: 679 },
  },
  {
    id: 'corazon-res',
    name: 'Corazón de res',
    short: 'Hecho para consentir de corazón.',
    category: 'Deshidratados',
    tag: 'Un ingrediente',
    image: 5,
    description:
      'Trocitos de corazón de res deshidratado para sumar variedad a sus premios. Sabor a res en cada bocado, en la presentación que mejor se adapte a ustedes.',
    ingredients: 'Corazón de res.',
    texture: 'Firme · en trocitos',
    prices: { 50: 59, 100: 109, 250: 249, 500: 469, 1000: 879 },
  },
  {
    id: 'mollejas-pollo',
    name: 'Mollejas de pollo',
    short: 'Bocados pequeños, sabor de sobra.',
    category: 'Deshidratados',
    tag: 'Un ingrediente',
    image: 6,
    description:
      'Trocitos de molleja de pollo deshidratada para variar los premios de cada día. Su textura firme permite ofrecer bocados pequeños según el tamaño y la forma de masticar de tu perro.',
    ingredients: 'Mollejas de pollo.',
    texture: 'Firme · en bocados',
    prices: { 50: 59, 100: 109, 250: 249, 500: 469, 1000: 879 },
  },
  {
    id: 'higado-pollo',
    name: 'Hígado de pollo',
    short: 'Un favorito para nuevos trucos.',
    category: 'Deshidratados',
    tag: 'Para recompensar',
    image: 7,
    description:
      'Piezas de hígado de pollo deshidratado, de sabor intenso y fáciles de dividir. Una alternativa para ofrecer pequeñas recompensas en los momentos que comparten.',
    ingredients: 'Hígado de pollo.',
    texture: 'Crujiente · piezas pequeñas',
    prices: { 50: 49, 100: 89, 250: 199, 500: 369, 1000: 679 },
  },
  {
    id: 'tendon-res',
    name: 'Tendón de res',
    short: 'Para sus ratitos de masticación.',
    category: 'Masticables',
    tag: 'Textura firme',
    image: 8,
    description:
      'Tiras de tendón de res deshidratado de textura firme y fibrosa. Elige piezas adecuadas para tu perro y ofrécelas siempre bajo supervisión. Se vende por peso; las piezas pueden variar.',
    ingredients: 'Tendón de res.',
    texture: 'Firme y fibroso · en tiras',
    prices: { 50: 65, 100: 119, 250: 279, 500: 519, 1000: 979 },
  },
  {
    id: 'oreja-cerdo',
    name: 'Oreja de cerdo',
    short: 'Un premio para disfrutar sin prisa.',
    category: 'Masticables',
    tag: 'Para masticar',
    image: 9,
    description:
      'Oreja de cerdo deshidratada, en piezas o cortes según la presentación. Una opción de textura firme para momentos de masticación supervisada. El gramaje no equivale a un número fijo de orejas.',
    ingredients: 'Oreja de cerdo.',
    texture: 'Firme · piezas o cortes',
    prices: { 50: 59, 100: 109, 250: 249, 500: 469, 1000: 879 },
  },
  {
    id: 'camote',
    name: 'Camote deshidratado',
    short: 'Otra forma de consentir.',
    category: 'Vegetales',
    tag: 'Un ingrediente',
    image: 10,
    description:
      'Rodajas de camote deshidratado con su color y sabor característicos. Una opción vegetal para sumar variedad a sus premios, servida en trozos adecuados para tu perro.',
    ingredients: 'Camote.',
    texture: 'En rodajas · firme',
    prices: { 50: 45, 100: 79, 250: 179, 500: 329, 1000: 599 },
  },
  {
    id: 'galletas-calabaza',
    name: 'Galletas de calabaza y avena',
    short: 'Un crujido que sabe a cariño.',
    category: 'Galletas',
    tag: 'Nuevo sabor',
    image: 11,
    description:
      'Galletas crujientes de calabaza y avena para acompañar sus paseos y tardes de juego. Divide cada galleta en pequeños bocados y comparte un momento especial.',
    ingredients:
      'Calabaza y avena. Consulta la receta completa y los alérgenos del lote al confirmar tu pedido. No se declara libre de gluten.',
    texture: 'Crujiente · fácil de porcionar',
    prices: { 50: 39, 100: 69, 250: 159, 500: 289, 1000: 529 },
  },
];
export const money = (n: number) =>
  new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(n);
export const weightLabel = (n: number) => (n === 1000 ? '1 kg' : `${n} g`);
export const WHATSAPP = '523931080571';
export const MX_STATES = [
  'Aguascalientes',
  'Baja California',
  'Baja California Sur',
  'Campeche',
  'Chiapas',
  'Chihuahua',
  'Ciudad de México',
  'Coahuila',
  'Colima',
  'Durango',
  'Estado de México',
  'Guanajuato',
  'Guerrero',
  'Hidalgo',
  'Jalisco',
  'Michoacán',
  'Morelos',
  'Nayarit',
  'Nuevo León',
  'Oaxaca',
  'Puebla',
  'Querétaro',
  'Quintana Roo',
  'San Luis Potosí',
  'Sinaloa',
  'Sonora',
  'Tabasco',
  'Tamaulipas',
  'Tlaxcala',
  'Veracruz',
  'Yucatán',
  'Zacatecas',
];
