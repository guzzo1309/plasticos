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

function App() {
  const [selectedProductId, setSelectedProductId] = useState<ProductId>("spray-caps");
  const [material, setMaterial] = useState(materialOptions[0]);
  const [color, setColor] = useState(colorOptions[0]);
  const [customColor, setCustomColor] = useState("#DEEF00");
  const [isCustomColor, setIsCustomColor] = useState(false);
  const [quantity, setQuantity] = useState("");
  const [company, setCompany] = useState("");
  const [otherProductDetails, setOtherProductDetails] = useState("");
  const [formMessage, setFormMessage] = useState("");

  const product = products.find((item) => item.id === selectedProductId) ?? products[0];
  const chosenColor = isCustomColor ? `Color a medida (${customColor.toUpperCase()})` : color.name;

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
              <span>CONFIGURADOR DE PIEZAS</span>
              <span>PLÁSTICOS MERIDIONAL</span>
            </div>
            <div className="quote-card__product">
              <div className="quote-card__machine-image">
                <img src="/images/injection-machine.png" alt="Máquina de inyección en la etapa de moldeado." loading="lazy" />
                <span>ENTRA AL MOLDE</span>
              </div>
              <div className="quote-card__product-image">
                <img src={product.image} alt={product.alt} className={product.imageClass ?? ""} key={product.image} />
                <span className="quote-card__image-caption">SALE COMO PIEZA</span>
              </div>
              <div className="quote-card__product-name">
                <span>PIEZA SELECCIONADA</span>
                <strong>{product.name}</strong>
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
                <select id="material" value={material} onChange={(event) => setMaterial(event.target.value)}>
                  {materialOptions.map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>
              <label className="field-label" htmlFor="quantity">4. Cantidad aproximada
                <span className="quantity-input-wrap">
                  <input id="quantity" type="number" inputMode="numeric" min="1" step="1" placeholder="Ej. 10.000" value={quantity} onChange={(event) => { setQuantity(event.target.value); setFormMessage(""); }} />
                  <span>unidades</span>
                </span>
              </label>
            </div>

            {selectedProductId === "other" && (
              <label className="field-label other-product-field" htmlFor="other-product">Describe la pieza
                <input id="other-product" type="text" placeholder="¿Qué producto necesitas fabricar?" value={otherProductDetails} onChange={(event) => { setOtherProductDetails(event.target.value); setFormMessage(""); }} />
              </label>
            )}

            <fieldset className="choice-fieldset color-fieldset">
              <legend>3. Color</legend>
              <div className="color-options">
                {colorOptions.map((option) => (
                  <button
                    type="button"
                    className={`color-option${!isCustomColor && color.name === option.name ? " is-selected" : ""}`}
                    onClick={() => { setColor(option); setIsCustomColor(false); }}
                    aria-label={option.name}
                    aria-pressed={!isCustomColor && color.name === option.name}
                    key={option.name}
                  >
                    <span className={`color-option__swatch${option.value === "transparent" ? " color-option__swatch--clear" : ""}`} style={option.value !== "transparent" ? { backgroundColor: option.value } : undefined} />
                    <span>{option.name}</span>
                  </button>
                ))}
                <label className={`color-option color-option--custom${isCustomColor ? " is-selected" : ""}`}>
                  <input type="color" value={customColor} onFocus={() => setIsCustomColor(true)} onChange={(event) => { setCustomColor(event.target.value); setIsCustomColor(true); }} aria-label="Elegir otro color" />
                  <span>Otro color</span>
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
            <div className="quote-actions">
              <button className="button button--navy" onClick={() => handleQuote("whatsapp")}>Continuar por WhatsApp</button>
              <button className="button button--outline" onClick={() => handleQuote("email")}>Preparar correo</button>
            </div>
            <p className="quote-footnote">Se abrirá un mensaje con tu selección para solicitar la cotización.</p>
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
