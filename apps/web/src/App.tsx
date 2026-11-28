import { useMemo, useState } from "react";

type ProductId = "spray-caps" | "cups" | "cooler-bushings" | "other";

type Product = {
  id: ProductId;
  name: string;
  shortName: string;
  description: string;
  image: string;
  alt: string;
  imageClass?: string;
};

const products: Product[] = [
  {
    id: "spray-caps",
    name: "Tapas para spray",
    shortName: "Tapas",
    description: "Piezas para productos como limpia carburador y espuma de afeitar.",
    image: "/images/alpla-caps-reference.jpg",
    alt: "Tapas plásticas en varios colores, según la referencia compartida por Plásticos Meridional.",
  },
  {
    id: "cups",
    name: "Vasos plásticos",
    shortName: "Vasos",
    description: "Vasos transparentes y de colores para distintas ocasiones.",
    image: "/images/plastic-cups-reference.webp",
    alt: "Vasos plásticos apilables en negro, violeta, blanco, fucsia, naranja y verde.",
  },
  {
    id: "cooler-bushings",
    name: "Bujes para cavas",
    shortName: "Bujes",
    description: "Piezas plásticas para cavas de anime, como los bujes fabricados para Isotec.",
    image: "/images/injection-bushings.png",
    alt: "Representación ilustrativa de bujes plásticos moldeados.",
    imageClass: "product-image--illustrative",
  },
  {
    id: "other",
    name: "Otra pieza",
    shortName: "Otra pieza",
    description: "Cuéntanos qué pieza necesitas y revisamos juntos la solicitud.",
    image: "/images/injection-machine.png",
    alt: "Máquina industrial de inyección de plástico en una planta de producción.",
    imageClass: "product-image--machine",
  },
];

const colorOptions = [
  { name: "Azul navy", value: "#142B69" },
  { name: "Azul", value: "#2A62D5" },
  { name: "Rojo", value: "#C8344D" },
  { name: "Morado", value: "#713DC2" },
  { name: "Verde", value: "#198C58" },
  { name: "Blanco", value: "#F4F4F0" },
  { name: "Transparente", value: "transparent" },
];

const materialOptions = ["ABS", "Poliuretano", "Otra formulación"];
const quoteEmail = import.meta.env.VITE_QUOTE_EMAIL ?? "";
const quoteWhatsapp = (import.meta.env.VITE_QUOTE_WHATSAPP ?? "").replace(/\D/g, "");

function blendColor(hex: string, amount: number) {
  const value = hex.replace("#", "");
  const channels = [0, 2, 4].map((index) => Number.parseInt(value.slice(index, index + 2), 16));
  const target = amount > 0 ? 255 : 0;
  return `#${channels.map((channel) => Math.round(channel + (target - channel) * Math.abs(amount)).toString(16).padStart(2, "0")).join("")}`;
}

function normalizeHexColor(value: string) {
  const trimmed = value.trim();
  const candidate = trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
  return /^#[\da-f]{6}$/i.test(candidate) ? candidate.toUpperCase() : null;
}

