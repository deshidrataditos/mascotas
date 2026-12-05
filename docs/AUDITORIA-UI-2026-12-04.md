# Auditoría e implementación UI — Colitas Felices

Fecha: 4 de diciembre de 2026. Alcance: diez rutas y los recorridos de compra, personalización y consulta. Se conserva la identidad del logo, la fotografía del pastel, el catálogo y todas las reglas comerciales. No se añadieron dependencias.

## Resultado ejecutivo

Se abordaron 20 grupos de hallazgos: **0 críticos, 2 altos, 12 medios y 6 bajos**. Incluyen 17 grupos de la tienda y tres de la biblioteca de componentes. Todos tienen cambios aplicados; las limitaciones de validación se detallan abajo. No equivale a una certificación WCAG ni a afirmar que ningún usuario encontrará problemas.

**unslop-anything 3.4.1: 56 señales iniciales → 0 hallazgos pendientes**, en 76 archivos de `app` y `components`, sin archivos ilegibles ni omitidos. Se corrigieron 48 señales y se justificaron ocho falsos positivos mediante comentarios puntuales, sin excluir archivos ni reglas globalmente. Impeccable `detect --json --changed` devolvió `[]`. ArtCraft FigCraft creó y auditó una lámina editable de tokens y componentes: 97/100, cero hallazgos altos/medios, siete bajos justificados.

## Inventario técnico

| Área | Implementación existente y criterio conservado |
|---|---|
| UI | React 19.2.6, TypeScript 5.9, Vinext 1.0.0-beta.5 y Vite 8.0.13; rutas App Router |
| Estilos | Tailwind 4 y CSS global propio. Tokens de color, Georgia para títulos, Trebuchet MS/Arial para interfaz; sin descargar nuevas fuentes |
| Controles | Base UI/shadcn para radio, checkbox y select; HTML nativo para enlaces, inputs, botones y details; iconografía Lucide |
| Composición | StoreShell, ProductCard, ProductImage, Quantity, Steps, Summary, CartPage, Checkout y CakeBuilder |
| Datos | Catálogo y recetas en lib; carrito en localStorage; borrador de contacto/dirección en sessionStorage de la pestaña, consentimiento no persistido |
| Rutas | `/`, `/productos/[slug]`, `/pasteles`, `/carrito`, `/pedido`, `/checkout`, `/nosotros`, `/envios`, `/ingredientes`, `/privacidad`; fallback 404 |
| Responsive | Breakpoints heredados 480/760/900/1050/1150/1450 px; refinamiento estrecho a 420 px. Grid catálogo 3/2/1 columnas, formularios a una columna en móvil |
| Estados | Hidratación/carga, vacío, hover/active/focus, selección, disabled por límites, error de campo, éxito al agregar/copiar, solicitud pendiente de WhatsApp |
| Fuera del producto | No hay registro, cuentas ni onboarding independiente. El primer uso comienza en catálogo o personalizador. No existen cobros ni órdenes en servidor |

Los enlaces HTML nativos se conservan porque el enrutamiento cliente había fallado en producción. La persistencia del carrito continúa siendo síncrona antes de navegar.

## Matriz de hallazgos y cambios

Las referencias nombran componentes y selectores estables; los números de línea pueden cambiar con el formateo.

