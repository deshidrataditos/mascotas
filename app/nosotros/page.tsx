import { Heart, MessageCircle } from 'lucide-react';
import { WHATSAPP } from '../../lib/catalog';
export const metadata = { title: 'Nuestra historia en La Barca, Jalisco' };
export default function Page() {
  return (
    <article className="content-page">
      <h1>
        Una historia que empieza
        <br />
        con una colita feliz.
      </h1>
      <p className="content-lead">
        Somos Colitas Felices, una repostería para peluditos de La Barca,
        Jalisco. Creamos pasteles para perros y gatos y premios deshidratados
        para celebrar los vínculos que nos hacen familia.
      </p>
      <div className="about-intro">
        <img
          src="/images/pastel-chito.webp"
          alt="Pastel preparado por Colitas Felices para Chito"
        />
        <div>
          <h2>
            Hecho aquí.
            <br />
            Pensado para ellos.
          </h2>
          <p>
            Un cumpleaños, un nuevo integrante de la familia o simplemente un
            buen día. Nos gusta que cada detalle tenga algo suyo: sus
            ingredientes, sus colores y su nombre.
          </p>
          <p>
            Los pasteles se preparan por encargo y se recogen en La Barca.
            Nuestros premios deshidratados viajan a otros rincones de México
            para acompañar sus paseos y momentos de juego.
          </p>
        </div>
      </div>
      <section className="content-block">
        <h2>Un taller pequeño, mucho cariño</h2>
        <p>
          Preparamos nuestros premios en pequeños lotes, con atención a los
          ingredientes y a cada presentación. Ofrecemos presentaciones de 50 g a
          1 kg para probar un nuevo sabor o llevar más del que ya les encanta.
        </p>
        <p>
          Antes de preparar un pastel, revisamos tu selección y las
          restricciones que nos compartas. Las recetas se eligen según lo que
          cada mascota tolera: no prometemos que un ingrediente sea adecuado
          para todos.
        </p>
        <a className="text-link" href="/ingredientes">
          Nuestra guía de ingredientes y cuidados
        </a>
      </section>
      <section className="impact-box" id="nuestro-compromiso">
        {/* unslop-anything-ignore invented-stat: compromiso del 5% indicado explícitamente por la empresa, no una donación realizada. */}
        <span>5%</span>
        <h2>Por quienes todavía esperan una familia.</h2>
        <p>
          Queremos que Colitas Felices también apoye a los perritos en situación
          de calle. A partir de esta iniciativa, reservaremos el{' '}
          <strong>5% del importe de productos de cada venta pagada</strong> para
          contribuir a campañas de atención y apoyo.
        </p>
        <small>
          La base excluye envíos y se ajusta por cancelaciones o devoluciones.
          Esta reserva sale de nuestras ventas: no es un cargo adicional para
          ti. Por ejemplo, un pastel de $220 aporta $11 y uno de $350, $17.50.
          Las campañas y entregas de apoyo se anunciarán conforme se concreten;
          todavía no presentamos donaciones realizadas.
        </small>
      </section>
      <section className="content-block">
        <h2>Nos encuentras en La Barca</h2>
        <p>
          Los pasteles se solicitan con al menos dos días de anticipación.
          Confirmamos disponibilidad, dirección y horario de recogida por
          WhatsApp. Por ahora no hacemos envíos de pasteles al resto de la
          República.
        </p>
        <p>
          Para los premios y complementos del catálogo, el envío nacional cuesta
          $200 MXN y es gratis cuando la compra supera $2,500 MXN.
        </p>
      </section>
      <div className="content-contact">
        <Heart size={29} />
        <p>
          Cuéntanos cómo es tu peludito. Empecemos a preparar su próximo momento
          especial.
        </p>
        <a
          className="button secondary"
          href={`https://wa.me/${WHATSAPP}`}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={18} />
          Escríbenos
        </a>
      </div>
      <a href="/pasteles" className="text-link">
        Personaliza su pastel
      </a>
    </article>
  );
}
