'use client';
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import { flushSync } from 'react-dom';
import { registerStoreTools, type ModelContext } from '../lib/webmcp';
import { type CakeConfig, type CakeSize } from '../lib/cakes';
import {
  Check,
  ChevronDown,
  Heart,
  Leaf,
  Menu,
  MessageCircle,
  PawPrint,
  Plus,
  ShoppingBag,
  Truck,
  X,
} from 'lucide-react';
import {
  products,
  WEIGHTS,
  money,
  weightLabel,
  WHATSAPP,
  type Product,
  type Weight,
} from '../lib/catalog';
import {
  addToCart,
  addCakeToCart,
  cartItemKey,
  normalizeCart,
  totalsFor,
  type CartItem,
} from '../lib/commerce';
type StoreContextType = {
  cart: CartItem[];
  ready: boolean;
  add: (id: string, weight: Weight, qty?: number) => void;
  addCake: (size: CakeSize, cake: CakeConfig) => void;
  setQuantity: (key: string, qty: number) => void;
};
const StoreContext = createContext<StoreContextType | null>(null);
export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error('Store unavailable');
  return store;
}
export function ProductImage({
  product,
  className = '',
}: {
  product: { name: string; image: number; imageUrl?: string };
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Imagen de ${product.name}`}
      className={`product-image ${className}`}
      style={{
        backgroundImage: `url('${product.imageUrl || `/images/${product.image >= 6 ? 'products-2' : 'products'}.webp`}')`,
        ...(product.imageUrl ? { backgroundSize: 'cover' } : {}),
        backgroundPosition: product.imageUrl
          ? 'center'
          : `${(product.image % 3) * 50}% ${Math.floor((product.image % 6) / 3) * 100}%`,
      }}
    />
  );
}
export function StoreShell({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState('');
  const [menu, setMenu] = useState(false);
  const [path, setPath] = useState('');
  const [noticeId, setNoticeId] = useState(0);
  const [storageError, setStorageError] = useState('');
  const menuButton = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);
  const cartRef = useRef(cart);
  function commitCart(next: CartItem[]) {
    // A full-page navigation can follow immediately after adding a cake.
    // Persist before leaving; an effect may run too late during unload.
    try {
      localStorage.setItem('colitas-cart-v1', JSON.stringify(next));
    } catch {
      const message =
        'No pudimos guardar tu carrito en este navegador. Permite el almacenamiento del sitio e inténtalo de nuevo, o escríbenos por WhatsApp.';
      setStorageError(message);
      throw new Error(message);
    }
    setStorageError('');
    cartRef.current = next;
    setCart(next);
  }
  useEffect(() => {
    if (!ready) return;
    const context = (document as Document & { modelContext?: ModelContext })
      .modelContext;
    if (!context?.registerTool) return;
    return registerStoreTools(context, {
      read: () => cartRef.current,
      write: (next) => {
        flushSync(() => commitCart(next));
        setNotice('¡Un poquito de felicidad en tu carrito!');
        setNoticeId((id) => id + 1);
      },
    });
  }, [ready]);
  useEffect(() => {
    setPath(window.location.pathname);
    try {
      const stored = normalizeCart(
        JSON.parse(localStorage.getItem('colitas-cart-v1') || '[]'),
      );
      cartRef.current = stored;
      setCart(stored);
    } catch {
      setCart([]);
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 3500);
    return () => clearTimeout(timer);
  }, [notice, noticeId]);
  useEffect(() => {
    if (!menu) return;
    navigation.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenu(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [menu]);
  const add = (id: string, weight: Weight, qty = 1) => {
    try {
      const next = addToCart(cartRef.current, id, weight, qty);
      commitCart(next);
      const product = products.find((item) => item.id === id);
      setNotice(
        `${product?.name}: ${qty} × ${weightLabel(weight)} agregado${qty === 1 ? '' : 's'}. Tu carrito tiene ${totalsFor(next).count} artículos.`,
      );
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Revisa la cantidad.');
    }
    setNoticeId((id) => id + 1);
  };
  const addCake = (size: CakeSize, cake: CakeConfig) => {
    const next = addCakeToCart(cartRef.current, size, cake);
    commitCart(next);
    setNotice('¡Su pastel ya está en el carrito!');
  };
  const setQuantity = (key: string, qty: number) => {
    try {
      commitCart(
        normalizeCart(
          cartRef.current.map((i) =>
            cartItemKey(i) === key ? { ...i, quantity: qty } : i,
          ),
        ),
      );
    } catch {
      /* Persistent storage notice explains how to recover. */
    }
  };
  return (
    <StoreContext.Provider value={{ cart, ready, add, addCake, setQuantity }}>
      <a className="skip-link" href="#contenido">
        Ir al contenido
      </a>
      <div className="announcement">
        <Truck size={15} />
        <span>
          Premios a todo México.{' '}
          <strong>Gratis en compras mayores a $2,500</strong>
        </span>
        <span className="announcement-country">HECHO EN LA BARCA</span>
      </div>
      <header className="header">
        <div className="nav-wrap">
          <a href="/" className="brand" aria-label="Colitas Felices, inicio">
            <img
              className="brand-logo"
              src="/images/logo-colitas.webp"
              alt=""
              width={92}
              height={92}
            />
            <span className="brand-wordmark">
              Colitas Felices<small>REPOSTERÍA PARA PELUDITOS</small>
            </span>
          </a>
          <nav
            ref={navigation}
            id="navegacion-principal"
            aria-label="Navegación principal"
            className={menu ? 'nav open' : 'nav'}
          >
            <a
              href="/pasteles"
              aria-current={path === '/pasteles' ? 'page' : undefined}
              onClick={() => setMenu(false)}
            >
              Personaliza su pastel
            </a>
            <a
              href="/#catalogo"
              aria-current={path.startsWith('/productos/') ? 'page' : undefined}
              onClick={() => setMenu(false)}
            >
              Nuestros premios
            </a>
            <a
              href="/nosotros"
              aria-current={path === '/nosotros' ? 'page' : undefined}
              onClick={() => setMenu(false)}
            >
              Nuestra historia
            </a>
            <a
              href="/envios"
              aria-current={path === '/envios' ? 'page' : undefined}
              onClick={() => setMenu(false)}
            >
              Envíos y preguntas
            </a>
          </nav>
          <div className="nav-actions">
            <a
              className="nav-contact"
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Escríbenos por WhatsApp"
            >
              <MessageCircle size={21} />
            </a>
            <a
              className="cart-button"
              href="/carrito"
              aria-label={`Ver carrito con ${totalsFor(cart).count} artículos`}
            >
              <ShoppingBag size={19} />
              <span>Carrito</span>
              <b>{totalsFor(cart).count}</b>
            </a>
            <button
              ref={menuButton}
              type="button"
              aria-controls="navegacion-principal"
              className="menu-button"
              onClick={() => setMenu(!menu)}
              aria-label={menu ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menu}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main id="contenido" tabIndex={-1}>
        {storageError && (
          <div className="storage-notice" role="alert">
            {storageError}{' '}
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noreferrer"
            >
              Contactar por WhatsApp
            </a>
          </div>
        )}
        {children}
      </main>
      <footer className="footer">
        <div className="footer-main">
          <div>
            <a href="/" className="brand footer-brand">
              <img
                className="brand-logo"
                src="/images/logo-colitas.webp"
                alt=""
                width={92}
                height={92}
              />
              <span className="brand-wordmark">
                Colitas Felices<small>LA BARCA, JALISCO</small>
              </span>
            </a>
            <p>
              Pequeños premios para
              <br />
              el amor más grande.
            </p>
          </div>
          <div>
            <h3>Explora</h3>
            <a href="/pasteles">Pasteles para perros y gatos</a>
            <a href="/ingredientes">Ingredientes y cuidados</a>
            <a href="/#catalogo">Nuestros premios</a>
            <a href="/nosotros">Nuestra historia</a>
            <a href="/envios">Envíos y preguntas</a>
          </div>
          <div>
            <h3>Hablemos de tu peludo</h3>
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} />
              393 108 0571
            </a>
            <p>
              La Barca, Jalisco.
              <br />
              Premios a México · pasteles por encargo.
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Colitas Felices. Hecho con cariño en
            México.
          </span>
          <div>
            <a href="/privacidad">Privacidad</a>
            <a href="/envios#condiciones">Condiciones de compra</a>
          </div>
          <span>Precios en MXN</span>
        </div>
      </footer>
      <a
        className="floating-whatsapp"
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Contactar a Colitas Felices por WhatsApp"
      >
        <MessageCircle size={25} />
      </a>
      <div
        role="status"
        aria-atomic="true"
        className={`toast ${notice ? 'visible' : ''}`}
      >
        <Check size={20} />
        {notice}
        <a href="/carrito">Ver carrito</a>
      </div>
    </StoreContext.Provider>
  );
}
export function ProductCard({ product }: { product: Product }) {
  const [weight, setWeight] = useState<Weight>(100);
  const { add, ready } = useStore();
  return (
    <article className="product-card">
      <a href={`/productos/${product.id}`} className="product-visual">
        <ProductImage product={product} />
        <span className="product-tag">{product.tag}</span>
        <span className="product-quick" aria-hidden="true"></span>
      </a>
      <div className="product-copy">
        <span className="eyebrow">{product.category}</span>
        <a href={`/productos/${product.id}`}>
          <h3>{product.name}</h3>
        </a>
        <p>{product.short}</p>
        <div className="product-options">
          <label className="weight-select">
            <span className="sr-only">Presentación de {product.name}</span>
            <select
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value) as Weight)}
            >
              {WEIGHTS.map((w) => (
                <option value={w} key={w}>
                  {weightLabel(w)}
                </option>
              ))}
            </select>
            <ChevronDown size={16} />
          </label>
          <span className="product-price">
            {money(product.prices[weight])}
            <small> MXN</small>
          </span>
        </div>
        <button
          disabled={!ready}
          className="add-button"
          aria-label={`Agregar al carrito: ${product.name}, ${weightLabel(weight)}`}
          onClick={() => add(product.id, weight)}
        >
          Agregar al carrito
          <Plus size={19} />
        </button>
      </div>
    </article>
  );
}
export function Catalog() {
  const [category, setCategory] = useState('Todos');
  const visible =
    category === 'Todos'
      ? products
      : products.filter((p) => p.category === category);
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>
            El amor también
            <br />
            viene en forma
            <br />
            de <em>premio.</em>
          </h1>
          <p>
            Pasteles a su medida y premios deshidratados.
            <br />
            Desde La Barca, Jalisco, para celebrar a quienes
            <br className="desktop-break" /> hacen más bonita nuestra vida.
          </p>
          <div className="hero-ctas">
            <a href="/pasteles" className="button primary">
              Personaliza su pastel
            </a>
            <a href="#catalogo" className="hero-shop-link">
              Ver premios
            </a>
          </div>
          <div className="hero-note">
            <PawPrint size={18} />
            <span>Premios de 50 g a 1 kg de pura felicidad</span>
          </div>
        </div>
        <div className="hero-photo">
          <img
            src="/images/hero.webp"
            alt="Dos perros junto a un tazón de premios en un estudio cálido"
            fetchPriority="high"
          />
          <div className="hero-sticker">
            <Heart size={25} />
            <span>
              Su felicidad.
              <br />
              <strong>Nuestra razón.</strong>
            </span>
          </div>
          <span className="hero-caption">
            PARA LOS QUE SON PARTE DE LA FAMILIA
          </span>
        </div>
      </section>
      <div className="benefit-strip">
        <span>
          <Leaf />
          Ingredientes que conoces
        </span>
        <i />
        <span>
          <PawPrint />
          Premios para cada momento
        </span>
        <i />
        <span>
          <Truck />
          Enviamos a México
        </span>
        <i />
        <span>
          <Heart />
          Hechos con cariño
        </span>
      </div>
      <section className="cake-home section-wrap">
        <div className="cake-home-photo">
          <img
            src="/images/pastel-chito.webp"
            alt="Pastel de Colitas Felices con cobertura azul y galleta personalizada para Chito"
            loading="lazy"
          />
          <span>HECHO POR COLITAS FELICES</span>
        </div>
        <div>
          <h2>
            Su día especial.
            <br />
            Un pastel muy suyo.
          </h2>
          <p>
            Para tu perrito o tu gato: elige los ingredientes, la cobertura, el
            color y su nombre. Nosotros te ayudamos a convertirlo en una
            celebración.
          </p>
          <div className="cake-home-tags">
            <span>Perros y gatos</span>
            <span>2 días de anticipación</span>
            <span>La Barca, Jalisco</span>
          </div>
          <a href="/pasteles" className="button primary">
            Diseñar su pastel
          </a>
          <a href="/ingredientes" className="cake-guide-link">
            Consulta ingredientes y alergias
          </a>
        </div>
      </section>
      <section id="catalogo" className="catalog section-wrap">
        <div className="section-heading">
          <div>
            <h2>
              Su nueva parte favorita del día<span>.</span>
            </h2>
          </div>
          <p>
            Desde el primer “sentado” hasta el último paseo.
            <br />
            Hay un premio para cada colita.
          </p>
        </div>
        <div className="catalog-toolbar">
          <div
            className="filter-tabs"
            role="group"
            aria-label="Categorías de productos"
          >
            {[
              'Todos',
              'Galletas',
              'Deshidratados',
              'Masticables',
              'Vegetales',
            ].map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={category === c ? 'active' : ''}
              >
                {c === 'Todos' ? 'Todos los premios' : c}
              </button>
            ))}
          </div>
          <span className="result-count" role="status">
            {visible.length} {visible.length === 1 ? 'premio' : 'premios'} para
            descubrir
          </span>
        </div>
        <div className="product-grid">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <p className="catalog-note">
          Precios en pesos mexicanos. Fotografías ilustrativas; las piezas
          pueden variar en forma y tamaño.
        </p>
      </section>
      <section className="story-banner section-wrap">
        <div className="story-icon">
          <PawPrint size={74} strokeWidth={1.2} />
        </div>
        <div>
          <h2>
            Porque ellos nos dan todo.
            <br />Y merecen algo especial.
          </h2>
          <p>
            Somos de La Barca, Jalisco. Elaboramos premios y pasteles para
            acompañar su amistad, y queremos que este proyecto también ayude a
            los perritos que todavía esperan un hogar.
          </p>
          <a href="/nosotros" className="text-link">
            Conoce nuestra historia
          </a>
        </div>
        <div className="story-small">
          <Heart size={32} />
          <p>
            Un buen premio.
            <br />
            Un gran vínculo.
          </p>
          <span>COLITAS FELICES · MÉXICO</span>
        </div>
      </section>
      <section className="shipping-banner section-wrap">
        <Truck size={35} />
        <div>
          <h3>Felicidad hasta la puerta de tu casa.</h3>
          <p>Envío a México por $200. Gratis al comprar más de $2,500.</p>
        </div>
        <a href="/envios">Conoce los detalles</a>
      </section>
    </>
  );
}
