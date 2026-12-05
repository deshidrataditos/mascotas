import { Heart, MessageCircle } from 'lucide-react';
import { WHATSAPP } from '../../lib/catalog';
export const metadata = {
  title: 'Ingredientes, alergias y cuidados para perros y gatos',
  description:
    'Cómo elegir ingredientes para un pastel de mascota: alergias individuales, lácteos, proteínas, harinas, decoración.',
};
const refs = {
  merck:
    'https://www.merckvetmanual.com/management-and-nutrition/nutrition-small-animals/nutritional-requirements-of-small-animals',
  allergy:
    'https://www.merckvetmanual.com/integumentary-system/food-allergy/cutaneous-food-allergy-in-animals',
  avoid:
    'https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets',
  tuna: 'https://vcahospitals.com/resources/preventive-cat/nutrition/true-or-false-milk-and-tuna-are-great-foods-for-cats',
  treats:
    'https://www.aspca.org/news/sharing-caring-foods-you-can-safely-share-your-pet',
};
function Source({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a className="health-source" href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}
export default function Page() {
  return (
    <article className="content-page ingredient-guide">
      <h1>
        Ingredientes conocidos.
        <br />
        Decisiones con cuidado.
      </h1>
      <p className="content-lead">
        Un ingrediente puede ser bien tolerado por una mascota y causar una
        reacción en otra. Elegimos la receta según su especie y los ingredientes
        que ya tolere; no ofrecemos una garantía de “cero alergias”.
      </p>
      <section className="content-block">
        <h2>Alergia e intolerancia no son lo mismo</h2>
        <p>
          Una alergia alimentaria implica una respuesta del sistema inmunitario.
          La dificultad para digerir lactosa es una intolerancia. El selector
          permite señalar ingredientes a evitar, pero no diagnostica ninguna
          condición ni garantiza ausencia de trazas. Si sospechas una alergia,
          consulta con su veterinario.{' '}
          <Source href={refs.allergy}>Merck Veterinary Manual</Source>
        </p>
      </section>
      <section className="content-block">
        <h2>Cómo revisamos las opciones del pastel</h2>
        <div className="ingredient-guide-grid">
          <div>
            <h3>Proteínas</h3>
            <p>
              El pollo cocido sin huesos ni condimentos puede ser un premio
              ocasional si ya lo tolera. Hígado y atún requieren revisar la
              preparación y porción. No se debe convertir el hígado en la base
              de su alimentación por su contenido de vitamina A.{' '}
              <Source href={refs.treats}>ASPCA</Source> ·{' '}
              <Source href={refs.merck}>Merck</Source>
            </p>
            <p>
              Para gatos, no asumimos que el atún destinado a consumo humano sea
              un premio adecuado; revisamos esa opción antes de preparar el
              pedido. <Source href={refs.tuna}>VCA Animal Hospitals</Source>
            </p>
          </div>
          <div>
            <h3>Harinas</h3>
            <p>
              Avena, arroz y trigo pueden formar parte de un bizcocho bien
              cocido. No son automáticamente hipoalergénicos. Tanto el trigo
              integral como el blanco deben evitarse si hay alergia al trigo; la
              avena tampoco garantiza ausencia de gluten.{' '}
              <Source href={refs.merck}>Merck</Source>
            </p>
          </div>
          <div>
            <h3>Coberturas</h3>
            <p>
              Las mezclas con yogur griego o queso crema contienen lácteos.
              “Griego” y “light” no garantizan ausencia de lactosa. Ofrecemos
              puré de papa cocida con agua, sin lácteos, o la opción sin
              cobertura. <Source href={refs.avoid}>ASPCA</Source>
            </p>
            <p>
              La crema de cacahuate necesita revisión de ingredientes y debe
              estar libre de xilitol. La elección también depende de tolerancia
              a los lácteos y a la grasa.{' '}
              <Source href={refs.treats}>ASPCA</Source>
            </p>
          </div>
          <div>
            <h3>Colores y galletas</h3>
            <p>
              Rosa, azul, amarillo, púrpura y verde son preferencias visuales.
              Antes de preparar el pastel se revisa el colorante concreto y sus
              ingredientes. Puedes elegir sin colorante. Las galletas
              decorativas se revisan junto con la receta, incluidas las del
              pastel grande.
            </p>
          </div>
        </div>
      </section>
      <section className="content-block">
        <h2>Para perros y para gatos</h2>
        <p>
          Ambas especies pueden tener alergias a ingredientes. Elegir “gato” no
          convierte una receta en alimento completo felino. En gatos
          recomendamos una cobertura sin lácteos; esto es una opción
          conservadora de diseño y no una afirmación de que todos los lácteos
          sean tóxicos. <Source href={refs.avoid}>ASPCA</Source>
        </p>
        <p>
          El pastel es un premio ocasional y no reemplaza su dieta. Su tamaño
          comercial no determina la porción que debe comer. Si tu mascota sigue
          una dieta de eliminación, tiene una enfermedad o necesita restringir
          ingredientes, consulta la receta y la porción con su veterinario antes
          de encargarla.
        </p>
        <p>
          Los ingredientes de la receta final deben excluir xilitol,
          chocolate/cacao, cebolla, ajo, uvas/pasas, alcohol y cafeína. No se
          ofrecen estos ingredientes como opciones.{' '}
          <Source href={refs.avoid}>ASPCA: alimentos a evitar</Source>
        </p>
      </section>
      <div className="content-contact">
        <Heart size={28} />
        <p>
          Cuéntanos qué ingredientes necesita evitar. Revisaremos la solicitud
          contigo antes de preparar su pastel.
        </p>
        <a
          className="button secondary"
          href={`https://wa.me/${WHATSAPP}`}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={18} />
          Consultar
        </a>
      </div>
      <p className="sources-date">
        Referencias veterinarias consultadas el 10 de septiembre de 2026.
        Información general; no sustituye una evaluación veterinaria individual.
      </p>
    </article>
  );
}