| ID | Severidad | Ubicación / evidencia previa | Impacto | Cambio aplicado |
|---|---|---|---|---|
| A1 | Alta | storefront.tsx / commitCart: catch ignorado tras localStorage.setItem | Una adición parecía exitosa y desaparecía al navegar | Aviso persistente de almacenamiento; no confirmar ni navegar si la escritura falla; enlace de recuperación por WhatsApp |
| A2 | Alta | purchase.tsx / Checkout: emptyShipping al remontar y enlace nativo a vista previa | Pérdida del contacto/dirección al revisar productos | Borrador por pestaña, restauración sólo de strings, consentimiento siempre desmarcado, borrado explícito; privacidad actualizada |
| M1 | Media | storefront.tsx / menú móvil: nav anterior al botón, sin foco ni Escape | Tab saltaba el menú recién abierto | Foco al primer enlace, Escape devuelve al botón, aria-controls y página actual |
| M2 | Media | globals.css / inputs: borde #cdd3c4 sobre papel casi blanco | Campos difíciles de distinguir | Token --control-border #7c8875 en controles; foco de 3 px separado; estados de alto contraste |
| M3 | Media | globals.css / textos y variantes móviles de 7–13 px | Esfuerzo de lectura en etiquetas, avisos y precios | Escala en rem, texto habitual mínimo 14 px, cuerpo/inputs/acciones 16 px; excepción secundaria de marca 12 px |
| M4 | Media | globals.css / controles pequeños, hero en dos columnas en móvil | Toques imprecisos y composición comprimida | Controles principales de 48 px, cantidades 44×46 px; hero apilado, catálogo 1 columna a ≤420, filtros con salto de línea |
| M5 | Media | purchase.tsx / edición y eliminación desmontaban el elemento enfocado | Pérdida de orientación con teclado | Foco al primer campo al editar y al encabezado al eliminar, incluido carrito vacío |
| M6 | Media | personalizador.tsx / casillas inválidas sin descripción; textos de error dentro de label | Error audible incompleto o nombre del control excesivo | aria-describedby y aria-required; etiquetas breves separadas mediante aria-labelledby; foco al error de restricciones |
| M7 | Media | personalizador.tsx / cambio de cobertura conservaba error de lácteos oculto | Aviso imposible de resolver visualmente | Limpiar errores dependientes al cambiar cobertura/ingredientes; mantener validación comercial |
| M8 | Media | purchase.tsx / pastel vencido permitía avanzar al checkout bloqueado | Completar datos antes de descubrir el bloqueo | Recuperación visible desde carrito/revisión; sustituir continuar por instrucciones y enlace para corregir |
| M9 | Media | personalizador.tsx / todas las proteínas restringidas, sin alternativa | Callejón sin salida o tentación de quitar alergias | Mensaje de combinación no disponible y consulta; mantener restricciones; submit muestra el error y lleva el foco |
| M10 | Media | globals.css / .cake-species > label > span imponía flex:1 al radio Base UI; observado a 113 px | Indicador deformado, apariencia de interruptor | Radio con flex-basis/width/height de 20 px y forma circular |
| B1 | Baja | purchase.tsx / catch de clipboard silencioso y éxito obsoleto | No saber si se copió el mensaje actual | Feedback anunciado, alternativa manual y reinicio al editar |
| B2 | Baja | storefront.tsx / toast repetía el mismo texto y temporizador | Segunda adición sin feedback perceptible | Mensaje con producto, gramaje y total de artículos; contador de evento renueva aviso |
| B3 | Baja | purchase.tsx / details.slice(1), catálogo con “1 premios” | Especie omitida en revisión, copy inconsistente | Mostrar todos los detalles del pastel; singular correcto; botones agregar con producto/gramaje en nombre accesible |
| B4 | Baja | globals.css y páginas / radios, espacios y estilos dispersos; etiquetas decorativas repetidas | Jerarquía y mantenimiento inconsistentes | Tokens de espaciado/radios/capas/sombra, cifras tabulares, eliminación de etiquetas decorativas y flechas redundantes; cards alineadas |
| B5 | Baja | storefront.tsx / corazón absoluto sobre el título; caption translúcido sobre fotografía | Superposición y contraste dependiente de imagen | Retirar corazón que invadía “premio”; fondo sólido para caption; respetar reduced-motion |
| M11 | Media | components/ui: 21 señales de outline-none/outline-hidden sin alternativa local, incluidos descendientes de chart | Riesgo de foco invisible al reutilizar estos componentes | Contorno focus-visible explícito y en descendientes de gráficos; props y contratos conservados |
| M12 | Media | components/ui: 13 señales de animación sin alternativa local de movimiento reducido | Movimiento no deseado al reutilizar diálogos, menús y otros controles | Variantes motion-reduce para animaciones y transiciones; también skeleton y spinner por consistencia |
| B6 | Baja | components/ui: 10 transition-all en controles y progreso | Animar cambios de geometría o propiedades ajenas a la interacción | Transiciones limitadas a propiedades concretas de cada componente |

## Sistema visual y changelog

