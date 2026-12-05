# Propuesta comercial y preparación del lanzamiento

Actualizado: 10 de septiembre de 2026. Todos los importes son MXN. Este documento es para el equipo de Colitas Felices.

## Catálogo propuesto

| Producto                     | 50 g | 100 g | 250 g | 500 g | 1 kg |
| ---------------------------- | ---: | ----: | ----: | ----: | ---: |
| Galletas de hígado y trigo   |   39 |    69 |   159 |   289 |  529 |
| Tráquea de res               |   59 |   109 |   249 |   459 |  849 |
| Hígado de res                |   55 |    99 |   229 |   419 |  779 |
| Pechuga de pollo             |   69 |   129 |   299 |   559 | 1049 |
| Pulmón de res                |   49 |    89 |   199 |   369 |  679 |
| Corazón de res               |   59 |   109 |   249 |   469 |  879 |
| Mollejas de pollo            |   59 |   109 |   249 |   469 |  879 |
| Hígado de pollo              |   49 |    89 |   199 |   369 |  679 |
| Tendón de res                |   65 |   119 |   279 |   519 |  979 |
| Oreja de cerdo               |   59 |   109 |   249 |   469 |  879 |
| Camote deshidratado          |   45 |    79 |   179 |   329 |  599 |
| Galletas de calabaza y avena |   39 |    69 |   159 |   289 |  529 |

Estos precios son propuestas; no demuestran rentabilidad. Las referencias permiten comparar algunos productos semejantes, pero no sustituyen el costeo. La bolsa de 1 kg tiene menor precio por gramo; revisar que el descuento conserve margen. Para tendones y orejas, validar físicamente presentaciones y cortes de 50 g antes de ofrecerlas. No prometer un número fijo de piezas.

## Fuentes de mercado

Consulta del 8/09/2026; los precios pueden cambiar. Se consultaron tiendas originales, no reseñas de terceros.

- Mika & Mamba: hígado, pulmón, corazón y tráquea de res de 100 g, $110. https://mikaymamba.com/
- Haro Pets: hígado de res 100 g, $115. https://haropets.com.mx/product/higado-de-res-deshidratado-100grs/
- Doggy Treats: pechuga, variante mostrada 100 g, $180. https://doggytreats.mx/products/pechuga-bites
- Costco: pulmón The Pets Club 500 g, $369. https://www.costco.com.mx/Grocery/Grocery/Mascotas/The-Pets-Club-Pulmon-de-Res-para-Mascotas-500-g/p/648063
- Canela y Tomaso: mollejas PANXO 100 g, $179. https://www.canelaytomaso.com/product-page/panxo-mollejas-de-pollo-deshidratadas-100-g-pet-galaxy
- Teo Treats: hígado de pollo desde $55; gramajes 50/100/200 g, sin comprobar precio de cada variante. https://www.teotreats.com.mx/productos/higado-de-pollo-deshidratado/
- Pakini: tendón por tamaño, $59/$75/$85; no comparable por gramo sin peso. https://pakinitreats.com/products/tendon-de-res
- Prandy: oreja de cerdo, oferta $60 por pieza; peso no establecido. https://www.prandy.com.mx/products/oreja-de-cerdo
- DoGift: camote 50 g, $75. https://www.dogiftmx.com/productos/camote-deshidratado-dogift-50-gr-copia-1ba0w/
- The Pets Club: Zanabaza Patch 150 g, $125. Receta diferente que también incluye pollo; solo referencia próxima a galletas. https://thepetsclub.mx/products/zanabaza-patch-cookies
- Shopify: campos de contacto, dirección y configuración del checkout. https://help.shopify.com/es/manual/checkout-settings/checkout-form-options

## Costear cada lote

Registrar producto, proveedor, fecha, costo y peso fresco utilizable; peso después del proceso; horas; consumo eléctrico medido; tiempo de trabajo; empaques y etiquetas; limpieza; pérdidas y piezas no vendibles.

```text
Rendimiento = peso seco vendible / peso fresco utilizable
Costo del lote = materia prima + energía + mano de obra + consumibles + pérdidas
Costo seco por gramo = costo del lote / gramos secos vendibles
Costo de una bolsa = gramos de la bolsa × costo seco por gramo + empaque + etiqueta
Contribución del pedido = ingreso de productos − costos de bolsas − comisiones − envío absorbido
```

Para envío gratis, descontar su costo real del margen del pedido. No usar automáticamente $200 como costo real de paquetería: es el importe cobrado al cliente por instrucción del negocio. El IVA, impuestos aplicables y facturación deberán confirmarse con el responsable de la empresa antes de activar cobros. La tienda todavía no implementa un motor fiscal ni declara precios con una tasa no confirmada.

## Equipo y producción

Medir rendimiento, consumo, carga y capacidad por producto. Validar proceso, formulación, empaque, conservación y etiquetado antes de venta; no se han inventado tiempos, temperaturas, caducidad ni análisis nutricionales.

## Información que falta confirmar

