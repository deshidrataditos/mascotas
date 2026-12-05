'use client';
import { useState, useRef, type FormEvent } from 'react';
import {
  CalendarDays,
  Cat,
  Check,
  Dog,
  Heart,
  Info,
  MapPin,
  ShoppingBag,
} from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';
import {
  CAKE_SIZES,
  CAKE_PRICES,
  PROTEINS,
  FLOURS,
  COVERS,
  COLORS,
  ALLERGENS,
  emptyCake,
  minimumCakeDate,
  cakeChoiceLabel,
  cakeAllergens,
  validateCake,
  type CakeConfig,
  type CakeSize,
} from '../../lib/cakes';
import { money, WHATSAPP } from '../../lib/catalog';
import { useStore } from '../storefront';

export function CakeBuilder() {
  const [config, setConfig] = useState<CakeConfig>({ ...emptyCake, avoid: [] });
  const [size, setSize] = useState<CakeSize>(10);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const form = useRef<HTMLFormElement>(null);
  const { addCake, ready } = useStore();
  const selectedColor = COLORS.find((c) => c.id === config.color) || COLORS[0];
  const allergens = cakeAllergens(config);
  const conflict = allergens.filter((a) => config.avoid.includes(a));
  const dairy = allergens.includes('lacteos');
  const unavailableGroups = [PROTEINS, FLOURS, COVERS].some((choices) =>
    choices.every((o) => o.allergens.some((a) => config.avoid.includes(a))),
  );
  const update = (
    key: keyof CakeConfig,
    value: CakeConfig[keyof CakeConfig],
  ) => {
    setConfig((c) => {
      const next = { ...c, [key]: value };
      if (key === 'cover') {
        next.dairyTolerance = false;
        if (value === 'sin') next.color = 'natural';
      }
      return next;
    });
    setErrors((e) => ({
      ...e,
      [key]: '',
      ...(key === 'cover' ? { dairyTolerance: '', color: '' } : {}),
      ...(['protein', 'flour', 'cover', 'avoid'].includes(key)
        ? { avoid: '' }
        : {}),
    }));
  };
  function error(key: string) {
    return errors[key] ? (
      <p id={`cake-${key}-error`} className="field-error" tabIndex={-1}>
        {errors[key]}
      </p>
    ) : null;
  }
  function select(
    key: 'protein' | 'flour' | 'cover',
    label: string,
    choices: typeof PROTEINS,
  ) {
    return (
      <label className="field cake-select-field" htmlFor={`cake-${key}`}>
        <span id={`cake-${key}-label`}>{label}</span>
        <NativeSelect
          className="cake-native"
          id={`cake-${key}`}
          aria-labelledby={`cake-${key}-label`}
          name={key}
          value={config[key]}
          aria-invalid={!!errors[key]}
          aria-describedby={[
            choices.find((o) => o.id === config[key])?.note
              ? `cake-${key}-note`
              : '',
            errors[key] ? `cake-${key}-error` : '',
          ]
            .filter(Boolean)
            .join(' ')}
          onChange={(e) => update(key, e.target.value)}
        >
          {choices.map((o) => (
            <NativeSelectOption
              key={o.id}
              value={o.id}
              disabled={o.allergens.some((a) => config.avoid.includes(a))}
            >
              {o.label}
              {o.allergens.some((a) => config.avoid.includes(a))
                ? ' · ingrediente a evitar'
                : ''}
            </NativeSelectOption>
          ))}
        </NativeSelect>
        {choices.find((o) => o.id === config[key])?.note && (
          <small className="choice-note" id={`cake-${key}-note`}>
            {choices.find((o) => o.id === config[key])?.note}
          </small>
        )}
        {error(key)}
      </label>
    );
  }
  function submit(event: FormEvent) {
    event.preventDefault();
    const next = validateCake(config);
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      requestAnimationFrame(() => {
        const target =
          form.current?.querySelector<HTMLElement>(`[name="${first}"]`) ||
          form.current?.querySelector<HTMLElement>(`#cake-${first}-error`);
        target?.focus();
      });
      return;
    }
    try {
      addCake(size, config);
      window.location.assign('/carrito');
    } catch (e) {
      setErrors({
        cake: e instanceof Error ? e.message : 'Revisa tu selección.',
      });
    }
  }
  return (
    <div className="cake-page section-wrap">
      <nav className="breadcrumbs" aria-label="Ubicación">
        <a href="/">Inicio</a>
        <span>/</span>
        <span>Pasteles personalizados</span>
      </nav>
      <div className="cake-page-heading">
        <div>
          <h1>
            Un pastel tan especial
            <br />
            como su <em>cumpleañero.</em>
          </h1>
          <p>
            Elige lo que le gusta, personaliza los detalles y celebremos juntos.
          </p>
        </div>
        <div className="cake-service">
          <span>
            <CalendarDays size={19} />
            Pide con 2 días de anticipación
          </span>
          <span>
            <MapPin size={19} />
            Recoge en La Barca, Jalisco
          </span>
        </div>
      </div>
      <div className="cake-builder-grid">
        <form ref={form} onSubmit={submit} noValidate>
          <section className="cake-step">
            <div className="cake-step-heading">
              <b>01</b>
              <div>
                <h2>Conozcamos al festejado</h2>
                <p>Su nombre será parte de la celebración.</p>
              </div>
            </div>
            <RadioGroup
              className="cake-species"
              value={config.species}
              onValueChange={(v) => update('species', v)}
              aria-label="Especie de tu mascota"
            >
              {[
                { id: 'perro', label: 'Es un perrito', Icon: Dog },
                { id: 'gato', label: 'Es un gatito', Icon: Cat },
              ].map(({ id, label, Icon }) => (
                <label
                  className={config.species === id ? 'selected' : ''}
                  htmlFor={`species-${id}`}
                  key={id}
                >
                  <Icon size={31} strokeWidth={1.4} />
                  <span>{label}</span>
                  <RadioGroupItem id={`species-${id}`} value={id} />
                </label>
              ))}
            </RadioGroup>
            {error('species')}
            <div className="form-grid">
              <label className="field" htmlFor="cake-name">
                <span id="cake-name-label">Nombre de tu mascota</span>
                <input
                  id="cake-name"
                  aria-labelledby="cake-name-label"
                  required
                  name="petName"
                  autoComplete="off"
                  value={config.petName}
                  maxLength={24}
                  placeholder="Ej. Chito"
                  onChange={(e) => update('petName', e.target.value)}
                  aria-invalid={!!errors.petName}
                  aria-describedby={
                    errors.petName ? 'cake-petName-error' : undefined
                  }
                />
                {error('petName')}
              </label>
              <label className="field" htmlFor="cake-date">
                <span id="cake-date-label">¿Para qué día?</span>
                <input
                  type="date"
                  required
                  id="cake-date"
                  aria-labelledby="cake-date-label"
                  name="date"
                  min={minimumCakeDate()}
                  value={config.date}
                  onChange={(e) => update('date', e.target.value)}
                  aria-invalid={!!errors.date}
                  aria-describedby={errors.date ? 'cake-date-error' : undefined}
                />
                {error('date')}
              </label>
            </div>
            <p className="cake-microcopy">
              La fecha queda sujeta a disponibilidad. Confirmaremos contigo
              antes del pago.
            </p>
          </section>
          <section className="cake-step">
            <div className="cake-step-heading">
              <b>02</b>
              <div>
                <h2>El tamaño de su celebración</h2>
                <p>Dos tamaños, el mismo cariño.</p>
              </div>
            </div>
            <RadioGroup
              value={String(size)}
              onValueChange={(v) => setSize(Number(v) as CakeSize)}
              className="cake-size-options"
              aria-label="Tamaño del pastel"
            >
              {CAKE_SIZES.map((cm) => (
                <label
                  key={cm}
                  className={size === cm ? 'selected' : ''}
                  htmlFor={`size-${cm}`}
                >
                  <div>
                    <span className="eyebrow">
                      {cm === 10 ? 'PEQUEÑO' : 'GRANDE'}
                    </span>
                    <strong>
                      {cm} <small>cm</small>
                    </strong>
                    <span className="cake-size-price">
                      {money(CAKE_PRICES[cm])} MXN
                    </span>
                    <p>
                      {cm === 14
                        ? 'Incluye galleta en forma de hueso con su nombre.'
                        : 'Su pastel personalizado para una celebración especial.'}
                    </p>
                  </div>
                  <RadioGroupItem id={`size-${cm}`} value={String(cm)} />
                </label>
              ))}
            </RadioGroup>
            <p className="cake-microcopy">
              Medida del diámetro. El tamaño del pastel no indica la porción que
              debe comer tu mascota.
            </p>
          </section>
          <section className="cake-step">
            <div className="cake-step-heading">
              <b>03</b>
              <div>
                <h2>Sus ingredientes, con cuidado</h2>
                <p>Elige ingredientes que ya tolere.</p>
              </div>
            </div>
            <details className="cake-restrictions">
              <summary>¿Hay ingredientes que deba evitar?</summary>
              <p>
                Marca alergias o restricciones conocidas. Esto filtra opciones,
                pero no garantiza una receta libre de alérgenos ni de trazas.
              </p>
              <div className="allergen-options">
                {ALLERGENS.map((a) => (
                  <label htmlFor={`avoid-${a.id}`} key={a.id}>
                    <Checkbox
                      id={`avoid-${a.id}`}
                      checked={config.avoid.includes(a.id)}
                      onCheckedChange={(checked) =>
                        update(
                          'avoid',
                          checked
                            ? [...config.avoid, a.id]
                            : config.avoid.filter((v) => v !== a.id),
                        )
                      }
                    />
                    {a.label}
                  </label>
                ))}
              </div>
              <label className="cake-check" htmlFor="cake-special">
                <Checkbox
                  id="cake-special"
                  checked={config.specialDiet}
                  onCheckedChange={(v) => update('specialDiet', !!v)}
                />
                <span>
                  Sigue una dieta veterinaria o tiene una condición de salud que
                  necesita revisión.
                </span>
              </label>
            </details>
            {config.specialDiet && (
              <p className="ingredient-caution">
                Consulta con su veterinario antes de encargarlo. Los premios
                pueden interferir con una dieta de eliminación. Revisaremos la
                solicitud antes de preparar el pastel.
              </p>
            )}
            <div className="cake-ingredients-grid">
              {select('protein', 'Elige su proteína', PROTEINS)}
              {select('flour', 'Elige su harina', FLOURS)}
              {select('cover', 'Elige su cobertura', COVERS)}
            </div>
            {conflict.length > 0 && (
              <p className="ingredient-caution" role="alert">
                Tu combinación contiene{' '}
                {conflict.map((a) => cakeChoiceLabel(ALLERGENS, a)).join(', ')}.
                Cambia las opciones para respetar las restricciones que
                marcaste.
              </p>
            )}
            {unavailableGroups && (
              <p className="ingredient-caution" role="status">
                No hay una combinación disponible para todas estas
                restricciones. Mantén las alergias marcadas y{' '}
                <a
                  href={`https://wa.me/${WHATSAPP}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  consúltanos por WhatsApp
                </a>{' '}
                antes de encargarlo.
              </p>
            )}
            {error('avoid')}
            {config.species === 'gato' && (
              <p className="cake-species-note">
                <Cat size={19} />
                Para gatos recomendamos una cobertura sin lácteos. La tolerancia
                depende de cada mascota; atún e hígado necesitan revisión de
                receta y porción.
              </p>
            )}
            {dairy && (
              <>
                <label className="cake-check" htmlFor="cake-dairy">
                  <Checkbox
                    id="cake-dairy"
                    name="dairyTolerance"
                    checked={config.dairyTolerance}
                    onCheckedChange={(v) => update('dairyTolerance', !!v)}
                    aria-invalid={!!errors.dairyTolerance}
                    aria-required="true"
                    aria-describedby={
                      errors.dairyTolerance
                        ? 'cake-dairyTolerance-error'
                        : undefined
                    }
                  />
                  <span>
                    Mi mascota ha tolerado los lácteos de esta cobertura.
                    Entiendo que “griego” y “light” no significan sin lactosa.
                  </span>
                </label>
                {error('dairyTolerance')}
              </>
            )}
            <a className="cake-guide-link" href="/ingredientes" target="_blank">
              Consulta nuestra guía de ingredientes y alergias
            </a>
          </section>
          <section className="cake-step">
            <div className="cake-step-heading">
              <b>04</b>
              <div>
                <h2>Dale su toque de color</h2>
                <p>Elige un acabado que vaya con su personalidad.</p>
              </div>
            </div>
            <RadioGroup
              className="cake-color-options"
              aria-label="Color de la cobertura"
              value={config.color}
              onValueChange={(v) => update('color', v)}
            >
              {COLORS.map((color) => (
                <label
                  key={color.id}
                  htmlFor={`color-${color.id}`}
                  className={`${config.color === color.id ? 'selected' : ''} ${config.cover === 'sin' && color.id !== 'natural' ? 'unavailable' : ''}`}
                >
                  <span
                    className="color-circle"
                    style={{ background: color.hex }}
                  >
                    {config.color === color.id && <Check size={17} />}
                  </span>
                  <span>{color.label}</span>
                  <RadioGroupItem
                    id={`color-${color.id}`}
                    value={color.id}
                    disabled={config.cover === 'sin' && color.id !== 'natural'}
                  />
                </label>
              ))}
            </RadioGroup>
            {error('color')}
            <p className="cake-microcopy">
              Los tonos son orientativos. El colorante y la decoración se
              confirman según los ingredientes y las restricciones de tu
              mascota.
            </p>
          </section>
          <section className="cake-checkout-action">
            <div className="pickup-inline">
              <MapPin size={22} />
              <div>
                <strong>Recogida en La Barca, Jalisco</strong>
                <p>
                  No enviamos pasteles al resto de la República. Si agregas
                  premios, todo el pedido se recoge junto con el pastel.
                </p>
              </div>
            </div>
            <label className="cake-check" htmlFor="cake-acknowledged">
              <Checkbox
                id="cake-acknowledged"
                name="acknowledged"
                checked={config.acknowledged}
                onCheckedChange={(v) => update('acknowledged', !!v)}
                aria-invalid={!!errors.acknowledged}
                aria-required="true"
                aria-describedby={
                  errors.acknowledged ? 'cake-acknowledged-error' : undefined
                }
              />
              <span>
                Revisé los ingredientes y las restricciones. Entiendo que es un
                premio ocasional, que no se garantiza ausencia de alérgenos y
                que la fecha, decoración y recogida se confirman por WhatsApp.
              </span>
            </label>
            {error('acknowledged')}
            {error('cake')}
            {Object.values(errors).some(Boolean) && (
              <p className="error-summary" role="alert">
                Revisa los campos indicados para agregar su pastel.
              </p>
            )}
            <button
              className="button primary wide"
              type="submit"
              disabled={!ready}
            >
              <ShoppingBag size={19} />
              Agregar su pastel · {money(CAKE_PRICES[size])}
            </button>
          </section>
        </form>
        <aside className="cake-live-preview">
          <div className="cake-preview-photo">
            <img
              src="/images/pastel-chito.webp"
              alt="Pastel real de Colitas Felices con cobertura azul y galleta para Chito"
              fetchPriority="high"
            />
            <span>UN PASTEL HECHO POR NOSOTROS</span>
          </div>
          <div className="cake-preview-content">
            <h2>
              {config.petName.trim()
                ? `El pastel de ${config.petName.trim()}`
                : 'Su próxima gran celebración'}
            </h2>
            <div className="cake-preview-price">
              <span>{size} cm de diámetro</span>
              <strong>
                {money(CAKE_PRICES[size])}
                <small> MXN</small>
              </strong>
            </div>
            <dl>
              <div>
                <dt>Para</dt>
                <dd>{config.species === 'gato' ? 'Gato' : 'Perro'}</dd>
              </div>
              <div>
                <dt>Proteína</dt>
                <dd>{cakeChoiceLabel(PROTEINS, config.protein)}</dd>
              </div>
              <div>
                <dt>Harina</dt>
                <dd>{cakeChoiceLabel(FLOURS, config.flour)}</dd>
              </div>
              <div>
                <dt>Cobertura</dt>
                <dd>{cakeChoiceLabel(COVERS, config.cover)}</dd>
              </div>
              <div>
                <dt>Color</dt>
                <dd>
                  <i style={{ background: selectedColor.hex }} />
                  {selectedColor.label}
                </dd>
              </div>
              <div>
                <dt>Fecha</dt>
                <dd>
                  {config.date
                    ? config.date.split('-').reverse().join('/')
                    : 'Por elegir'}
                </dd>
              </div>
            </dl>
            {size === 14 && (
              <p className="cake-included">
                <Check size={17} />
                Incluye galleta en forma de hueso personalizada.
              </p>
            )}
            <p className="cake-photo-note">
              La foto muestra un pastel ya elaborado. La decoración se adapta a
              tu selección; las galletas se revisan junto con el resto de la
              receta.
            </p>
            <div className="cake-social-note">
              <Heart size={16} />
              <span>
                Reservaremos el 5% de esta venta para apoyar campañas de
                atención a perritos en situación de calle.
              </span>
            </div>
          </div>
        </aside>
      </div>
      <p className="cake-bottom-note">
        <Info size={18} />
        Tu pedido será una solicitud: antes de prepararlo confirmaremos
        ingredientes, disponibilidad y horario de recogida.
      </p>
    </div>
  );
}
