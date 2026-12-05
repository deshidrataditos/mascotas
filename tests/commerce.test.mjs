import test from 'node:test';
import assert from 'node:assert/strict';
import { products, WEIGHTS, MX_STATES } from '../lib/catalog.ts';
import {
  shippingFor,
  totalsFor,
  normalizeCart,
  addToCart,
  emptyShipping,
  validateShipping,
  whatsappOrder,
} from '../lib/commerce.ts';
import {
  emptyCake,
  minimumCakeDate,
  validateCake,
  normalizeCake,
} from '../lib/cakes.ts';
import {
  addCakeToCart,
  cartItemKey,
  cartLine,
  cakeCartErrors,
} from '../lib/commerce.ts';
import { registerStoreTools } from '../lib/webmcp.ts';
const address = {
  ...emptyShipping,
  firstName: 'María',
  lastName: 'Prueba',
  email: 'maria@example.com',
  phone: '3312345678',
  postalCode: '01234',
  state: 'Jalisco',
  city: 'Localidad de prueba',
  municipality: 'Municipio de prueba',
  neighborhood: 'Colonia de prueba',
  street: 'Calle de prueba',
  exterior: '12',
  interior: 'B',
  references: 'Puerta & jardín',
  consent: true,
};
test('shipping is free strictly above 2500, including decimal boundaries', () => {
  assert.equal(shippingFor(0), 0);
  assert.equal(shippingFor(2499), 200);
  assert.equal(shippingFor(2500), 200);
  assert.equal(shippingFor(2500.01), 0);
  assert.equal(shippingFor(2501), 0);
});
test('14 unique products, five positive price variants, lower per-gram volume prices', () => {
  assert.equal(products.length, 14);
  assert.equal(new Set(products.map((p) => p.id)).size, 14);
  assert.equal(new Set(products.map((p) => p.imageUrl || p.image)).size, 14);
  for (const p of products) {
    for (const w of WEIGHTS)
      assert.ok(Number.isInteger(p.prices[w]) && p.prices[w] > 0);
    for (let i = 1; i < WEIGHTS.length; i++) {
      assert.ok(p.prices[WEIGHTS[i]] > p.prices[WEIGHTS[i - 1]]);
      assert.ok(
        p.prices[WEIGHTS[i]] / WEIGHTS[i] <=
          p.prices[WEIGHTS[i - 1]] / WEIGHTS[i - 1],
      );
    }
  }
});
test('empty basket never charges shipping', () =>
  assert.deepEqual(totalsFor([]), {
    subtotal: 0,
    shipping: 0,
    total: 0,
    count: 0,
  }));