1. Razón social o nombre completo del responsable, domicilio comercial, correo de atención e información fiscal.
2. Recetas completas y alérgenos, especialmente ambas galletas; fichas por lote, pesos netos reales, instrucciones de conservación y vida útil validada.
3. Costos de producción, margen objetivo, disponibilidad y decisión sobre los 14 productos propuestos.
4. Paquetería, origen del envío, cobertura por código postal, tiempos de preparación, atención, devoluciones y cancelaciones.
5. Aviso de privacidad integral con identidad/domicilio del responsable, finalidades, medios y procedimientos de derechos y cambios. La página publicada es información de funcionamiento y reconoce este pendiente. Referencia: Ley Federal de Protección de Datos Personales en Posesión de los Particulares, https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf
6. Repositorio GitHub del negocio y destino público de alojamiento/dominio.
7. Si se desea pago con tarjeta: proveedor (Mercado Pago/Stripe), cuenta y credenciales, validación de importes en servidor, confirmación por webhooks, persistencia de pedidos e idempotencia. Nunca poner claves secretas en el cliente ni tomar el mensaje WhatsApp como prueba de pago.

## Estado de la tienda

- Flujo real: catálogo → carrito → vista previa → dirección → revisión → enlace WhatsApp. El mensaje necesita que el cliente lo envíe y que el negocio lo confirme.
- Carrito local persistente; no hay inventario en tiempo real, panel administrativo, base de datos de clientes ni pago automático.
- Logo y fotografía real de pastel aportados por la empresa. Imágenes de premios conceptuales generadas con IA, descritas como ilustrativas. Sustituir por fotos reales de producción antes de promocionar productos definitivos.
- WebMCP: consulta de catálogo/carrito y agregado por lotes con validación atómica. Comprobado con contexto simulado; no comprobado con soporte nativo de navegador.
- No se efectuaron compras, envíos de mensajes ni cobros durante la comprobación.

## Actualización de pasteles y pollo — 10/09/2026

Precios de pasteles confirmados por el negocio: 10 cm $220 y 14 cm $350; el grande incluye galleta personalizada en forma de hueso. Solo recogida en La Barca, Jalisco, con 2 días de anticipación y confirmación de disponibilidad. Revisar conservación y transporte de cada receta, sin inventar vida útil ni porciones por diámetro.

| Nuevo premio (peso seco neto)    | 50 g | 100 g | 250 g | 500 g | 1 kg |
| -------------------------------- | ---: | ----: | ----: | ----: | ---: |
| Corazones de pollo               |   59 |    99 |   229 |   429 |  799 |
| Muslo de pollo sin hueso ni piel |   69 |   119 |   279 |   529 |  999 |

Propuestas pendientes de costeo. Referencias consultadas 10/09/2026:

- Purush corazones 100 g: promoción $104.55, regular $123. https://www.purush.com.mx/productos/corazoncitos-de-pollo-deshidratados-100gr/
- PAL PERRO corazones 120 g: $135, regular $155. https://www.palperro.com.mx/productos/corazon-de-pollo-deshidratado/
- Pet n’GO/The Pets Club pierna y muslo de gallo 120 g: $145. No confirma retiro de hueso y piel; referencia indirecta, no fórmula equivalente. https://www.petngo.com.mx/products/the-pets-club-premios-deshidratados-con-sabor-pollo-para-perros-y-gatos-120-g

## Apoyo del 5% y oportunidades comerciales

Reservar 5% del importe pagado de productos, excluyendo envío y descontando productos cancelados o devueltos. Ejemplos: pastel de $220 → $11; pastel de $350 → $17.50. No es cargo al cliente. Registrar ventas netas, reserva, campaña, fecha y comprobantes antes de comunicar resultados. La página presenta el compromiso futuro; no inventa donaciones ni organizaciones beneficiadas.

Contribución del pedido = venta de productos − producción − empaque − comisiones − envío absorbido − reserva social (5% de productos). No se promete rentabilidad sin pesar y costear lotes piloto.

Ideas para evaluar: degustación de tres bolsas de 50 g, paquete local pastel + premios, y precios por volumen para estéticas y veterinarias. Aprovechar cortes pequeños aptos del mismo lote de carne para entrenamiento, con identidad y trazabilidad claras. Comenzar con 50/100 g y preparar formatos grandes por encargo si la demanda lo permite; aún no se publican descuentos ni convenios inexistentes.

## Fuentes para revisión de ingredientes

- Alergias individuales: https://www.merckvetmanual.com/integumentary-system/food-allergy/cutaneous-food-allergy-in-animals
- Necesidades nutricionales, hígado/vitamina A y dietas completas: https://www.merckvetmanual.com/management-and-nutrition/nutrition-small-animals/nutritional-requirements-of-small-animals
- Lácteos, xilitol y alimentos a evitar: https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets
- Carne cocida y crema de cacahuate: https://www.aspca.org/news/sharing-caring-foods-you-can-safely-share-your-pet
- Atún y leche en gatos: https://vcahospitals.com/resources/preventive-cat/nutrition/true-or-false-milk-and-tuna-are-great-foods-for-cats

La revisión de fuentes no certifica la receta de Colitas Felices. Confirmar ingredientes auxiliares del bizcocho y galletas, colorantes concretos, posibles trazas, preparación y porción con apoyo veterinario. No declarar recetas hipoalergénicas, porcentajes nutricionales ni beneficios terapéuticos sin evidencia propia.
