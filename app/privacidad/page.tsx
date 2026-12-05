import { WHATSAPP } from '../../lib/catalog';
export const metadata = { title: 'Información de privacidad' };
export default function Page() {
  return (
    <article className="content-page">
      <h1>Información de privacidad.</h1>
      <p className="content-lead">
        Esta página explica cómo funciona el formulario de pedido y qué
        información eliges compartir al continuar por WhatsApp.
      </p>
      <section className="content-block">
        <h2>Datos para gestionar tu pedido</h2>
        <p>
          El formulario solicita nombre, correo y teléfono. Para envíos
          nacionales, también solicita la dirección de entrega. Puedes añadir
          referencias y notas para tu envío. Evita incluir datos bancarios,
          documentos de identidad u otra información sensible en las notas.
        </p>
        <p>
          Los datos de contacto y envío se conservan como borrador durante la
          sesión de esta pestaña para que puedas volver a revisar tu pedido. La
          autorización para compartirlos debe confirmarse de nuevo al volver.
          Puedes borrar el borrador desde el formulario. El carrito guarda
          productos, presentaciones y cantidades en tu navegador. Para pasteles
          también conserva el nombre de la mascota, especie, ingredientes,
          color, fecha y restricciones seleccionadas. Al eliminar un artículo,
          se elimina su configuración del carrito. La dirección se guarda sólo
          en el borrador temporal de la pestaña, separado del carrito.
        </p>
      </section>
      <section className="content-block">
        <h2>Cuando continúas a WhatsApp</h2>
        <p>
          Al seleccionar “Solicitar pedido por WhatsApp”, los datos del
          formulario y el resumen del pedido se incluyen en un enlace que se
          abre en WhatsApp. WhatsApp recibe ese contenido para preparar el
          mensaje; Colitas Felices lo recibe cuando presionas enviar. Su
          plataforma aplica sus propias condiciones y política de privacidad.
        </p>
        <p>
          El equipo de Colitas Felices utiliza los datos que recibe para
          responder tu solicitud, confirmar disponibilidad y pago, coordinar la
          entrega y atender incidencias. Los datos necesarios para la entrega se
          comparten con la paquetería que se acuerde para tu pedido.
        </p>
      </section>
      <section className="content-block">
        <h2>Contacto y solicitudes sobre tus datos</h2>
        <p>
          Para corregir datos de un pedido, solicitar información sobre su uso o
          pedir su eliminación cuando proceda, contacta a Colitas Felices al{' '}
          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noreferrer"
          >
            393 108 0571
          </a>
          . Indica que tu mensaje se refiere a privacidad.
        </p>
        <p>
          Esta información describe el funcionamiento de la tienda de
          presentación. El aviso de privacidad integral, con la identidad y
          domicilio del responsable y los procedimientos aplicables, deberá
          completarse antes de abrir la tienda al público.
        </p>
      </section>
    </article>
  );
}