function ProductModel({ productId, color, transparent }: { productId: ProductId; color: string; transparent: boolean }) {
  const shadow = blendColor(color, -0.38);
  const highlight = blendColor(color, 0.42);
  const fillOpacity = transparent ? 0.58 : 1;

  return (
    <svg className="product-model" viewBox="0 0 320 280" role="img" aria-label="Vista previa tridimensional de la pieza">
      <defs>
        <linearGradient id="model-body" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={shadow} />
          <stop offset=".22" stopColor={color} />
          <stop offset=".48" stopColor={highlight} />
          <stop offset=".74" stopColor={color} />
          <stop offset="1" stopColor={shadow} />
        </linearGradient>
        <linearGradient id="model-top" x1="0" x2=".8" y1="0" y2="1">
          <stop offset="0" stopColor={highlight} />
          <stop offset="1" stopColor={color} />
        </linearGradient>
        <filter id="model-shadow" x="-40%" y="-40%" width="180%" height="200%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>
      <ellipse cx="160" cy="247" rx="82" ry="13" fill="#050c1c" opacity=".32" filter="url(#model-shadow)" />
      {productId === "cups" ? (
        <g className="model-shape" fillOpacity={fillOpacity}>
          <path d="M82 67h156l-18 151c-2 17-18 29-35 29h-50c-17 0-33-12-35-29L82 67Z" fill="url(#model-body)" stroke={shadow} strokeWidth="3" />
          <ellipse cx="160" cy="68" rx="78" ry="23" fill="url(#model-top)" stroke={highlight} strokeWidth="4" />
          <ellipse cx="160" cy="69" rx="65" ry="14" fill="#f4f4f0" fillOpacity={transparent ? ".22" : ".14"} />
          <path d="M102 103 116 216M218 103l-14 113" stroke={highlight} strokeOpacity=".45" strokeWidth="4" strokeLinecap="round" />
          <path d="M112 219c24 16 72 16 96 0" fill="none" stroke={shadow} strokeOpacity=".55" strokeWidth="5" />
        </g>
      ) : productId === "cooler-bushings" ? (
        <g className="model-shape" fillOpacity={fillOpacity}>
          <path d="M75 111c0-34 38-61 85-61s85 27 85 61v75c0 34-38 61-85 61s-85-27-85-61v-75Z" fill="url(#model-body)" stroke={shadow} strokeWidth="3" />
          <ellipse cx="160" cy="111" rx="85" ry="61" fill="url(#model-top)" stroke={highlight} strokeWidth="4" />
          <ellipse cx="160" cy="111" rx="42" ry="29" fill="#0b1735" stroke={shadow} strokeWidth="4" />
          <path d="M118 112c2 12 20 22 42 22s40-10 42-22v67c-2 13-20 23-42 23s-40-10-42-23v-67Z" fill="#0b1735" fillOpacity=".5" />
          <path d="M88 183c4 24 35 44 72 47M232 183c-4 24-35 44-72 47" fill="none" stroke={highlight} strokeOpacity=".5" strokeWidth="4" />
        </g>
      ) : (
        <g className="model-shape" fillOpacity={fillOpacity}>
          <path d="M83 76c0-13 34-25 77-25s77 12 77 25v120c0 17-34 31-77 31s-77-14-77-31V76Z" fill="url(#model-body)" stroke={shadow} strokeWidth="3" />
          <ellipse cx="160" cy="76" rx="77" ry="25" fill="url(#model-top)" stroke={highlight} strokeWidth="4" />
          <ellipse cx="160" cy="77" rx="57" ry="15" fill={shadow} fillOpacity=".38" />
          <path d="M84 102c31 18 121 18 152 0M84 114c31 18 121 18 152 0M84 164c31 18 121 18 152 0M84 176c31 18 121 18 152 0" fill="none" stroke={highlight} strokeOpacity=".62" strokeWidth="3" />
          <path d="M105 88v99M215 88v99" stroke="#fff" strokeOpacity=".29" strokeWidth="5" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

function App() {
  const [selectedProductId, setSelectedProductId] = useState<ProductId>("spray-caps");
  const [material, setMaterial] = useState(materialOptions[0]);
  const [color, setColor] = useState(colorOptions[0]);
  const [customColor, setCustomColor] = useState(colorOptions[0].value);
  const [colorCode, setColorCode] = useState(colorOptions[0].value);
  const [colorMode, setColorMode] = useState<"single" | "monochromatic">("single");
  const [isCustomColor, setIsCustomColor] = useState(false);
  const [isCreated, setIsCreated] = useState(false);
  const [creationKey, setCreationKey] = useState(0);
  const [quantity, setQuantity] = useState("");
  const [company, setCompany] = useState("");
  const [otherProductDetails, setOtherProductDetails] = useState("");
  const [formMessage, setFormMessage] = useState("");

  const product = products.find((item) => item.id === selectedProductId) ?? products[0];
  const baseColor = isCustomColor ? customColor : color.value === "transparent" ? "#FFFFFF" : color.value;
  const monochromaticColors = [-0.46, -0.25, 0, 0.24, 0.47].map((amount) => blendColor(baseColor, amount));
  const chosenColor = isCustomColor
    ? `${colorMode === "monochromatic" ? "Gama monocromática" : "Color a medida"} (${customColor.toUpperCase()})`
    : color.name;

  const message = useMemo(() => {
    const lines = [
      "Hola, quiero solicitar una cotización a Plásticos Meridional.",
      "",
      `Producto: ${product.name}`,
      `Material: ${material}`,
      `Color: ${chosenColor}`,
      `Cantidad aproximada: ${quantity ? `${Number(quantity).toLocaleString("es-VE")} unidades` : "Por definir"}`,
      selectedProductId === "other" && otherProductDetails.trim() ? `Descripción de la pieza: ${otherProductDetails.trim()}` : "",
      company.trim() ? `Empresa: ${company.trim()}` : "",
      "La combinación queda sujeta a confirmación técnica.",
    ].filter(Boolean);
    return lines.join("\n");
  }, [chosenColor, company, material, otherProductDetails, product.name, quantity, selectedProductId]);

  const whatsappHref = `https://wa.me/${quoteWhatsapp}?text=${encodeURIComponent(message)}`;
  const emailHref = `mailto:${quoteEmail}?subject=${encodeURIComponent(`Cotización: ${product.name}`)}&body=${encodeURIComponent(message)}`;

  function scrollToQuote() {
    document.querySelector("#cotizador")?.scrollIntoView({ behavior: "smooth" });
  }

  function chooseProduct(id: ProductId) {
    setSelectedProductId(id);
    setFormMessage("");
    setIsCreated(false);
  }

  function choosePresetColor(option: (typeof colorOptions)[number]) {
    setColor(option);
    setColorMode("single");
    setIsCustomColor(false);
    if (option.value !== "transparent") {
      setCustomColor(option.value);
      setColorCode(option.value);
    }
    setIsCreated(false);
  }

  function updateCustomColor(value: string) {
    setColorCode(value);
    setIsCustomColor(true);
    setFormMessage("");
    setIsCreated(false);
    const normalized = normalizeHexColor(value);
    if (normalized) {
      setCustomColor(normalized);
    }
  }

  function activateMonochromaticMode() {
    const currentColor = (isCustomColor ? customColor : color.value === "transparent" ? "#FFFFFF" : color.value).toUpperCase();
    setCustomColor(currentColor);
    setColorCode(currentColor);
    setColorMode("monochromatic");
    setIsCustomColor(true);
    setIsCreated(false);
  }

  function createProduct() {
    const normalizedColor = normalizeHexColor(colorCode);
    if (isCustomColor && !normalizedColor) {
      setFormMessage("Revisa el código HEX: usa seis caracteres, por ejemplo #142B69.");
      document.querySelector<HTMLInputElement>("#color-code")?.focus();
      return;
    }
    if (isCustomColor && normalizedColor) {
      setColorCode(normalizedColor);
      setCustomColor(normalizedColor);
    }
    setFormMessage("");
    setCreationKey((current) => current + 1);
    setIsCreated(true);
  }

  function handleQuote(channel: "whatsapp" | "email") {
    if (!quantity || !Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
      setFormMessage("Indica una cantidad entera para preparar tu solicitud.");
      document.querySelector<HTMLInputElement>("#quantity")?.focus();
      return;
    }
    if (selectedProductId === "other" && !otherProductDetails.trim()) {
      setFormMessage("Describe brevemente la pieza que necesitas.");
      document.querySelector<HTMLInputElement>("#other-product")?.focus();
      return;
    }
    setFormMessage("Tu mensaje está listo con las opciones seleccionadas.");
    if (channel === "whatsapp") {
      window.open(whatsappHref, "_blank", "noopener,noreferrer");
      return;
    }
    window.location.href = emailHref;
  }

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Plásticos Meridional, inicio">
          <span className="wordmark__name">PLÁSTICOS</span>
          <span className="wordmark__sub">MERIDIONAL</span>
        </a>
        <nav className="main-nav" aria-label="Navegación principal">
          <a href="#productos">Productos</a>
          <a href="#proceso">Proceso</a>
          <a href="#trayectoria">Trayectoria</a>
        </nav>
        <button className="button button--navy button--small header-cta" onClick={scrollToQuote}>
          Pedir cotización
        </button>
      </header>

      <main>
        <section className="hero section-wrap" id="inicio">
          <div className="hero__copy">
            <p className="eyebrow"><span className="eyebrow__dot" /> INYECCIÓN PLÁSTICA · VENEZUELA</p>
            <h1>Ideas que toman <span>forma.</span></h1>
            <p className="hero__lead">
              Más de 60 años convirtiendo plástico en piezas para fabricantes y distribuidores.
            </p>
            <div className="hero__actions">
              <button className="button button--navy" onClick={scrollToQuote}>Cotiza tu pieza</button>
              <a className="text-link" href="#proceso">Conoce el proceso</a>
            </div>
            <div className="hero__proof">
              <strong>60+</strong>
              <span>años de experiencia en<br />inyección de plástico</span>
            </div>
          </div>
          <figure className="hero__visual">
            <img
              src="/images/meridional-products-hero.png"
              alt="Composición de tapas plásticas y vasos coloridos del tipo que fabrica Plásticos Meridional."
              fetchPriority="high"
            />
            <figcaption className="hero__caption">
              <span className="caption-label">PLÁSTICOS MERIDIONAL</span>
              <span>Experiencia que se ve en cada pieza.</span>
            </figcaption>
            <span className="hero__visual-mark" aria-hidden="true">PM</span>
          </figure>
        </section>

        <section className="intro-band" aria-label="Especialidad">
          <div className="section-wrap intro-band__inner">
            <span>Fabricación por inyección</span>
            <span className="intro-band__separator" aria-hidden="true" />
            <span>Para fabricantes y distribuidores</span>
            <span className="intro-band__separator" aria-hidden="true" />
            <span>Hecho en Venezuela</span>
          </div>
        </section>

        <section className="products-section section-wrap" id="productos">
          <div className="section-heading">
            <div>
              <p className="eyebrow">LO QUE FABRICAMOS</p>
              <h2>Piezas para productos<br />que ya conoces.</h2>
            </div>
            <p className="section-heading__aside">
              Soluciones de inyección para distintas aplicaciones, materiales y colores.
            </p>
          </div>

          <div className="product-grid">
            {products.slice(0, 3).map((item, index) => (
              <article className={`product-card product-card--${index + 1}`} key={item.id}>
                <button className="product-card__image-button" onClick={() => { chooseProduct(item.id); scrollToQuote(); }} aria-label={`Cotizar ${item.name}`}>
                  <img className={item.imageClass ?? ""} src={item.image} alt={item.alt} loading="lazy" />
                  {item.id === "cooler-bushings" && <span className="image-note">Imagen ilustrativa</span>}
                </button>
                <div className="product-card__body">
                  <div>
                    <p className="product-card__category">INYECCIÓN PLÁSTICA</p>
                    <h3>{item.name}</h3>
                    <p className="product-card__description">{item.description}</p>
                  </div>
                  <button className="product-card__link" onClick={() => { chooseProduct(item.id); scrollToQuote(); }}>
                    Cotizar esta pieza
                  </button>
                </div>
              </article>
            ))}
          </div>
          <p className="products-note">¿Buscas una pieza distinta? <button onClick={() => { chooseProduct("other"); scrollToQuote(); }}>Cuéntanos qué necesitas.</button></p>
        </section>

        <section className="process-section" id="proceso">
          <div className="section-wrap process-section__inner">
            <div className="process-copy">
              <p className="eyebrow eyebrow--light">ASÍ SE HACE</p>
              <h2>Del material<br />a la pieza.</h2>
              <p className="process-copy__lead">
                El material se prepara, se inyecta en un molde y, después de enfriarse, sale convertido en una pieza lista para su siguiente uso.
              </p>
              <button className="button button--light" onClick={scrollToQuote}>Empieza una cotización</button>
            </div>
            <figure className="process-image">
              <img src="/images/injection-machine.png" alt="Detalle de una máquina de inyección de plástico en producción." loading="lazy" />
              <figcaption>Un proceso preciso. Una pieza a la vez.</figcaption>
            </figure>
          </div>
          <div className="process-steps section-wrap" aria-label="Etapas del proceso">
            <div><span>Preparar</span><p>Material y color</p></div>
            <div><span>Inyectar</span><p>El molde da forma</p></div>
            <div><span>Enfriar</span><p>La pieza se afirma</p></div>
            <div><span>Expulsar</span><p>Lista para continuar</p></div>
          </div>
        </section>

        <section className="configurator-section section-wrap" id="cotizador">
          <div className="configurator-intro">
            <p className="eyebrow">HAGAMOS TU COTIZACIÓN</p>
            <h2>Tu pieza empieza<br />con una idea.</h2>
            <p>Elige lo que tienes en mente. Te responderemos para revisar la combinación y preparar una cotización.</p>
            <div className="configurator-intro__note">
              <span className="note-rule" />
              <p>Los materiales y colores finales se confirman según la pieza solicitada.</p>
            </div>
          </div>

          <div className="quote-card">
            <div className="quote-card__topline">
              <div><span>DISEÑO DE PIEZAS</span><strong>Configura tu producto</strong></div>
              <span className="designer-live"><i /> VISTA EN VIVO</span>
            </div>
            <div className={`product-stage${isCreated ? " product-stage--created" : ""}`}>
              <div className="product-stage__topline">
                <span>{isCreated ? "PIEZA CONFIGURADA" : "VISTA PREVIA DE TU PIEZA"}</span>
                <span className={`product-stage__status${isCreated ? " is-ready" : ""}`}><i />{isCreated ? "Lista para cotizar" : "Se actualiza al instante"}</span>
              </div>
              <div className="product-stage__canvas">
                <div className="product-stage__machine">
                  <img src="/images/injection-machine.png" alt="Máquina de inyección de plástico." loading="lazy" />
                  <span>INYECCIÓN</span>
                </div>
                <span className="product-stage__connector" aria-hidden="true"><i /></span>
                <div className={`product-stage__output${isCreated ? " is-created" : ""}`} key={`${product.id}-${creationKey}`}>
                  <ProductModel
                    productId={selectedProductId}
                    color={baseColor}
                    transparent={color.value === "transparent" && !isCustomColor}
                  />
                  <span>SALIDA DEL MOLDE</span>
                </div>
                <span className="product-stage__color" style={{ backgroundColor: color.value === "transparent" && !isCustomColor ? "rgba(255,255,255,.58)" : baseColor }} title={chosenColor} />
              </div>
              <div className="product-stage__specs">
                <div><span>PIEZA</span><strong>{product.name}</strong></div>
                <div><span>MATERIAL</span><strong>{material}</strong></div>
                <div><span>COLOR</span><strong><i style={{ backgroundColor: color.value === "transparent" && !isCustomColor ? "rgba(255,255,255,.58)" : baseColor }} />{chosenColor}</strong></div>
              </div>
            </div>

            <fieldset className="choice-fieldset">
              <legend>1. Elige el tipo de pieza</legend>
              <div className="product-choice-list">
                {products.map((item) => (
                  <button
                    type="button"
                    className={`product-choice${selectedProductId === item.id ? " is-selected" : ""}`}
                    onClick={() => chooseProduct(item.id)}
                    aria-pressed={selectedProductId === item.id}
                    key={item.id}
                  >
                    {item.shortName}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="quote-fields">
              <label className="field-label" htmlFor="material">2. Material
                <select id="material" value={material} onChange={(event) => { setMaterial(event.target.value); setIsCreated(false); }}>
                  {materialOptions.map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>
                <label className="field-label" htmlFor="quantity">Cantidad aproximada
                <span className="quantity-input-wrap">
                  <input id="quantity" type="number" inputMode="numeric" min="1" step="1" placeholder="Ej. 10.000" value={quantity} onChange={(event) => { setQuantity(event.target.value); setFormMessage(""); setIsCreated(false); }} />
                  <span>unidades</span>
                </span>
              </label>
            </div>

            {selectedProductId === "other" && (
              <label className="field-label other-product-field" htmlFor="other-product">Describe la pieza
                <input id="other-product" type="text" placeholder="¿Qué producto necesitas fabricar?" value={otherProductDetails} onChange={(event) => { setOtherProductDetails(event.target.value); setFormMessage(""); setIsCreated(false); }} />
              </label>
            )}

            <fieldset className="choice-fieldset color-fieldset">
              <legend>3. Elige tu color</legend>
              <div className="color-mode-tabs" role="group" aria-label="Modo de color">
                <button type="button" className={colorMode === "single" ? "is-active" : ""} aria-pressed={colorMode === "single"} onClick={() => { setColorMode("single"); setIsCreated(false); }}>Un color</button>
                <button type="button" className={colorMode === "monochromatic" ? "is-active" : ""} aria-pressed={colorMode === "monochromatic"} onClick={activateMonochromaticMode}>Gama monocromática</button>
              </div>
              {colorMode === "single" ? <div className="color-options">
                {colorOptions.map((option) => (
                  <button
                    type="button"
                    className={`color-option${!isCustomColor && color.name === option.name ? " is-selected" : ""}`}
                    onClick={() => choosePresetColor(option)}
                    aria-label={option.name}
                    aria-pressed={!isCustomColor && color.name === option.name}
                    key={option.name}
                  >
                    <span className={`color-option__swatch${option.value === "transparent" ? " color-option__swatch--clear" : ""}`} style={option.value !== "transparent" ? { backgroundColor: option.value } : undefined} />
                    <span>{option.name}</span>
                  </button>
                ))}
              </div> : <div className="monochrome-swatches" aria-label="Tonos monocromáticos">
                {monochromaticColors.map((shade) => (
                  <button type="button" key={shade} className={`monochrome-swatch${isCustomColor && customColor === shade ? " is-selected" : ""}`} style={{ backgroundColor: shade }} aria-label={`Elegir tono ${shade}`} aria-pressed={isCustomColor && customColor === shade} onClick={() => updateCustomColor(shade)} />
                ))}
                <span className="color-mode-hint">Tonos de un mismo color</span>
              </div>}
              <div className="color-custom-controls">
                <label className={`color-wheel${isCustomColor ? " is-selected" : ""}`} htmlFor="color-wheel" style={{ "--chosen-color": customColor } as React.CSSProperties}>
                  <input id="color-wheel" type="color" value={customColor} onChange={(event) => updateCustomColor(event.target.value.toUpperCase())} aria-label="Abrir rueda de color" />
                  <span className="color-wheel__swatch" />
                  <span>Rueda de color</span>
                </label>
                <label className="color-code-field" htmlFor="color-code">
                  <span>Código HEX</span>
                  <input id="color-code" type="text" value={colorCode} maxLength={7} placeholder="#142B69" aria-invalid={isCustomColor && !normalizeHexColor(colorCode)} onChange={(event) => updateCustomColor(event.target.value)} />
                </label>
              </div>
            </fieldset>

            <label className="field-label company-field" htmlFor="company">Empresa <span className="optional-label">OPCIONAL</span>
              <input id="company" type="text" placeholder="Nombre de la empresa" value={company} onChange={(event) => setCompany(event.target.value)} />
            </label>

            <div className="quote-summary" aria-live="polite">
              <span>Tu solicitud</span>
              <p>{product.name} · {material} · {chosenColor} · {quantity ? `${Number(quantity).toLocaleString("es-VE")} unidades` : "cantidad por definir"}</p>
            </div>

            {formMessage && <p className="form-message" role="status">{formMessage}</p>}
            {!isCreated ? (
              <div className="create-product-step">
                <button className="button button--navy create-product-button" onClick={createProduct}>Crear mi producto</button>
                <p>Puedes dejar la cantidad por definir y completar la solicitud antes de cotizar.</p>
              </div>
            ) : (
              <div className="quote-created" aria-live="polite">
                <div className="quote-created__heading"><span className="quote-created__check">✓</span><div><strong>Tu producto está creado</strong><span>Revisa tu configuración antes de cotizar.</span></div></div>
                <div className="quote-actions">
                  <button className="button button--navy" onClick={() => handleQuote("whatsapp")}>Continuar por WhatsApp</button>
                  <button className="button button--outline" onClick={() => handleQuote("email")}>Preparar correo</button>
                </div>
                <p className="quote-footnote">La selección se incluirá en el mensaje para solicitar la cotización.</p>
              </div>
            )}
          </div>
        </section>

        <section className="history-section" id="trayectoria">
          <div className="section-wrap history-section__inner">
            <div className="history-number" aria-label="Más de 60 años"><span>60</span><sup>+</sup></div>
            <div className="history-copy">
              <p className="eyebrow eyebrow--light">DESDE VENEZUELA</p>
              <h2>Décadas de experiencia.<br /><span>El mismo impulso por crear.</span></h2>
              <p>Plásticos Meridional lleva más de seis décadas trabajando con inyección plástica para fabricantes y distribuidores del país.</p>
            </div>
            <button className="button button--light history-cta" onClick={scrollToQuote}>Conversemos de tu proyecto</button>
          </div>
        </section>

        <section className="closing-section section-wrap" id="contacto">
          <div>
            <p className="eyebrow">TU PRÓXIMA PIEZA</p>
            <h2>Cuéntanos qué<br />quieres fabricar.</h2>
          </div>
          <div className="closing-section__action">
            <p>Comparte la pieza, el color, el material y la cantidad. Te ayudamos a convertirlo en una solicitud clara.</p>
            <button className="button button--navy" onClick={scrollToQuote}>Preparar cotización</button>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap site-footer__inner">
          <a className="wordmark wordmark--footer" href="#inicio" aria-label="Volver al inicio">
            <span className="wordmark__name">PLÁSTICOS</span>
            <span className="wordmark__sub">MERIDIONAL</span>
          </a>
          <span>Inyección plástica · Venezuela</span>
          <a href="#cotizador">Solicitar cotización</a>
          <small>© {new Date().getFullYear()} Plásticos Meridional</small>
        </div>
      </footer>
    </>
  );
}

export default App;
