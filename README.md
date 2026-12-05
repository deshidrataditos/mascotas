# Colitas Felices

Tienda de premios deshidratados para perros y pasteles personalizados para perros y gatos, en español de México. Incluye 14 productos de premios, 70 presentaciones, fichas de producto, filtros por categoría, carrito persistente en el dispositivo, vista previa y checkout de envío nacional o recogida de pasteles en La Barca, Jalisco. Los pedidos se solicitan por WhatsApp al **+52 393 108 0571**.

## Iniciar

Requisitos: Node.js 24 LTS y pnpm 11.19.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abre la dirección local que imprime el servidor. Si tu equipo usa un certificado corporativo de Windows, Node 24 permite `NODE_USE_SYSTEM_CA=1`; no desactives la verificación TLS.

## Verificar y construir

```sh
pnpm test
pnpm typecheck
pnpm build
pnpm start
```

Se conserva el proyecto generado con React 19, TypeScript, Vinext, Vite y los componentes shadcn disponibles. El resultado del build contiene un Worker compatible con Cloudflare y archivos públicos. El sitio no requiere base de datos ni credenciales de pago para el flujo de WhatsApp.

## Recorrido de compra

1. `/`: catálogo, selección de categoría y gramaje.
2. `/productos/[slug]`: ingredientes, descripción, textura y presentación.
3. `/carrito`: cantidades, eliminar, subtotal, envío y total.
4. `/pedido`: vista previa antes del checkout.
5. `/checkout`: contacto, dirección mexicana solo para envío, consentimiento y revisión final.
6. El cliente abre WhatsApp con su mensaje preparado y debe enviarlo. La empresa confirma existencias, entrega y pago.

No se cobra dinero, no se guarda un pedido en un servidor y no se marca como confirmado por abrir WhatsApp. El contacto y la dirección se conservan como borrador temporal en la sesión de la pestaña, con borrado explícito y sin persistir el consentimiento; el carrito almacena productos y, en pasteles, su personalización y fecha. La fecha de entrega y cobertura se confirman antes del pago.

## Reglas comerciales

- Moneda: MXN.
- Carrito vacío: $0 de envío y $0 total.
- Solo premios: subtotal mayor que $0 y menor o igual a **$2,500**: envío **$200**.
- Solo premios: subtotal estrictamente mayor a **$2,500**: envío **gratis**.
- Gramajes: 50, 100, 250, 500 y 1,000 g. El precio proviene del catálogo, nunca del almacenamiento del cliente.
- Máximo de 99 bolsas por producto y presentación; cantidades mayores se consultan por WhatsApp.
- Precios y surtido son una propuesta inicial pendiente de validar con la empresa. Las imágenes de premios son ilustrativas generadas con IA. El logo y la foto del pastel son de la empresa.

## Editar la tienda

- `lib/catalog.ts`: productos, precios, descripciones, estados y WhatsApp.
- `lib/cakes.ts` y `app/pasteles`: precios confirmados, opciones, restricciones y personalizador.
- `lib/commerce.ts`: cálculo, validación, normalización y mensaje del pedido.
- `app/storefront.tsx`: navegación, catálogo y carrito compartido.
- `app/purchase.tsx`: producto, carrito, revisión y checkout.
- `app/globals.css`: identidad visual y comportamiento adaptable.
- `app/envios`, `app/nosotros`, `app/privacidad`: contenido informativo.
- `public/images`: fotografías conceptuales optimizadas en WebP.
- `docs/OPERACION.md`: precios propuestos, fuentes y datos de negocio pendientes.

## GitHub y publicación

Repositorio del negocio: [deshidrataditos/mascotas](https://github.com/deshidrataditos/mascotas). Incluye `.gitignore`, dependencias bloqueadas y validación automática en `.github/workflows/ci.yml`. No contiene claves de pago. No incluyas tokens en el código ni en las direcciones remotas.

El alojamiento actual utiliza Sites; `.openai/hosting.json` identifica esa instancia. El remoto de Sites, si está configurado, es distinto del repositorio GitHub del negocio. **GitHub Pages no ejecuta el Worker**: para publicar esta versión desde GitHub debe usarse un destino compatible con Workers, o desarrollar una exportación estática expresamente. Tener el código en GitHub no equivale a activar pagos o publicar una tienda abierta al público.

`.github/workflows/ci.yml` valida cambios y no publica automáticamente. El aviso de privacidad integral, la identidad comercial, los costos y recetas definitivos, la paquetería y los plazos necesitan confirmación antes de abrir a clientes reales. Consulta `docs/OPERACION.md`.

## Comprobaciones

Las pruebas cubren la frontera de envío $2,500, normalización de carrito manipulado, combinación de variantes, límites de cantidad, validación mexicana, consentimiento y codificación del resumen de WhatsApp. La integración WebMCP es opcional: las pruebas comprueban su contrato con un contexto simulado; no equivalen a validación en un navegador con soporte nativo.

## Pasteles y compromiso social

Pasteles: **10 cm $220**, **14 cm $350** con galleta de hueso personalizada. Solo recogida sin costo en La Barca, Jalisco, con al menos 2 días de anticipación y disponibilidad por confirmar. El carrito conserva nombre, especie, ingredientes, color, fecha y restricciones. Si contiene un pastel, todos los artículos pasan a recogida; para enviar premios se solicita otro pedido. La aplicación bloquea ingredientes marcados a evitar, exige confirmar tolerancia a lácteos y detiene fechas vencidas. No diagnostica alergias ni garantiza ausencia de trazas.

Se reservan **5% de ventas pagadas de productos**, excluyendo envío y ajustando devoluciones/cancelaciones, para campañas de apoyo a perritos en situación de calle. No añade cargos ni hace transferencias automáticas. No se han declarado donaciones realizadas.

## Auditoría de interfaz

Consulta [el informe de auditoría y validación](docs/AUDITORIA-UI-2026-12-04.md) y la lámina editable de ArtCraft en docs/design/.
