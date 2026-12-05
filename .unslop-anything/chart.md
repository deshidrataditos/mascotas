# Colitas Felices

Plataforma: web responsive, React/Vinext, Tailwind 4 y CSS propio.

Tareas principales: comprar premios deshidratados y personalizar un pastel para recogida en La Barca, Jalisco. Revisar carrito y datos antes de preparar una solicitud por WhatsApp.

Identidad conservada: logo de la empresa, crema/verde/terracota, Georgia y Trebuchet, fotografía real del pastel Chito. Sin afirmaciones de donaciones ya realizadas.

Fuera de alcance: cambiar reglas de precios, envío, alergias, pagos, APIs o navegación nativa; añadir dependencias.

## Accepted

- `invented-stat`, app/nosotros/page.tsx: 5% es el compromiso expresamente indicado por el usuario; el texto explica base y carácter futuro.
- `status-dot`, components/ui/radio-group.tsx: indicador funcional de selección del radio.
- `status-dot`, components/ui/avatar.tsx: contador de avatares restantes, contiene texto.
- `status-dot`, components/ui/drawer.tsx: asa que comunica dirección de arrastre.
- `status-dot`, components/ui/slider.tsx: pista y tirador representan intervalo y valor; dos excepciones.
- `status-dot`, components/ui/switch.tsx: tirador funcional de encendido/apagado.
- `clickable-div`, components/ui/input-group.tsx: área adicional que enfoca el input nativo; no introduce una acción independiente ni sustituye el acceso por teclado.

Ocho supresiones locales con motivo en el código. Sin ignoreRules ni ignorePaths globales. Revisarlas si cambia la función de los componentes.
