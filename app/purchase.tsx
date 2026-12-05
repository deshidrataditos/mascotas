'use client';
import { useState, useRef, useEffect, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  Heart,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
} from 'lucide-react';
import { useStore, ProductImage } from './storefront';
import {
  WEIGHTS,
  MX_STATES,
  money,
  weightLabel,
  type Product,
  type Weight,
} from '../lib/catalog';
import {
  totalsFor,
  cartItemKey,
  cartLine,
  hasCake,
  isCakeItem,
  cakeCartErrors,
  MAX_QUANTITY,
  emptyShipping,
  validateShipping,
  whatsappOrder,
  type ShippingData,
} from '../lib/commerce';

export function Steps({ step }: { step: number }) {
  return (
    <nav className="steps" aria-label="Pasos del pedido">
      {[
        { name: 'Carrito', url: '/carrito' },
        { name: 'Vista previa', url: '/pedido' },
        { name: 'Datos del pedido', url: '/checkout' },
      ].map((s, i) => (
        <span
          key={s.name}
          className={step === i ? 'current' : step > i ? 'done' : ''}
          aria-current={step === i ? 'step' : undefined}
        >
          {i < step ? (
            <a href={s.url}>
              <b>
                <Check size={14} />
              </b>
              {s.name}
            </a>
          ) : (
            <>
              <b>{i + 1}</b>
              {s.name}
            </>
          )}
          {i < 2 && <ChevronRight size={16} />}
        </span>
      ))}
    </nav>
  );
}
export function Quantity({
  value,
  onChange,
  name,
  max = MAX_QUANTITY,
}: {
  value: number;
  onChange: (n: number) => void;
  name: string;
  max?: number;
}) {
  return (
    <div className="quantity">
      <button
        type="button"
        disabled={value <= 1}
        aria-label={`Reducir cantidad de ${name}`}
        onClick={() => onChange(value - 1)}
      >
        <Minus size={15} />
      </button>
      <span aria-label={`Cantidad: ${value}`}>{value}</span>
      <button
        type="button"
        disabled={value >= max}
        aria-label={`Aumentar cantidad de ${name}`}
        onClick={() => onChange(value + 1)}
      >
        <Plus size={15} />
      </button>
    </div>
  );
}
function ShippingProgress() {
  const { cart } = useStore();
  const { subtotal } = totalsFor(cart);
  if (hasCake(cart))
    return (
      <div className="shipping-progress">
        <p>
          <MapPin size={19} />
          Tu pedido se recoge en La Barca, Jalisco.
        </p>
        <small>
          Incluye pastel fresco: todos los artículos se recogen juntos. Sin
          envío por paquetería.
        </small>
      </div>
    );
  return (
    <div className="shipping-progress">
      <p>
        <Truck size={19} />
        {subtotal > 2500
          ? '¡Tu pedido tiene envío gratis!'
          : subtotal === 2500
            ? 'Agrega un premio más para obtener envío gratis.'
            : `Agrega más de ${money(2500 - subtotal)} para recibir envío gratis.`}
      </p>
      <div className="progress-track">
        <span style={{ width: `${Math.min((subtotal / 2501) * 100, 100)}%` }} />
      </div>
      <small>Envío gratis en compras mayores a $2,500 MXN.</small>
    </div>
  );
}
export function Summary({
  children,
  showItems = false,
}: {
  children?: React.ReactNode;
  showItems?: boolean;
}) {
  const { cart } = useStore();
  const t = totalsFor(cart);
  return (
    <aside className="order-summary">
      <h2>Resumen de tu pedido</h2>
      {showItems && (
        <div className="summary-items">
          {cart.map((i) => {
            const p = cartLine(i);
            return (
              <div key={cartItemKey(i)}>
                <ProductImage product={p} />
                <span>
                  {p.name}
                  <small>
                    {p.presentation} · Cantidad: {i.quantity}
                  </small>
                </span>
                <b>{money(p.unitPrice * i.quantity)}</b>
              </div>
            );
          })}
        </div>
      )}
      <dl>
        <div>
          <dt>
            Subtotal ({t.count} {t.count === 1 ? 'artículo' : 'artículos'})
          </dt>
          <dd>{money(t.subtotal)}</dd>
        </div>
        <div>
          <dt>{hasCake(cart) ? 'Recogida en La Barca' : 'Envío a México'}</dt>
          <dd className={t.shipping === 0 ? 'free-shipping' : ''}>
            {hasCake(cart)
              ? 'Sin costo'
              : t.shipping === 0
                ? 'Gratis'
                : money(t.shipping)}
          </dd>
        </div>
        <div className="summary-total">
          <dt>Total</dt>
          <dd>
            {money(t.total)} <small>MXN</small>
          </dd>
        </div>
      </dl>
      {children}
      <p className="summary-footnote">
        <MessageCircle size={15} />
        Confirmamos disponibilidad y pago contigo por WhatsApp.
      </p>
    </aside>
  );
}
function EmptyCart() {
  return (
    <div className="empty-state">
      <span>
        <ShoppingBag size={44} strokeWidth={1.3} />
      </span>
      <h1 tabIndex={-1}>Tu carrito está vacío</h1>
      <p>
        Tu carrito está vacío. Encuentra ese premio que hará mover su colita.
      </p>
      <a className="button primary" href="/#catalogo">
        Explorar los premios
      </a>
      <a className="button secondary" href="/pasteles">
        Personalizar un pastel
      </a>
    </div>
  );
}
export function CartPage({ review = false }: { review?: boolean }) {
  const { cart, ready, setQuantity } = useStore();
  const staleCakes = cakeCartErrors(cart);
  const cartHeading = useRef<HTMLHeadingElement>(null);
  if (!ready)
    return (
      <div className="loading-state" role="status">
        Preparando tu carrito…
      </div>
    );
  if (!cart.length) return <EmptyCart />;
  return (
    <div className="purchase-page section-wrap">
      <Steps step={review ? 1 : 0} />
      <div className="page-heading">
        <h1 ref={cartHeading} tabIndex={-1}>
          {review
            ? 'Un vistazo antes de continuar.'
            : 'Su felicidad empieza aquí.'}
        </h1>
        <p>
          {review
            ? 'Revisa los productos, las presentaciones y el total. En el siguiente paso agregas tus datos del pedido.'
            : 'Revisa tus premios y ajusta las cantidades. Nosotros nos encargamos de preparar la felicidad.'}
        </p>
      </div>
      <div className="purchase-grid">
        <div>
          <ShippingProgress />
          {staleCakes.length > 0 && (
            <div className="error-summary" role="alert">
              {staleCakes.join(' ')} Retira el pastel y personalízalo con una
              nueva fecha.
            </div>
          )}
          <div className="cart-items">
            {cart.map((item) => {
              const product = cartLine(item);
              return (
                <article className="cart-row" key={cartItemKey(item)}>
                  <a href={product.href}>
                    <ProductImage product={product} />
                  </a>
                  <div className="cart-row-copy">
                    <span className="eyebrow">{product.category}</span>
                    <a href={product.href}>
                      <h2>{product.name}</h2>
                    </a>
                    <p>
                      {product.presentation} <span>·</span>{' '}
                      {money(product.unitPrice)}{' '}
                      {isCakeItem(item) ? 'por pastel' : 'por bolsa'}
                    </p>
                    {product.details.length > 0 && (
                      <ul className="cart-cake-details">
                        {product.details.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    )}
                    {review ? (
                      <span className="review-quantity">
                        Cantidad: {item.quantity}
                      </span>
                    ) : (
                      <Quantity
                        value={item.quantity}
                        max={isCakeItem(item) ? 10 : MAX_QUANTITY}
                        onChange={(n) => setQuantity(cartItemKey(item), n)}
                        name={`${product.name} de ${product.presentation}`}
                      />
                    )}
                  </div>
                  <div className="cart-row-end">
                    <strong>{money(product.unitPrice * item.quantity)}</strong>
                    {!review && (
                      <button
                        onClick={() => {
                          setQuantity(cartItemKey(item), 0);
                          requestAnimationFrame(() => {
                            (
                              cartHeading.current ||
                              document.querySelector<HTMLElement>(
                                '.empty-state h1',
                              )
                            )?.focus();
                          });
                        }}
                        aria-label={`Eliminar ${product.name} de ${product.presentation}`}
                      >
                        <Trash2 size={17} />
                        <span>Eliminar</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
          <a href={review ? '/carrito' : '/#catalogo'} className="text-link">
            {review ? 'Editar mi carrito' : 'Seguir descubriendo premios'}
          </a>
        </div>
        <Summary>
          {staleCakes.length > 0 ? (
            <div className="order-recovery">
              <p>
                Primero elimina el pastel con fecha vencida de tu carrito.
                Después podrás personalizarlo con una nueva fecha.
              </p>
              <a
                className="button secondary wide"
                href={review ? '/carrito' : '/pasteles'}
              >
                {review ? 'Editar mi carrito' : 'Elegir una nueva fecha'}
              </a>
            </div>
          ) : (
            <a
              href={review ? '/checkout' : '/pedido'}
              className="button primary wide"
            >
              {review ? 'Continuar a datos del pedido' : 'Ver vista previa'}
            </a>
          )}
          <p className="small-note">
            {review
              ? hasCake(cart)
                ? 'Todos los artículos se recogen en La Barca.'
                : 'El envío se calcula sobre el subtotal de productos.'
              : 'Puedes revisar todo antes de finalizar.'}
          </p>
        </Summary>
      </div>
    </div>
  );
}

export function ProductDetail({ product }: { product: Product }) {
  const [weight, setWeight] = useState<Weight>(100);
  const [quantity, setQuantity] = useState(1);
  const { add, ready } = useStore();
  return (
    <div className="detail-page section-wrap">
      <nav className="breadcrumbs" aria-label="Ubicación">
        <a href="/">Inicio</a>
        <ChevronRight size={14} />
        <a href="/#catalogo">Premios</a>
        <ChevronRight size={14} />
        <span>{product.name}</span>
      </nav>
      <div className="detail-grid">
        <div>
          <ProductImage product={product} />
          <p className="catalog-note">
            Fotografía ilustrativa. Las piezas pueden variar naturalmente.
          </p>
        </div>
        <div className="detail-copy">
          <span className="eyebrow">
            {product.category} · {product.tag}
          </span>
          <h1>{product.name}</h1>
          <p className="detail-intro">{product.description}</p>
          {product.useNote && (
            <p className="ingredient-caution">{product.useNote}</p>
          )}
          <div className="detail-price">
            {money(product.prices[weight])}
            <span>MXN · {weightLabel(weight)} de peso neto</span>
          </div>
          <fieldset className="weight-picker">
            <legend>Elige su presentación</legend>
            <div>
              {WEIGHTS.map((w) => (
                <button
                  type="button"
                  className={weight === w ? 'selected' : ''}
                  key={w}
                  aria-pressed={weight === w}
                  onClick={() => setWeight(w)}
                >
                  {weightLabel(w)}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="detail-buy">
            <Quantity
              value={quantity}
              onChange={setQuantity}
              name={product.name}
            />
            <button
              disabled={!ready}
              className="button primary"
              onClick={() => add(product.id, weight, quantity)}
            >
              Agregar {money(product.prices[weight] * quantity)}
              <Plus size={19} />
            </button>
          </div>
          <p className="detail-shipping">
            <Truck size={18} />
            Envío $200. Gratis en compras mayores a $2,500.
          </p>
          <div className="detail-accordions">
            <details open>
              <summary>Ingredientes y textura</summary>
              <p>{product.ingredients}</p>
              <p>{product.texture}.</p>
            </details>
            <details>
              <summary>Cómo disfrutar este premio</summary>
              <p>
                {product.useNote ||
                  'Premio complementario para perros. No sustituye una alimentación completa. Ofrécelo bajo supervisión, en una porción adecuada al tamaño de tu perro y con agua fresca disponible. Retira los trozos que puedan tragarse enteros.'}
              </p>
            </details>
            <details>
              <summary>Conservación y presentación</summary>
              <p>
                Revisa las instrucciones, el lote y la fecha de consumo
                indicados en el empaque. El peso neto corresponde al producto
                deshidratado; el número y tamaño de piezas pueden variar.
              </p>
            </details>
          </div>
        </div>
      </div>
      <section className="detail-help">
        <Heart size={26} />
        <div>
          <h2>¿No sabes cuál elegir?</h2>
          <p>
            Cuéntanos qué le gusta a tu perro y te ayudamos a encontrar su
            premio.
          </p>
        </div>
        <a href="/envios" className="text-link">
          Resolvemos tus dudas
        </a>
      </section>
    </div>
  );
}

export function Checkout() {
  const { cart, ready } = useStore();
  const pickup = hasCake(cart);
  const staleCakes = cakeCartErrors(cart);
  const [data, setData] = useState<ShippingData>({ ...emptyShipping });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ShippingData, string>>
  >({});
  const [review, setReview] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [opened, setOpened] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const reviewRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    try {
      const draft = JSON.parse(
        sessionStorage.getItem('colitas-shipping-draft-v1') || '{}',
      );
      const restored = { ...emptyShipping };
      for (const key of Object.keys(restored) as (keyof ShippingData)[]) {
        if (key !== 'consent' && typeof draft?.[key] === 'string')
          restored[key] = draft[key].slice(0, 500);
      }
      setData(restored);
    } catch {
      /* The form remains usable without browser storage. */
    }
  }, []);
  const change = (key: keyof ShippingData, value: string | boolean) => {
    const next = { ...data, [key]: value };
    setData(next);
    try {
      sessionStorage.setItem(
        'colitas-shipping-draft-v1',
        JSON.stringify({ ...next, consent: false }),
      );
    } catch {
      /* Draft persistence is optional. */
    }
    setCopied(false);
    setCopyError(false);
    setErrors((e) => ({ ...e, [key]: undefined }));
  };
  function submit(e: FormEvent) {
    e.preventDefault();
    const next = validateShipping(data, { pickup });
    setErrors(next);
    if (staleCakes.length) return;
    if (Object.keys(next).length) {
      const key = Object.keys(next)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${key}"]`)?.focus();
      return;
    }
    setReview(true);
    setTimeout(() => reviewRef.current?.focus(), 0);
  }
  function field(
    key: Exclude<keyof ShippingData, 'consent' | 'state'>,
    label: string,
    options: {
      type?: string;
      autoComplete?: string;
      optional?: boolean;
      inputMode?: 'numeric' | 'tel';
      wide?: boolean;
    } = {},
  ) {
    return (
      <label
        className={`field ${options.wide ? 'field-wide' : ''}`}
        htmlFor={key}
      >
        <span id={`${key}-label`}>
          {label}
          {options.optional && <small> (opcional)</small>}
        </span>
        <input
          id={key}
          aria-labelledby={`${key}-label`}
          name={key}
          type={options.type || 'text'}
          autoComplete={options.autoComplete}
          autoCapitalize={key === 'email' ? 'none' : undefined}
          spellCheck={key === 'email' ? false : undefined}
          inputMode={options.inputMode}
          value={data[key]}
          maxLength={key === 'postalCode' ? 5 : 500}
          required={!options.optional}
          aria-invalid={!!errors[key]}
          aria-describedby={errors[key] ? `${key}-error` : undefined}
          onChange={(e) => change(key, e.target.value)}
        />
        {errors[key] && (
          <span className="field-error" id={`${key}-error`}>
            {errors[key]}
          </span>
        )}
      </label>
    );
  }
  if (!ready)
    return (
      <div className="loading-state" role="status">
        Preparando tu pedido…
      </div>
    );
  if (!cart.length) return <EmptyCart />;
  const order = review && !staleCakes.length ? whatsappOrder(cart, data) : null;
  return (
    <div className="purchase-page section-wrap">
      <Steps step={2} />
      <div className="page-heading">
        <h1>
          {review
            ? 'Todo listo para compartir.'
            : pickup
              ? '¿Quién recoge su pastel?'
              : '¿A dónde enviamos su felicidad?'}
        </h1>
        <p>
          {review
            ? 'Revisa los datos y abre WhatsApp para enviar tu solicitud.'
            : pickup
              ? 'Recogida en La Barca, Jalisco. Confirmaremos dirección, fecha y horario por WhatsApp.'
              : 'Completa tus datos. Después podrás revisar y solicitar el pedido por WhatsApp.'}
        </p>
      </div>
      <div className="purchase-grid checkout-grid">
        <div>
          {staleCakes.length > 0 && (
            <div className="error-summary" role="alert">
              {staleCakes.join(' ')}{' '}
              <a href="/carrito">Vuelve al carrito y actualiza el pastel.</a>
            </div>
          )}
          {review && order ? (
            <section className="checkout-card final-review">
              <CheckCircle2 size={35} />
              <h2 tabIndex={-1} ref={reviewRef}>
                Revisa tus datos del pedido
              </h2>
              <h3>
                {data.firstName} {data.lastName}
              </h3>
              <p>
                {pickup ? (
                  <>
                    Recogida en La Barca, Jalisco.
                    <br />
                    Dirección y horario por confirmar.
                  </>
                ) : (
                  <>
                    {data.street} {data.exterior}
                    {data.interior && `, interior ${data.interior}`}
                    <br />
                    {data.neighborhood}
                    <br />
                    {data.city}, {data.municipality}
                    <br />
                    {data.state}, C.P. {data.postalCode}, México
                  </>
                )}
              </p>
              <p>
                {data.email}
                <br />
                {data.phone}
              </p>
              {data.references && (
                <p>
                  <strong>Referencias:</strong> {data.references}
                </p>
              )}
              {data.notes && (
                <p>
                  <strong>Notas:</strong> {data.notes}
                </p>
              )}
              <button
                className="text-link"
                onClick={() => {
                  setReview(false);
                  setOpened(false);
                  setCopied(false);
                  setCopyError(false);
                  requestAnimationFrame(() =>
                    formRef.current
                      ?.querySelector<HTMLInputElement>('[name="firstName"]')
                      ?.focus(),
                  );
                }}
              >
                Editar datos del pedido
              </button>
              <div className="whatsapp-explanation">
                <MessageCircle size={22} />
                <p>
                  Al abrir WhatsApp, encontrarás tu mensaje preparado. Presiona
                  enviar en WhatsApp para que lo recibamos. Te confirmaremos
                  disponibilidad, entrega y forma de pago.
                </p>
              </div>
              <a
                className="button primary wide"
                href={order.url}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpened(true)}
              >
                Solicitar pedido por WhatsApp
              </a>
              {opened && (
                <p role="status" className="info-message">
                  WhatsApp se abrió en otra pestaña. El pedido sigue pendiente
                  de enviar y confirmar; no se ha realizado ningún cobro.
                </p>
              )}
              <details className="message-fallback">
                <summary>¿No se abrió WhatsApp? Copia tu pedido</summary>
                <textarea
                  readOnly
                  value={order.message}
                  aria-label="Mensaje completo del pedido"
                  rows={10}
                />
                <button
                  className="button secondary"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(order.message);
                      setCopied(true);
                      setCopyError(false);
                    } catch {
                      setCopied(false);
                      setCopyError(true);
                    }
                  }}
                >
                  <Copy size={16} />
                  {copied ? 'Mensaje copiado' : 'Copiar mensaje'}
                </button>
                <p role="status">
                  {copyError
                    ? 'No se pudo copiar automáticamente. Selecciona el mensaje de arriba y cópialo manualmente.'
                    : copied
                      ? 'El mensaje está copiado y listo para pegar.'
                      : ''}
                </p>
                <p>
                  También puedes seleccionar el texto y enviarlo al 393 108
                  0571.
                </p>
              </details>
            </section>
          ) : (
            <form ref={formRef} onSubmit={submit} noValidate>
              <button
                type="button"
                className="text-link draft-reset"
                onClick={() => {
                  setData({ ...emptyShipping });
                  setErrors({});
                  try {
                    sessionStorage.removeItem('colitas-shipping-draft-v1');
                  } catch {
                    /* No saved draft. */
                  }
                  formRef.current
                    ?.querySelector<HTMLInputElement>('[name="firstName"]')
                    ?.focus();
                }}
              >
                Borrar datos del formulario
              </button>
              <p className="form-instructions">
                Completa todos los campos salvo los marcados como opcionales. Tu
                borrador se conserva en esta pestaña; vuelve a confirmar tu
                autorización al regresar.
              </p>
              <section className="checkout-card">
                <h2>
                  <span>01</span>Datos de contacto
                </h2>
                <div className="form-grid">
                  {field('firstName', 'Nombre(s)', {
                    autoComplete: 'given-name',
                  })}
                  {field('lastName', 'Apellidos', {
                    autoComplete: 'family-name',
                  })}
                  {field('email', 'Correo electrónico', {
                    type: 'email',
                    autoComplete: 'email',
                  })}
                  {field('phone', 'Teléfono (10 dígitos)', {
                    type: 'tel',
                    autoComplete: 'tel-national',
                    inputMode: 'tel',
                  })}
                </div>
              </section>
              {!pickup && (
                <section className="checkout-card">
                  <h2>
                    <span>02</span>Dirección de entrega
                  </h2>
                  <div className="country-label">
                    <MapPin size={18} />
                    México <span>Envíos nacionales</span>
                  </div>
                  <div className="form-grid">
                    {field('postalCode', 'Código postal', {
                      autoComplete: 'postal-code',
                      inputMode: 'numeric',
                    })}
                    <label className="field" htmlFor="state">
                      <span id="state-label">Estado</span>
                      <select
                        id="state"
                        aria-labelledby="state-label"
                        name="state"
                        value={data.state}
                        required
                        aria-invalid={!!errors.state}
                        aria-describedby={
                          errors.state ? 'state-error' : undefined
                        }
                        autoComplete="address-level1"
                        onChange={(e) => change('state', e.target.value)}
                      >
                        <option value="">Selecciona un estado</option>
                        {MX_STATES.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                      {errors.state && (
                        <span className="field-error" id="state-error">
                          {errors.state}
                        </span>
                      )}
                    </label>
                    {field('municipality', 'Municipio o alcaldía', {
                      autoComplete: 'address-level2',
                    })}
                    {field('city', 'Ciudad o localidad')}
                    {field('neighborhood', 'Colonia', {
                      autoComplete: 'address-level3',
                    })}
                    {field('street', 'Calle', {
                      autoComplete: 'address-line1',
                    })}
                    {field('exterior', 'Número exterior')}
                    {field('interior', 'Número interior', { optional: true })}
                    {field('references', 'Referencias de entrega', {
                      optional: true,
                      wide: true,
                    })}
                  </div>
                </section>
              )}
              <section className="checkout-card">
                <h2>
                  <span>{pickup ? '02' : '03'}</span>Últimos detalles
                </h2>
                {field('notes', 'Notas del pedido', {
                  optional: true,
                  wide: true,
                })}
                <div className="payment-method">
                  <MessageCircle size={24} />
                  <div>
                    <strong>Atención y pago por WhatsApp</strong>
                    <p>
                      Confirmaremos existencias y forma de pago antes de
                      preparar tu pedido. Esta página no realiza cobros.
                    </p>
                  </div>
                </div>
                <label className="consent">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={data.consent}
                    onChange={(e) => change('consent', e.target.checked)}
                    aria-invalid={!!errors.consent}
                    aria-describedby={
                      errors.consent ? 'consent-error' : undefined
                    }
                  />
                  <span>
                    Autorizo compartir estos datos con Colitas Felices por
                    WhatsApp para gestionar mi pedido. He leído la{' '}
                    <a target="_blank" href="/privacidad">
                      información de privacidad
                    </a>{' '}
                    y las{' '}
                    <a target="_blank" href="/envios#condiciones">
                      condiciones de compra
                    </a>
                    .
                  </span>
                </label>
                {errors.consent && (
                  <p id="consent-error" className="field-error">
                    {errors.consent}
                  </p>
                )}
                {Object.values(errors).some(Boolean) && (
                  <p className="error-summary" role="alert">
                    Revisa los campos marcados antes de continuar.
                  </p>
                )}
                <button
                  className="button primary wide"
                  type="submit"
                  disabled={staleCakes.length > 0}
                >
                  Revisar y continuar
                </button>
              </section>
            </form>
          )}
          <a className="text-link" href="/pedido">
            Volver a la vista previa
          </a>
        </div>
        <Summary showItems>
          <div className="delivery-note">
            <Truck size={21} />
            <p>
              {pickup
                ? 'Recogida sin costo en La Barca, Jalisco. El pedido completo se recoge junto con el pastel. No se envían pasteles por paquetería.'
                : `Envío nacional ${totalsFor(cart).shipping === 0 ? 'gratis' : `por ${money(totalsFor(cart).shipping)}`}. Confirmaremos cobertura y fecha de entrega por WhatsApp antes del pago.`}
            </p>
          </div>
        </Summary>
      </div>
    </div>
  );
}