- `app/globals.css`: conserva crema #fcfaf5, papel #fffdf9, tinta #283e32, verde #294d39, terracota #bd4924 y secundario #626b5b. Añade borde de control #7c8875; escala de espacios 8/12/16/24/32 px; radios 8/12 px; capas 25/30/60/100; sombra flotante única. Tipografía en rem, targets, foco, overflow y layouts compartidos. Los breakpoints permanecen literales porque las custom properties no funcionan como condiciones de media queries.
- `app/storefront.tsx`: menú accesible, contexto de navegación, error de almacenamiento, anuncios repetibles, nombres de acciones, filtros semánticos y jerarquía del inicio.
- `app/purchase.tsx`: borrador temporal, borrar datos, foco tras editar/eliminar, feedback de copia, recuperación de fechas, detalle completo del pastel y acceso a ambos recorridos desde vacío.
- `app/pasteles/personalizador.tsx`: errores vinculados, dependencias de validación, campos requeridos, recuperación de restricciones y vista previa sin anunciar cada pulsación del nombre.
- `app/privacidad/page.tsx`: describe el borrador por pestaña y su borrado. No se modifica la identidad legal pendiente de completar.
- `app/envios/page.tsx`, `app/ingredientes/page.tsx`, `app/nosotros/page.tsx`: retirar texto decorativo sobre títulos y una flecha de texto; contenido comercial conservado.
- `docs/design/sistema-visual.figcraft`: lámina editable generada con ArtCraft; versiones SVG y PNG junto a ella. Las fuentes instaladas Georgia/Trebuchet fueron verificadas por file.fontReport (0 faltantes).
- `README.md`: descripción actualizada del borrador y enlace a este informe.
- `lib/catalog.ts`, `lib/cakes.ts`, `lib/commerce.ts`, dependencias y APIs: sin modificaciones.
- `components/ui/`: foco en alert-dialog, attachment, chart, combobox, command, context-menu, dialog, drawer, dropdown-menu, hover-card, input-otp, menubar, navigation-menu, popover, tabs y toast; movimiento reducido en los componentes animados, skeleton y spinner; transiciones específicas en accordion, badge, button, input-otp, navigation-menu, progress, sidebar, switch, tabs y toggle. Comentarios de excepción en avatar, drawer, input-group, radio-group, slider y switch. Estos componentes se conservan para reutilización, sin añadirlos a los flujos de la tienda.

## Validación de flujos

| Flujo / estado | Evidencia y resultado |
|---|---|
| Inicio y navegación | Enlaces nativos operativos; menú móvil abre con Enter, enfoca primer enlace, Escape cierra y enfoca Abrir menú; ruta activa visible |
| Catálogo | Filtro Vegetales devuelve “1 premio”; selector de presentación operativo; cards con acciones identificables |
| Producto | Camote 250 g ×2 = $358; agregar persiste tras navegación; controles de cantidad y presentación funcionando |
| Carrito y revisión | Subtotal $358 + envío $200 = $558; detalles, cantidades, editar y continuar verificados |
| Checkout nacional | Vacío produce errores y enfoca firstName; contacto/dirección ficticios generan revisión de $558; se comprobó copia sin abrir/enviar WhatsApp |
| Borrador y edición | Editar devuelve foco a firstName; volver a vista previa conserva “Prueba” al regresar y consentimiento false; Borrar datos limpia el campo y enfoca nombre |
| Pasteles: error | Nombre/fecha/consentimiento ausentes muestran error; cobertura láctea exige confirmación asociada; cambiar a sin cobertura elimina error de lácteos y deshabilita colores |
| Pasteles: restricciones | Pollo+res+pescado muestra combinación no disponible; submit enfoca cake-avoid-error; opciones incompatibles permanecen deshabilitadas |
| Pasteles: éxito | Gato, 14 cm, nombre de prueba, fecha futura, puré de papa, azul: configuración preservada al navegar; especie y galleta visibles en carrito |
| Pedido mixto | Premios $358 + pastel $350 = $708, recogida sin costo; checkout sin campos de dirección; revisión de recogida correcta |
| Eliminar / vacío | Quitar pastel restaura envío de $200; quitar premio muestra vacío con catálogo y pasteles; datos de prueba retirados |
| Informativas | Ingredientes, historia, envíos y privacidad cargan con h1/título propio; FAQ de envío abre con Enter; enlaces del footer comprobados |
| Responsive | Inicio sin overflow a 320, 768, 1024 y 1440 px; compra y personalizador comprobados a 390 px; rutas informativas y pastel sin overflow a 320 px |
| Verificación final de detalles | Radio de especie medido a 20×20 px, con aria-labelledby válido; personalizador sin overflow a 390 px; caption del inicio con fondo sólido rgb(255,253,249) y sin overflow a 1280 px |
| Consola | Sin errores de aplicación observados durante la navegación final |
| Carga | Estado “Preparando tu carrito…” observado antes de hidratación; botones agregar deshabilitados hasta ready |
| Regresión comercial | 18 pruebas existentes aprobadas: frontera estricta $2,500, datos manipulados, cantidades, variantes, WebMCP, fechas, alergias, consentimiento y codificación del mensaje |
| Compilación | TypeScript y build de producción verificados; Vinext conserva aviso conocido de clasificación estática de rutas |

Descripción visual: el inicio conserva fotografía cálida y títulos serif; en móvil el texto precede a la fotografía. Catálogo con precios y selectores alineados, filtros que se distribuyen en varias líneas sin recortar foco. El personalizador mantiene foto real y resumen a la derecha en escritorio y se apila en móvil. Carrito y checkout muestran acciones amplias y errores junto al campo, con contorno visible.