test('same product+weight merges; different weights stay separate', () => {
  let cart = addToCart([], 'galletas-higado', 100, 2);
  cart = addToCart(cart, 'galletas-higado', 100, 3);
  cart = addToCart(cart, 'galletas-higado', 50, 1);
  assert.equal(cart.length, 2);
  assert.equal(cart[0].quantity, 5);
  assert.deepEqual(totalsFor(cart), {
    subtotal: 384,
    shipping: 200,
    total: 584,
    count: 6,
  });
});
test('volume basket qualifies for free shipping; price is from catalog', () => {
  const cart = normalizeCart([
    { id: 'pechuga-pollo', weight: 1000, quantity: 3, price: 1 },
  ]);
  assert.deepEqual(totalsFor(cart), {
    subtotal: 3147,
    shipping: 0,
    total: 3147,
    count: 3,
  });
});
test('tampered storage rejects unknown products and quantities', () => {
  assert.deepEqual(normalizeCart(null), []);
  assert.deepEqual(
    normalizeCart([
      { id: 'nope', weight: 100, quantity: 1 },
      { id: 'higado-res', weight: 100, quantity: -2 },
      { id: 'higado-res', weight: 101, quantity: 2 },
      { id: 'higado-res', weight: 100, quantity: 1.5 },
      { id: 'higado-res', weight: 100, quantity: '2' },
    ]),
    [],
  );
  assert.equal(
    normalizeCart([{ id: 'higado-res', weight: 100, quantity: 1000000 }])[0]
      .quantity,
    99,
  );
});
test('adding beyond maximum intentionally fails and preserves basket', () => {
  const cart = addToCart([], 'traquea-res', 100, 99);
  assert.throws(() => addToCart(cart, 'traquea-res', 100, 1), /99/);
  assert.equal(cart[0].quantity, 99);
  for (const n of [0, -1, 1.5, 100, NaN])
    assert.throws(() => addToCart([], 'traquea-res', 100, n));
});
test('Mexico address validates, postal code keeps leading zero', () => {
  assert.deepEqual(validateShipping(address), {});
  assert.equal(MX_STATES.length, 32);
  assert.equal(
    Object.keys(validateShipping({ ...address, postalCode: '1234' })).includes(
      'postalCode',
    ),
    true,
  );
});
test('missing consent, wrong email, state, phone and oversized fields are rejected', () => {
  const e = validateShipping({
    ...address,
    consent: false,
    email: 'wrong',
    phone: '123',
    state: 'Texas',
    references: 'x'.repeat(501),
  });
  for (const key of ['consent', 'email', 'phone', 'state', 'references'])
    assert.ok(e[key]);
});
test('malformed null input produces validation errors rather than exception', () => {
  assert.ok(validateShipping(null).firstName);
  assert.ok(
    validateShipping({ ...address, email: null, phone: null, notes: null })
      .email,
  );
});
test('WhatsApp message encodes Unicode, ampersands and exact national destination', () => {
  const order = whatsappOrder(
    [{ id: 'galletas-higado', weight: 100, quantity: 2 }],
    address,
  );
  const url = new URL(order.url);
  assert.equal(url.origin, 'https://wa.me');
  assert.equal(url.pathname, '/523931080571');
  assert.equal(url.searchParams.get('text'), order.message);
  assert.match(order.message, /María Prueba/);
  assert.match(order.message, /Puerta & jardín/);
  assert.match(order.message, /Total: \$338 MXN/);
  assert.match(order.message, /C.P. 01234/);
  assert.match(order.message, /no constituye un pago/);
});
test('empty basket or invalid address cannot produce an order', () => {
  assert.throws(() => whatsappOrder([], address));
  assert.throws(() =>
    whatsappOrder([{ id: 'higado-res', weight: 100, quantity: 1 }], {
      ...address,
      consent: false,
    }),
  );
});
test('WebMCP contract: register tools, update same state, atomic failure, cleanup', () => {
  const registered = new Map();
  let state = [];
  let signal;
  const stop = registerStoreTools(
    {
      registerTool(tool, options) {
        registered.set(tool.name, tool);
        signal = options.signal;
      },
    },
    {
      read: () => state,
      write: (next) => {
        state = next;
      },
    },
  );
  assert.equal(registered.size, 2);
  const read = registered.get('read_colitas_store');
  const add = registered.get('add_colitas_cart_items');
  assert.equal(read.annotations.readOnlyHint, true);
  assert.equal(add.annotations.readOnlyHint, false);
  assert.equal(add.inputSchema.required[0], 'items');
  const result = add.execute({
    items: [{ id: 'camote', weight: 100, quantity: 2 }],
  });
  assert.equal(result.status, 'carrito_actualizado');
  assert.deepEqual(result.cart, state);
  assert.equal(read.execute({}).totals.subtotal, 158);
  const previous = structuredClone(state);
  assert.throws(() =>
    add.execute({
      items: [
        { id: 'camote', weight: 100, quantity: 1 },
        { id: 'bad', weight: 100, quantity: 1 },
      ],
    }),
  );
  assert.deepEqual(state, previous);
  assert.throws(() => add.execute({ items: [] }));
  stop();
  assert.equal(signal.aborted, true);
});

