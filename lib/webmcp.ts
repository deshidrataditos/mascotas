import { products, WEIGHTS, type Weight } from './catalog.ts';
import { addToCart, totalsFor, type CartItem } from './commerce.ts';
type Tool = {
  name: string;
  title: string;
  description: string;
  inputSchema: object;
  annotations: { readOnlyHint: boolean; untrustedContentHint: boolean };
  execute: (input: unknown) => unknown;
};
export type ModelContext = {
  registerTool: (
    tool: Tool,
    options: { signal: AbortSignal },
  ) => void | Promise<void>;
};
export function registerStoreTools(
  context: ModelContext,
  adapter: { read: () => CartItem[]; write: (cart: CartItem[]) => void },
) {
  const lifetime = new AbortController();
  const tools: Tool[] = [
    {
      name: 'read_colitas_store',
      title: 'Consultar catálogo y carrito',
      description:
        'Devuelve productos, precios MXN, presentaciones y el carrito actual. Solo consulta.',
      inputSchema: {
        type: 'object',
        properties: {},
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true, untrustedContentHint: false },
      execute: () => ({
        products: products.map(({ id, name, category, prices }) => ({
          id,
          name,
          category,
          prices,
        })),
        cart: adapter.read(),
        totals: totalsFor(adapter.read()),
        shipping: { fee: 200, freeWhenSubtotalGreaterThan: 2500 },
        orderMethod: 'Solicitud por WhatsApp; sin pago en línea',
      }),
    },
    {
      name: 'add_colitas_cart_items',
      title: 'Agregar premios al carrito',
      description:
        'Agrega productos y presentaciones al carrito visible. No envía pedidos ni realiza pagos. Todas las entradas deben ser válidas para aplicar el cambio.',
      inputSchema: {
        type: 'object',
        additionalProperties: false,
        required: ['items'],
        properties: {
          items: {
            type: 'array',
            minItems: 1,
            maxItems: 60,
            items: {
              type: 'object',
              additionalProperties: false,
              required: ['id', 'weight', 'quantity'],
              properties: {
                id: { type: 'string', enum: products.map((p) => p.id) },
                weight: { type: 'integer', enum: [...WEIGHTS] },
                quantity: { type: 'integer', minimum: 1, maximum: 99 },
              },
            },
          },
        },
      },
      annotations: { readOnlyHint: false, untrustedContentHint: false },
      execute: (input: unknown) => {
        if (
          !input ||
          typeof input !== 'object' ||
          !('items' in input) ||
          !Array.isArray(input.items) ||
          input.items.length < 1 ||
          input.items.length > 60 ||
          Object.keys(input).some((k) => k !== 'items')
        )
          throw new Error('Se requiere una lista de 1 a 60 productos.');
        let next = adapter.read();
        for (const row of input.items) {
          if (
            !row ||
            typeof row !== 'object' ||
            Object.keys(row).some(
              (k) => !['id', 'weight', 'quantity'].includes(k),
            ) ||
            typeof row.id !== 'string' ||
            !Number.isInteger(row.weight) ||
            !Number.isInteger(row.quantity)
          )
            throw new Error('Producto, gramaje o cantidad no válidos.');
          next = addToCart(next, row.id, row.weight as Weight, row.quantity);
        }
        adapter.write(next);
        return {
          cart: adapter.read(),
          totals: totalsFor(adapter.read()),
          status: 'carrito_actualizado',
        };
      },
    },
  ];
  for (const tool of tools)
    try {
      void Promise.resolve(
        context.registerTool(tool, { signal: lifetime.signal }),
      ).catch(() => {});
    } catch {
      /* Progressive enhancement: normal controls remain available. */
    }
  return () => lifetime.abort();
}