## Herramientas y límites

Impeccable: detector de cambios sin hallazgos; revisión técnica manual complementaria. El cero del detector no es una prueba universal de accesibilidad.

ArtCraft FigCraft 0.19.0: creación, exportación SVG/PNG, fontReport y design.audit strict de la **lámina**, no del DOM de la tienda. Siete hallazgos bajos: un frame de posiciones fijas (lámina de referencia, no pantalla responsive) y seis bordes que el detector prefiere más transparentes. Se conservan los bordes por contraste y por representar fielmente los controles; bajar su opacidad a 8% perjudicaría su visibilidad. No se alteró el diseño sólo para mejorar un puntaje.

unslop-anything: la búsqueda en CarlyFitLab no permitió identificar su antigua instalación. Se verificó el paquete oficial [unslop-anything 3.4.1](https://github.com/erkamyaman/unslop-anything) y se ejecutó con `pnpm dlx`, sin añadirlo a las dependencias del proyecto.

Comando reproducible: `pnpm dlx unslop-anything@3.4.1 detect --platform web --json app components`. La línea base se reconstruyó desde el commit `4a211fee3f37ffbad524bafbab33302df0904a8a` en una carpeta temporal. Reportes: `docs/design/unslop-before.json`, `unslop-after.json` y `unslop-active.json`. El escaneo de rutas y sus tres componentes importados abarca 19 archivos y también devuelve cero. Las 56 señales iniciales se distribuían así: focus-removed 21, reduced-motion 13, transition-all 10, status-dot 7, hover-scale 2, tracked-caps-label 1, invented-stat 1 y clickable-div 1. Cincuenta estaban en componentes sin uso actual; su corrección fue revisada en código y compilación, no en pantallas que la tienda no tiene.

Excepciones locales, todas con comentario y motivo: compromiso real del 5% indicado por el usuario; indicador del radio; contador de avatares; asa de arrastre del drawer; pista y tirador del slider; tirador del switch; área adicional del input-group que sólo enfoca el input nativo. Los círculos de controles representan selección o posición, no estados decorativos. El input sigue siendo accesible por teclado. Estas excepciones no eliminan controles para satisfacer el detector.

Contraste: se revisaron los tokens de texto/superficies y bordes de controles; una lectura DOM simplificada señaló el caption sobre fotografía y se hizo sólido. Los colores de acabado del pastel son muestras, acompañadas de nombre y selección. No se certificó contraste de cada píxel de fotografías ni de todos los estados de sistemas operativos.

No se ejecutaron pruebas con lector de pantalla real, Safari/iOS físico, zoom del navegador al 200%, portapapeles denegado ni almacenamiento bloqueado; estos dos fallos tienen recuperación implementada y revisión de código. No se envió una solicitud real, no hubo pagos ni datos reales de cliente. 404 y límites comerciales se revisaron en código/pruebas; no se simularon todos los fallos de red. No se perfiló rendimiento. La tienda conserva su tema claro; no se incorporó un modo oscuro. La última captura automática falló en el navegador, por lo que los últimos ajustes se verificaron por DOM y medidas; se incluye la descripción visual de las vistas inspeccionadas previamente.

## Deuda y siguientes mejoras

1. Incorporar el comando fijado de unslop-anything a las revisiones futuras; mantener visibles y revisar las ocho excepciones justificadas.
2. Añadir pruebas de navegador reproducibles y revisión con lector de pantalla; no se instaló una dependencia sólo para esta auditoría.
3. El personalizador aún no conserva un borrador al abandonarlo; el carrito conserva los pasteles ya agregados. Antes de persistir alergias adicionales, definir explícitamente alcance y borrado.
4. Consolidar progresivamente CSS heredado y componentes Base UI no usados; no se hizo una reestructuración masiva que arriesgara compatibilidad.
5. Confirmar identidad legal, recetas/costos, paquetería y tiempos antes de abrir públicamente. Son pendientes comerciales existentes, no controles simulados por esta auditoría.

## Guías aplicadas

- Modern Web Guidance `forms`: “move focus to the first invalid field (or an error summary)” y “let users submit and highlight errors”; se mantiene el validador comercial y se mejora su presentación/foco. No se aplicó la sugerencia genérica de hacer opcional el código postal porque cambiaría el contrato del envío mexicano.
- Modern Web Guidance `accessibility`: “Manage focus correctly to and from updated content”; aplicado al menú, edición y eliminación. ARIA describe controles nativos, sin convertir filtros en pestañas incompletas.
