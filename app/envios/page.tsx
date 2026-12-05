import { MessageCircle, Truck, MapPin } from 'lucide-react';
import { WHATSAPP } from '../../lib/catalog';
export const metadata = { title: 'Envíos, recogida y preguntas frecuentes' };
const faqs = [
  [
    '¿A dónde envían los premios?',
    'Enviamos premios deshidratados y galletas dentro de México. Antes del pago confirmamos cobertura de paquetería y fecha estimada según tu código postal. Los pasteles frescos se recogen únicamente en La Barca, Jalisco.',
  ],
  [
    '¿Cuánto cuesta el envío?',
    'Para pedidos de premios, el envío cuesta $200 MXN. Es gratis cuando el subtotal de productos supera $2,500 MXN. Si suma exactamente $2,500, el envío cuesta $200.',
  ],
  [
    '¿Qué tamaños y precios tienen los pasteles?',
    'El pastel de 10 cm cuesta $220 MXN y el de 14 cm, $350 MXN. El grande incluye una galleta personalizada en forma de hueso. Son medidas de diámetro; la porción que puede comer tu mascota depende de sus necesidades.',
  ],
  [
    '¿Cómo y cuándo recojo mi pastel?',
    'Solicítalo con al menos 2 días de anticipación. Se recoge sin costo en La Barca, Jalisco. Confirmaremos dirección, fecha y horario por WhatsApp antes del pago. La fecha elegida está sujeta a disponibilidad. Por ahora no enviamos pasteles al resto de la República.',
  ],
  [
    '¿Puedo pedir un pastel y premios juntos?',
    'Sí. Si agregas un pastel, el pedido completo pasa a recogida en La Barca y no se cobra envío. Si necesitas que los premios viajen a otra dirección, solicítalos en un pedido separado.',
  ],
  [
    '¿Cómo hago mi pedido?',
    'Elige premios y gramajes o personaliza un pastel. Revisa el carrito y la vista previa, completa tus datos de contacto y, si corresponde, tu dirección. Después abre WhatsApp con el resumen preparado y envía el mensaje. Confirmaremos disponibilidad, entrega y forma de pago.',
  ],
  [
    '¿Puedo pagar con tarjeta en esta página?',
    'Por ahora el pago se coordina por WhatsApp. La página no solicita datos bancarios ni procesa cobros. Abrir WhatsApp no confirma ni paga el pedido.',
  ],
  [
    '¿Qué gramajes tienen los premios?',
    '50 g, 100 g, 250 g, 500 g y 1 kg, como peso neto del producto terminado. El peso no garantiza una cantidad fija de piezas. Para compras de volumen confirmamos disponibilidad y preparación.',
  ],
  [
    '¿Qué hago si mi mascota tiene alergias?',
    'En el personalizador puedes indicar ingredientes que debe evitar. No garantizamos ausencia de trazas ni productos hipoalergénicos. Consulta la receta completa con su veterinario si tiene alergias o sigue una dieta especial. El pastel es un premio ocasional, no un alimento completo.',
  ],
  [
    '¿Cómo conservo mi pedido?',
    'Para premios, sigue las instrucciones y la fecha de consumo del empaque; mantén la bolsa cerrada y evita la humedad. Para pasteles, confirmaremos la conservación y el transporte al recogerlos según la receta final. No los dejes expuestos al calor.',
  ],
  [
    '¿Cómo apoyan a los perritos en situación de calle?',
    'Reservaremos el 5% del importe de productos de cada venta pagada para campañas de atención y apoyo. Se excluyen envíos y se ajustan cancelaciones o devoluciones. Sale de nuestras ventas, sin cargo adicional para ti. Las campañas y aportaciones se comunicarán conforme se concreten.',
  ],
];
export default function Page() {
  return (
    <article className="content-page">
      <h1>
        Un pedido claro.
        <br />
        Un momento feliz.
      </h1>
      <p className="content-lead">
        Premios que viajan por México y pasteles frescos para recoger en La
        Barca, Jalisco.
      </p>
      <div className="content-highlight">
        <div>
          <Truck size={25} />
          <strong>$200 MXN</strong>
          <p>Envío nacional de premios.</p>
          <span>Gratis al superar $2,500 en productos.</span>
        </div>
        <div>
          <MapPin size={25} />
          <strong>Recogida sin costo</strong>
          <p>Pasteles en La Barca, Jalisco.</p>
          <span>Por encargo, con al menos 2 días de anticipación.</span>
        </div>
      </div>
      <section className="content-block">
        <h2>Lo que necesitas saber</h2>
        <div className="faq-list">
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
        <a href="/ingredientes" className="text-link">
          Consultar ingredientes y cuidados →
        </a>
      </section>
      <section className="content-block" id="condiciones">
        <h2>Condiciones de compra</h2>
        <p>
          Los precios se muestran en pesos mexicanos. El resumen incluye
          productos, envío cuando corresponda y total. La solicitud está sujeta
          a confirmación de disponibilidad, ingredientes, cobertura y fecha.
          Cualquier ajuste se informa y acuerda contigo antes del pago.
        </p>
        <p>
          La fotografía del pastel muestra un trabajo elaborado por Colitas
          Felices; la decoración final se adapta a tu selección y a la revisión
          de ingredientes. Las imágenes del catálogo de premios son
          ilustrativas. La forma, el color y el tamaño de las piezas pueden
          variar entre lotes.
        </p>
        <h2 style={{ marginTop: 28 }}>Cambios, cancelaciones e incidencias</h2>
        <p>
          Si necesitas cambiar o cancelar, avísanos por WhatsApp para revisar el
          estado del pedido antes de prepararlo o despacharlo. Para pasteles
          personalizados, los cambios de receta, nombre, color o fecha deben
          confirmarse antes de su elaboración.
        </p>
        <p>
          Si recibes un producto incorrecto o dañado, conserva el empaque y
          comparte los detalles y fotografías para revisar la solución que
          corresponda. Atendemos las solicitudes según el estado del pedido y
          los derechos aplicables del consumidor.
        </p>
        <p>
          Revisa tu dirección o la fecha de recogida antes de enviar el mensaje.
          Si detectas un error, contáctanos lo antes posible.
        </p>
      </section>
      <div className="content-contact">
        <MessageCircle size={29} />
        <p>Estamos para ayudarte con tu pedido.</p>
        <a
          className="button secondary"
          href={'https://wa.me/' + WHATSAPP}
          target="_blank"
          rel="noreferrer"
        >
          393 108 0571
        </a>
      </div>
    </article>
  );
}
