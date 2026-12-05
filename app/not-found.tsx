export default function NotFound() {
  return (
    <div className="empty-state">
      <h1>Este premio se nos escondió.</h1>
      <p>La página que buscas no está disponible.</p>
      <a href="/#catalogo" className="button primary">
        Volver al catálogo
      </a>
    </div>
  );
}
