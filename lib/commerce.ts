import {
  products,
  WEIGHTS,
  WHATSAPP,
  MX_STATES,
  money,
  weightLabel,
  type Weight,
} from './catalog.ts';
import {
  CAKE_ID,
  CAKE_SIZES,
  CAKE_PRICES,
  cakeVisual,
  normalizeCake,
  validateCake,
  cakeDetails,
  type CakeConfig,
  type CakeSize,
} from './cakes.ts';
export type CatalogCartItem = { id: string; weight: Weight; quantity: number };
export type CakeCartItem = {
  id: typeof CAKE_ID;
  size: CakeSize;
  quantity: number;
  cake: CakeConfig;
};
export type CartItem = CatalogCartItem | CakeCartItem;
export const MAX_QUANTITY = 99;
export const FREE_SHIPPING_THRESHOLD = 2500;
export const SHIPPING_FEE = 200;
export const isCakeItem = (item: CartItem): item is CakeCartItem =>
  'cake' in item && item.id === CAKE_ID;
export const hasCake = (cart: CartItem[]) => cart.some(isCakeItem);
export function cartItemKey(item: CartItem) {
  return isCakeItem(item)
    ? JSON.stringify([item.id, item.size, normalizeCake(item.cake)])
    : `${item.id}:${item.weight}`;
}
export function normalizeCart(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];
  const result: CartItem[] = [];
  for (const row of value.slice(0, 1000)) {
    if (
      !row ||
      typeof row !== 'object' ||
      !Number.isInteger(row.quantity) ||
      row.quantity < 1
    )
      continue;
    let item: CartItem;
    if (row.id === CAKE_ID) {
      const cake = normalizeCake(row.cake);
      if (!cake || !CAKE_SIZES.includes(row.size)) continue;
      item = {
        id: CAKE_ID,
        size: row.size,
        quantity: Math.min(10, row.quantity),
        cake,
      };
    } else {
      if (
        !products.some((p) => p.id === row.id) ||
        !WEIGHTS.includes(row.weight)
      )
        continue;
      item = {
        id: row.id,
        weight: row.weight,
        quantity: Math.min(MAX_QUANTITY, row.quantity),
      };
    }
    const existing = result.find((r) => cartItemKey(r) === cartItemKey(item));
    if (existing)
      existing.quantity = Math.min(
        isCakeItem(item) ? 10 : MAX_QUANTITY,
        existing.quantity + item.quantity,
      );
    else result.push(item);
  }
  return result;
}
export function addToCart(
  cart: CartItem[],
  id: string,
  weight: Weight,
  quantity = 1,
): CartItem[] {
  if (
    !products.some((p) => p.id === id) ||
    !WEIGHTS.includes(weight) ||
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > MAX_QUANTITY
  )
    throw new Error('Producto, presentación o cantidad no válidos.');
  const current = normalizeCart(cart);
  const existing = current.find(
    (i) => !isCakeItem(i) && i.id === id && i.weight === weight,
  );
  if ((existing?.quantity || 0) + quantity > MAX_QUANTITY)
    throw new Error(
      'Puedes agregar hasta 99 bolsas por presentación. Para pedidos mayores, escríbenos por WhatsApp.',
    );
  return normalizeCart([...current, { id, weight, quantity }]);
}
export function addCakeToCart(
  cart: CartItem[],
  size: CakeSize,
  config: CakeConfig,
  quantity = 1,
  now = new Date(),
): CartItem[] {
  const errors = validateCake(config, { now });
  if (Object.keys(errors).length) throw new Error(Object.values(errors)[0]);
  if (
    !CAKE_SIZES.includes(size) ||
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > 10
  )
    throw new Error('Elige un tamaño y una cantidad válidos.');
  const cake = normalizeCake(config)!;
  const next: CakeCartItem = { id: CAKE_ID, size, quantity, cake };
  const current = normalizeCart(cart);
  const existing = current.find((i) => cartItemKey(i) === cartItemKey(next));
  if ((existing?.quantity || 0) + quantity > 10)
    throw new Error(
      'Para más de 10 pasteles iguales, consulta disponibilidad por WhatsApp.',
    );
  return normalizeCart([...current, next]);
}
export function cartLine(item: CartItem) {
  if (isCakeItem(item))
    return {
      ...cakeVisual,
      id: CAKE_ID,
      name: `Pastel para ${item.cake.petName}`,
      presentation: `${item.size} cm de diámetro`,
      unitPrice: CAKE_PRICES[item.size],
      href: '/pasteles',
      details: [
        ...cakeDetails(item.cake),
        ...(item.size === 14
          ? ['Incluye galleta en forma de hueso personalizada.']
          : []),
      ],
    };
  const p = products.find((p) => p.id === item.id);
  if (!p) throw new Error('Producto no disponible.');
  return {
    ...p,
    presentation: weightLabel(item.weight),
    unitPrice: p.prices[item.weight],
    href: `/productos/${p.id}`,
    details: [] as string[],
  };
}
export function shippingFor(subtotal: number) {
  return subtotal <= 0
    ? 0
    : subtotal > FREE_SHIPPING_THRESHOLD
      ? 0
      : SHIPPING_FEE;
}
export function totalsFor(cart: CartItem[]) {
  const items = normalizeCart(cart);
  const subtotal = items.reduce(
    (sum, item) => sum + cartLine(item).unitPrice * item.quantity,
    0,
  );
  const shipping = hasCake(items) ? 0 : shippingFor(subtotal);
  return {
    subtotal,
    shipping,
    total: subtotal + shipping,
    count: items.reduce((sum, r) => sum + r.quantity, 0),
  };
}
export function cakeCartErrors(cart: CartItem[], now = new Date()) {
  return cart
    .filter(isCakeItem)
    .flatMap((i) =>
      Object.values(validateCake(i.cake, { now })).map(
        (message) => `${i.cake.petName}: ${message}`,
      ),
    );
}
export type ShippingData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  postalCode: string;
  state: string;
  city: string;
  municipality: string;
  neighborhood: string;
  street: string;
  exterior: string;
  interior: string;
  references: string;
  notes: string;
  consent: boolean;
};
export const emptyShipping: ShippingData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  postalCode: '',
  state: '',
  city: '',
  municipality: '',
  neighborhood: '',
  street: '',
  exterior: '',
  interior: '',
  references: '',
  notes: '',
  consent: false,
};
export function validateShipping(data: ShippingData, { pickup = false } = {}) {
  if (!data || typeof data !== 'object')
    return { firstName: 'Completa tus datos de contacto.' };
  const errors: Partial<Record<keyof ShippingData, string>> = {};
  const required: (keyof ShippingData)[] = pickup
    ? ['firstName', 'lastName', 'email', 'phone']
    : [
        'firstName',
        'lastName',
        'email',
        'phone',
        'postalCode',
        'state',
        'city',
        'municipality',
        'neighborhood',
        'street',
        'exterior',
      ];
  for (const key of required)
    if (typeof data[key] !== 'string' || !(data[key] as string).trim())
      errors[key] = 'Completa este campo.';
  if (
    typeof data.email !== 'string' ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())
  )
    errors.email = 'Escribe un correo válido.';
  if (
    typeof data.phone !== 'string' ||
    !/^\d{10}$/.test(data.phone.replace(/[\s()-]/g, ''))
  )
    errors.phone = 'Escribe un teléfono de 10 dígitos.';
  if (!pickup && !/^\d{5}$/.test(data.postalCode))
    errors.postalCode = 'El código postal debe tener 5 dígitos.';
  if (!pickup && !MX_STATES.includes(data.state))
    errors.state = 'Selecciona un estado de México.';
  if (data.consent !== true)
    errors.consent = 'Autoriza compartir tus datos del pedido por WhatsApp.';
  for (const key of Object.keys(emptyShipping) as (keyof ShippingData)[]) {
    const value = data[key];
    if (key !== 'consent' && typeof value !== 'string')
      errors[key] = 'Escribe un valor válido.';
    else if (typeof value === 'string' && value.length > 500)
      errors[key] = 'Usa un máximo de 500 caracteres.';
  }
  return errors;
}
const cleanLine = (s: string) => s.trim().replace(/[\r\n]+/g, ' ');
export function whatsappOrder(cart: CartItem[], data: ShippingData) {
  const items = normalizeCart(cart);
  if (!items.length) throw new Error('Agrega productos a tu carrito.');
  const pickup = hasCake(items);
  if (Object.keys(validateShipping(data, { pickup })).length)
    throw new Error('Revisa tus datos del pedido.');
  const stale = cakeCartErrors(items);
  if (stale.length) throw new Error(stale[0]);
  const total = totalsFor(items);
  const delivery = pickup
    ? [
        'RECOGIDA EN LA BARCA, JALISCO',
        'Todo el pedido se recoge junto con el pastel. Confirmar dirección, fecha y horario.',
      ]
    : [
        `${cleanLine(data.street)} ${cleanLine(data.exterior)}${data.interior.trim() ? `, interior ${cleanLine(data.interior)}` : ''}`,
        `Colonia: ${cleanLine(data.neighborhood)}`,
        `${cleanLine(data.city)}, ${cleanLine(data.municipality)}, ${cleanLine(data.state)}`,
        `C.P. ${data.postalCode}, México`,
        ...(data.references.trim()
          ? [`Referencias: ${cleanLine(data.references)}`]
          : []),
      ];
  const lines = [
    '¡Hola, Colitas Felices! Quiero solicitar este pedido:',
    '',
    ...items.flatMap((i) => {
      const p = cartLine(i);
      return [
        `${i.quantity} × ${p.name} (${p.presentation}) — ${money(p.unitPrice * i.quantity)}`,
        ...p.details.map((d) => '  ' + cleanLine(d)),
      ];
    }),
    '',
    `Subtotal: ${money(total.subtotal)} MXN`,
    pickup
      ? 'Recogida en La Barca: sin costo'
      : `Envío: ${total.shipping === 0 ? 'Gratis' : money(total.shipping) + ' MXN'}`,
    `Total: ${money(total.total)} MXN`,
    '',
    'DATOS DE CONTACTO',
    `${cleanLine(data.firstName)} ${cleanLine(data.lastName)}`,
    `Teléfono: ${cleanLine(data.phone)}`,
    `Correo: ${cleanLine(data.email)}`,
    ...delivery,
    ...(data.notes.trim() ? [`Notas: ${cleanLine(data.notes)}`] : []),
    '',
    'Solicito confirmar disponibilidad, fecha de entrega y forma de pago. Este mensaje no constituye un pago ni una confirmación de compra.',
  ];
  return {
    message: lines.join('\n'),
    url: `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`,
  };
}
