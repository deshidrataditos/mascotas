export const CAKE_ID = 'pastel-personalizado';
export const CAKE_SIZES = [10, 14] as const;
export type CakeSize = (typeof CAKE_SIZES)[number];
export const CAKE_PRICES: Record<CakeSize, number> = { 10: 220, 14: 350 };
export const cakeVisual = {
  name: 'Pastel personalizado',
  category: 'Repostería por encargo',
  image: -1,
  imageUrl: '/images/pastel-chito.webp',
};
export const ALLERGENS = [
  { id: 'pollo', label: 'Pollo' },
  { id: 'res', label: 'Res' },
  { id: 'pescado', label: 'Pescado' },
  { id: 'trigo', label: 'Trigo' },
  { id: 'avena', label: 'Avena' },
  { id: 'lacteos', label: 'Lácteos' },
  { id: 'cacahuate', label: 'Cacahuate' },
  { id: 'papa', label: 'Papa' },
  { id: 'arroz', label: 'Arroz' },
] as const;
export type Allergen = (typeof ALLERGENS)[number]['id'];
type Choice = {
  id: string;
  label: string;
  allergens: Allergen[];
  note?: string;
};
export const PROTEINS: Choice[] = [
  {
    id: 'pollo',
    label: 'Pollo cocido',
    allergens: ['pollo'],
    note: 'Sin huesos ni condimentos.',
  },
  {
    id: 'higado-res',
    label: 'Hígado de res',
    allergens: ['res'],
    note: 'Receta y cantidad sujetas a revisión.',
  },
  {
    id: 'atun',
    label: 'Atún',
    allergens: ['pescado'],
    note: 'Preparación y cantidad sujetas a revisión, especialmente en gatos.',
  },
];
export const FLOURS: Choice[] = [
  { id: 'avena', label: 'Avena', allergens: ['avena'] },
  { id: 'integral', label: 'Trigo integral', allergens: ['trigo'] },
  { id: 'trigo', label: 'Trigo blanco', allergens: ['trigo'] },
  { id: 'arroz', label: 'Arroz', allergens: ['arroz'] },
];
export const COVERS: Choice[] = [
  {
    id: 'papa',
    label: 'Puré de papa sin lácteos',
    allergens: ['papa'],
    note: 'Papa bien cocida con agua, sin condimentos.',
  },
  {
    id: 'papa-yogur',
    label: 'Papa y yogur griego',
    allergens: ['papa', 'lacteos'],
  },
  {
    id: 'queso-yogur',
    label: 'Queso crema light y yogur griego',
    allergens: ['lacteos'],
  },
  {
    id: 'mani-yogur',
    label: 'Crema de cacahuate y yogur griego',
    allergens: ['cacahuate', 'lacteos'],
    note: 'La crema debe ser sin xilitol; revisar la tolerancia a la grasa.',
  },
  { id: 'sin', label: 'Sin cobertura', allergens: [] },
];
export const COLORS = [
  { id: 'natural', label: 'Sin colorante', hex: '#efe3cc' },
  { id: 'rosa', label: 'Rosa', hex: '#eaa8bb' },
  { id: 'azul', label: 'Azul', hex: '#93c9d8' },
  { id: 'amarillo', label: 'Amarillo', hex: '#e8c66e' },
  { id: 'purpura', label: 'Púrpura', hex: '#b6a0c9' },
  { id: 'verde', label: 'Verde', hex: '#9db891' },
] as const;
export type CakeConfig = {
  species: 'perro' | 'gato';
  protein: string;
  flour: string;
  cover: string;
  color: string;
  petName: string;
  date: string;
  avoid: Allergen[];
  specialDiet: boolean;
  dairyTolerance: boolean;
  acknowledged: boolean;
};
export const emptyCake: CakeConfig = {
  species: 'perro',
  protein: 'pollo',
  flour: 'avena',
  cover: 'papa',
  color: 'natural',
  petName: '',
  date: '',
  avoid: [],
  specialDiet: false,
  dairyTolerance: false,
  acknowledged: false,
};
export function minimumCakeDate(now = new Date()) {
  const local = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Mexico_City',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
  const day = new Date(local + 'T12:00:00Z');
  day.setUTCDate(day.getUTCDate() + 2);
  return day.toISOString().slice(0, 10);
}
export const cakeChoiceLabel = (
  choices: readonly { id: string; label: string }[],
  id: string,
) => choices.find((c) => c.id === id)?.label || id;
export function cakeAllergens(cake: CakeConfig): Allergen[] {
  return [
    ...new Set(
      [...PROTEINS, ...FLOURS, ...COVERS]
        .filter(
          (c) =>
            (PROTEINS.includes(c) && c.id === cake.protein) ||
            (FLOURS.includes(c) && c.id === cake.flour) ||
            (COVERS.includes(c) && c.id === cake.cover),
        )
        .flatMap((c) => c.allergens),
    ),
  ];
}
export function validateCake(
  value: unknown,
  { checkDate = true, now = new Date() } = {},
) {
  const errors: Record<string, string> = {};
  if (!value || typeof value !== 'object')
    return { cake: 'Completa la personalización.' };
  const c = value as CakeConfig;
  if (!['perro', 'gato'].includes(c.species))
    errors.species = 'Elige perro o gato.';
  for (const [key, choices] of [
    ['protein', PROTEINS],
    ['flour', FLOURS],
    ['cover', COVERS],
    ['color', COLORS],
  ] as const)
    if (!choices.some((v) => v.id === c[key]))
      errors[key] = 'Selecciona una opción válida.';
  if (
    typeof c.petName !== 'string' ||
    !c.petName.trim() ||
    c.petName.trim().length > 24 ||
    /[\r\n]/.test(c.petName)
  )
    errors.petName = 'Escribe su nombre (máximo 24 caracteres).';
  if (
    typeof c.date !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(c.date) ||
    Number.isNaN(Date.parse(c.date + 'T12:00:00Z')) ||
    new Date(c.date + 'T12:00:00Z').toISOString().slice(0, 10) !== c.date
  )
    errors.date = 'Elige una fecha válida.';
  else if (checkDate && c.date < minimumCakeDate(now))
    errors.date =
      'Necesitamos al menos 2 días de anticipación. Actualiza la fecha del pastel.';
  if (
    !Array.isArray(c.avoid) ||
    c.avoid.some((v) => !ALLERGENS.some((a) => a.id === v))
  )
    errors.avoid = 'Revisa los ingredientes que debe evitar.';
  else {
    const conflict = cakeAllergens(c).filter((a) => c.avoid.includes(a));
    if (conflict.length)
      errors.avoid =
        'Tu selección contiene ' +
        conflict.map((a) => cakeChoiceLabel(ALLERGENS, a)).join(', ') +
        '. Cambia los ingredientes.';
  }
  if (c.cover === 'sin' && c.color !== 'natural')
    errors.color = 'Sin cobertura, selecciona sin colorante.';
  if (
    typeof c.specialDiet !== 'boolean' ||
    typeof c.dairyTolerance !== 'boolean'
  )
    errors.cake = 'Revisa las indicaciones de tu mascota.';
  if (cakeAllergens(c).includes('lacteos') && c.dairyTolerance !== true)
    errors.dairyTolerance =
      'Confirma que tu mascota tolera los lácteos o elige otra cobertura.';
  if (c.acknowledged !== true)
    errors.acknowledged =
      'Confirma que has revisado los ingredientes y las condiciones del encargo.';
  return errors;
}
export function normalizeCake(value: unknown): CakeConfig | null {
  if (Object.keys(validateCake(value, { checkDate: false })).length)
    return null;
  const c = value as CakeConfig;
  return {
    species: c.species,
    protein: c.protein,
    flour: c.flour,
    cover: c.cover,
    color: c.color,
    petName: c.petName.trim(),
    date: c.date,
    avoid: [...new Set(c.avoid)].sort(),
    specialDiet: c.specialDiet,
    dairyTolerance: c.dairyTolerance,
    acknowledged: true,
  };
}
export function cakeDetails(c: CakeConfig) {
  return [
    `Para ${c.petName} · ${c.species === 'gato' ? 'Gato' : 'Perro'}`,
    `${cakeChoiceLabel(PROTEINS, c.protein)} · Harina de ${cakeChoiceLabel(FLOURS, c.flour).toLowerCase()}`,
    `Cobertura: ${cakeChoiceLabel(COVERS, c.cover)}`,
    `Color: ${cakeChoiceLabel(COLORS, c.color)}`,
    `Fecha solicitada: ${c.date}`,
    ...(c.avoid.length
      ? [
          `Evitar: ${c.avoid.map((a) => cakeChoiceLabel(ALLERGENS, a)).join(', ')}`,
        ]
      : []),
    ...(c.specialDiet
      ? ['Sigue dieta veterinaria: revisar antes de preparar.']
      : []),
    ...(c.protein !== 'pollo'
      ? ['Proteína sujeta a revisión de receta y porción.']
      : []),
  ];
}