const validCake = {
  ...emptyCake,
  petName: 'Luna',
  date: minimumCakeDate(),
  acknowledged: true,
};
const pickupContact = {
  ...emptyShipping,
  firstName: 'María',
  lastName: 'Prueba',
  email: 'maria@example.com',
  phone: '3312345678',
  consent: true,
};
test('cake prices and personalization persist; different names and sizes stay separate', () => {
  let cart = addCakeToCart([], 10, validCake);
  cart = addCakeToCart(cart, 14, validCake);
  cart = addCakeToCart(cart, 10, {
    ...validCake,
    petName: 'Nala',
    species: 'gato',
  });
  assert.equal(cart.length, 3);
  assert.equal(new Set(cart.map(cartItemKey)).size, 3);
  assert.deepEqual(
    cart.map((c) => cartLine(c).unitPrice),
    [220, 350, 220],
  );
  assert.deepEqual(normalizeCart(JSON.parse(JSON.stringify(cart))), cart);
  assert.match(
    cartLine(cart[1]).details.join(' '),
    /galleta en forma de hueso/,
  );
  assert.deepEqual(totalsFor(cart), {
    subtotal: 790,
    shipping: 0,
    total: 790,
    count: 3,
  });
});
test('mixed basket is pickup, omits address, and restores shipping when cake removed', () => {
  const treats = addToCart([], 'corazones-pollo', 100, 1);
  const cart = addCakeToCart(treats, 14, { ...validCake, color: 'azul' });
  assert.deepEqual(validateShipping(pickupContact, { pickup: true }), {});
  assert.ok(validateShipping(pickupContact).postalCode);
  assert.ok(
    validateShipping({ ...pickupContact, consent: false }, { pickup: true })
      .consent,
  );
  assert.deepEqual(totalsFor(cart), {
    subtotal: 449,
    shipping: 0,
    total: 449,
    count: 2,
  });
  assert.equal(totalsFor(treats).shipping, 200);
  const order = whatsappOrder(cart, pickupContact);
  for (const term of [
    'La Barca',
    'Luna',
    '14 cm',
    'Azul',
    'galleta en forma de hueso',
    'sin costo',
  ])
    assert.ok(order.message.includes(term));
  assert.equal(order.message.includes('C.P.'), false);
  assert.equal(new URL(order.url).searchParams.get('text'), order.message);
});
test('cake validation blocks conflicting allergies and unacknowledged dairy', () => {
  for (const config of [
    { ...validCake, avoid: ['pollo'] },
    { ...validCake, flour: 'integral', avoid: ['trigo'] },
    {
      ...validCake,
      cover: 'mani-yogur',
      dairyTolerance: true,
      avoid: ['cacahuate'],
    },
  ])
    assert.ok(validateCake(config).avoid);
  assert.ok(validateCake({ ...validCake, cover: 'papa-yogur' }).dairyTolerance);
  assert.deepEqual(
    validateCake({ ...validCake, cover: 'papa-yogur', dairyTolerance: true }),
    {},
  );
  assert.ok(validateCake({ ...validCake, cover: 'sin', color: 'azul' }).color);
  assert.equal(normalizeCake({ ...validCake, species: 'ave' }), null);
  assert.throws(() =>
    addCakeToCart([], 10, { ...validCake, acknowledged: false }),
  );
});
test('cake lead time follows Mexico date; stale stored requests remain visible but cannot order', () => {
  assert.equal(minimumCakeDate(new Date('2026-09-11T05:00:00Z')), '2026-09-12');
  assert.equal(minimumCakeDate(new Date('2026-12-31T20:00:00Z')), '2027-01-02');
  assert.ok(validateCake({ ...validCake, date: '2026-02-30' }).date);
  const old = normalizeCart([
    {
      id: 'pastel-personalizado',
      size: 10,
      quantity: 1,
      cake: { ...validCake, date: '2020-01-01' },
    },
  ]);
  assert.equal(old.length, 1);
  assert.ok(cakeCartErrors(old).length);
  assert.throws(() => whatsappOrder(old, pickupContact));
});
test('cake limit and invalid sizes cannot bypass catalog; removed product is rejected', () => {
  const cart = addCakeToCart([], 10, validCake, 10);
  assert.throws(() => addCakeToCart(cart, 10, validCake));
  assert.throws(() => addCakeToCart([], 11, validCake));
  assert.equal(normalizeCart([{ ...cart[0], quantity: 999 }])[0].quantity, 10);
  assert.deepEqual(
    normalizeCart([{ id: 'polvo-hueso', weight: 100, quantity: 1 }]),
    [],
  );
  assert.throws(() => addToCart([], 'polvo-hueso', 100));
});
