import type { Locale } from "@/lib/i18n"

/**
 * Homepage copy for the editorial redesign.
 * Wrap a word in *asterisks* to render it in the italic display cut.
 * Figures (+5.000, 4.8, 8 días, 1-4 días) come from the previous site;
 * update them here if they change.
 */
const es = {
  hero: {
    eyebrow: "Bodys • Conjuntos • Vestidos",
    title: "Bodys esculturales que *realzan* tu figura.",
    subtitle: "Esculpe tu confianza.",
    lead: "Diseñados y hechos en Medellín para acompañarte del día a la noche, con telas premium que se mueven contigo.",
    primary: "Ver colección",
    secondary: "Más vendidos",
    ratingChip: "+5.000 clientas",
    shippingChip: "Envío en 1–4 días",
    imageAlt: "Modelo usando un look BAMTAE",
    overlayAlt: "Look BAMTAE con body de encaje",
  },
  glance: {
    eyebrow: "De un vistazo",
    title: "BAMTAE en *cinco datos*.",
    cells: [
      { label: "Origen", value: "Diseñado y hecho en Medellín" },
      { label: "Talla", value: "Única · se adapta de XS a L" },
      { label: "Envío", value: "A toda Colombia, cotizado según destino" },
      { label: "Cambios", value: "8 días desde que lo recibes" },
      { label: "Pagos", value: "Tarjeta, PSE, Nequi · contra entrega en Medellín" },
    ],
  },
  about: {
    title: "Hecho en *familia*",
    lead: "Cada pieza de nuestra colección está pensada para celebrar tu figura.",
    body: [
      "Desde bodys esculturales hasta conjuntos coordinados, BAMTAE crea esenciales que te hacen sentir tan bien como te ves.",
      "Ya sea para tu día a día o para una salida especial, nuestras telas premium se mueven contigo, nunca en tu contra.",
    ],
    cta: "Nuestra historia",
  },
  proof: {
    eyebrow: "Comunidad BAMTAE",
    title: "Más de *5.000 mujeres* ya confían en nosotras.",
    lead: "En toda Colombia, con envíos seguros y cambios sin complicaciones.",
    items: [
      "Envíos de 1 a 4 días hábiles",
      "Cambios fáciles en 8 días",
      "Hecho en Medellín",
      "Pago contra entrega en Medellín",
      "PSE",
      "Nequi",
      "Wompi",
      "Tarjeta débito y crédito",
    ],
  },
  lookbook: {
    eyebrow: "Lookbook",
    caption:
      "Piezas que se mueven contigo. Cortes que esculpen, telas que abrazan y siluetas que se sienten tan bien como se ven.",
    cta: "Ver novedades",
  },
  approach: {
    eyebrow: "Nuestra propuesta",
    title: "Pensado para tu *silueta*, tu *movimiento* y tu *día* real.",
    lead: "No hacemos solo un body. Hacemos la pieza que te acompaña.",
    body: [
      "Cada pieza de nuestra colección está pensada para celebrar tu figura. Desde bodys esculturales hasta conjuntos coordinados, BAMTAE crea esenciales que te hacen sentir tan bien como te ves.",
      "Ya sea para tu día a día o para una salida especial, nuestras telas premium se mueven contigo, nunca en tu contra.",
    ],
    cta: "Nuestra historia",
    imageAlt: "Estilo de vida BAMTAE",
  },
  manifesto: {
    eyebrow: "Por qué BAMTAE",
    title: "Esculpe tu confianza.",
    lead: "Hecho para mujeres que no negocian estilo, comodidad ni calidad.",
    pillars: [
      {
        title: "Cortes que esculpen",
        text: "Diseñados para realzar tu silueta natural.",
      },
      {
        title: "Telas premium suaves",
        text: "Materiales que se sienten como una segunda piel.",
      },
      {
        title: "Pensados para moverte",
        text: "Cómodos todo el día, del trabajo a tu rutina favorita.",
      },
      {
        title: "Confianza cada día",
        text: "Piezas versátiles para sentirte hermosa en cada momento.",
      },
    ],
  },
  collections: {
    eyebrow: "Colecciones",
    title: "Una pieza para *cada momento*.",
    lead: "Elige por categoría y encuentra tu ajuste perfecto.",
    cta: "Ver colección",
    items: [
      {
        key: "bodys",
        title: "Bodys",
        text: "Nuestro esencial. Compresión suave que estiliza y realza, con el ajuste que te hace sentir segura.",
      },
      {
        key: "conjuntos",
        title: "Conjuntos",
        text: "Sets coordinados listos para combinar. Un look completo sin pensarlo dos veces.",
      },
      {
        key: "vestidos",
        title: "Vestidos",
        text: "Siluetas que abrazan tu figura, de una salida casual a una noche especial.",
      },
      {
        key: "blusas",
        title: "Blusas",
        text: "Crop tops, busitos y blusas para combinar con tus jeans favoritos.",
      },
    ],
  },
  bestSellers: {
    eyebrow: "Favoritos",
    title: "Los *más amados* por nuestras clientas.",
    cta: "Ver producto",
    viewAll: "Ver todos los más vendidos",
    prev: "Anterior",
    next: "Siguiente",
  },
  newArrivals: {
    eyebrow: "Recién llegados",
    title: "Lo *nuevo* en BAMTAE.",
    viewAll: "Ver todo",
    prev: "Anterior",
    next: "Siguiente",
  },
  reviews: {
    eyebrow: "Testimonios",
    title: "Historias reales de mujeres que *aman* BAMTAE.",
    stats: [
      { value: "+5.000", label: "Clientas felices" },
      { value: "4.8/5", label: "Calificación promedio" },
      { value: "8 días", label: "Cambios sin dramas" },
    ],
  },
  instagram: {
    eyebrow: "Instagram",
    title: "Únete a la *comunidad*.",
    handle: "@bamtaeforwomen",
    cta: "Síguenos en Instagram",
    alt: "Look de la comunidad BAMTAE",
  },
  club: {
    eyebrow: "Club BAMTAE",
    title: "Un *10%* de bienvenida, solo para ti.",
    lead: "Sé la primera en enterarte de novedades, más vendidos y lanzamientos exclusivos.",
    placeholder: "Tu correo electrónico",
    button: "Suscribirme",
    success: "¡Listo! Revisa tu correo.",
    legal: "Al suscribirte aceptas recibir correos de BAMTAE.",
    whatsapp: "¿Dudas con tu talla? Escríbenos por WhatsApp",
  },
  seo: {
    title: "Tienda online de ropa para mujer en Colombia",
    body: [
      "BAMTAE es una marca colombiana de ropa para mujer, diseñada y hecha en Medellín. En nuestra tienda online encuentras bodys, conjuntos, vestidos y blusas con cortes que estilizan la figura, en talla única que se adapta de XS a L.",
      "Hacemos envíos a toda Colombia. El costo del envío se cotiza según tu ciudad al finalizar la compra, y es gratis en pedidos sobre $500.000. En Medellín puedes pagar contra entrega; también aceptamos tarjeta débito y crédito, PSE y Nequi.",
      "¿Buscas un body para salir, un conjunto para el día a día o un vestido para una ocasión especial? Empieza por los más vendidos o mira lo nuevo de la colección.",
    ],
    linksLabel: "Compra por categoría",
    links: [
      { href: "bodys", label: "Bodys para mujer" },
      { href: "conjuntos", label: "Conjuntos" },
      { href: "vestidos", label: "Vestidos" },
      { href: "blusas", label: "Blusas y crop tops" },
      { href: "novedades", label: "Novedades" },
      { href: "mas-vendidos", label: "Más vendidos" },
    ],
  },
  askPrice: "Consultar precio",
}

export type HomeCopy = typeof es

const en: HomeCopy = {
  hero: {
    eyebrow: "Bodysuits • Sets • Dresses",
    title: "Sculpting bodysuits that *enhance* your figure.",
    subtitle: "Sculpt your confidence.",
    lead: "Designed and made in Medellín to take you from day to night, in premium fabrics that move with you.",
    primary: "Shop collection",
    secondary: "Best sellers",
    ratingChip: "5,000+ customers",
    shippingChip: "Ships in 1–4 days",
    imageAlt: "Model wearing a BAMTAE look",
    overlayAlt: "BAMTAE look with a lace bodysuit",
  },
  glance: {
    eyebrow: "At a glance",
    title: "BAMTAE in *five facts*.",
    cells: [
      { label: "Origin", value: "Designed and made in Medellín" },
      { label: "Size", value: "One size · fits XS to L" },
      { label: "Shipping", value: "Across Colombia, quoted by destination" },
      { label: "Exchanges", value: "8 days from delivery" },
      { label: "Payment", value: "Card, PSE, Nequi · cash on delivery in Medellín" },
    ],
  },
  about: {
    title: "Made by a *family*",
    lead: "Every piece in our collection is designed to celebrate your figure.",
    body: [
      "From sculpting bodysuits to matching sets, BAMTAE creates essentials that make you feel as good as you look.",
      "Whether for every day or a special night out, our premium fabrics move with you, never against you.",
    ],
    cta: "Our story",
  },
  proof: {
    eyebrow: "The BAMTAE community",
    title: "More than *5,000 women* already trust us.",
    lead: "All over Colombia, with secure shipping and easy exchanges.",
    items: [
      "Shipping in 1–4 business days",
      "Easy exchanges within 8 days",
      "Made in Medellín",
      "Cash on delivery in Medellín",
      "PSE",
      "Nequi",
      "Wompi",
      "Debit and credit cards",
    ],
  },
  lookbook: {
    eyebrow: "Lookbook",
    caption:
      "Pieces that move with you. Sculpting cuts, fabrics that hug and silhouettes that feel as good as they look.",
    cta: "Shop new in",
  },
  approach: {
    eyebrow: "Our approach",
    title: "Made for your *silhouette*, your *movement* and your *real* day.",
    lead: "We don't just make a bodysuit. We make the piece that goes with you.",
    body: [
      "Every piece in our collection is designed to celebrate your figure. From sculpting bodysuits to matching sets, BAMTAE creates essentials that make you feel as good as you look.",
      "Whether for every day or a special night out, our premium fabrics move with you, never against you.",
    ],
    cta: "Our story",
    imageAlt: "BAMTAE lifestyle",
  },
  manifesto: {
    eyebrow: "Why BAMTAE",
    title: "Sculpt your confidence.",
    lead: "Made for women who won't compromise on style, comfort or quality.",
    pillars: [
      {
        title: "Sculpting cuts",
        text: "Designed to enhance your natural silhouette.",
      },
      {
        title: "Soft premium fabrics",
        text: "Materials that feel like a second skin.",
      },
      {
        title: "Made to move",
        text: "Comfortable all day, from work to your favourite routine.",
      },
      {
        title: "Everyday confidence",
        text: "Versatile pieces to feel beautiful in every moment.",
      },
    ],
  },
  collections: {
    eyebrow: "Collections",
    title: "A piece for *every moment*.",
    lead: "Shop by category and find your perfect fit.",
    cta: "Shop collection",
    items: [
      {
        key: "bodys",
        title: "Bodysuits",
        text: "Our essential. Gentle compression that smooths and lifts, with a fit that makes you feel confident.",
      },
      {
        key: "conjuntos",
        title: "Sets",
        text: "Coordinated sets ready to wear together. A complete look without a second thought.",
      },
      {
        key: "vestidos",
        title: "Dresses",
        text: "Silhouettes that hug your figure, from a casual outing to a special night.",
      },
      {
        key: "blusas",
        title: "Tops",
        text: "Crop tops and blouses to pair with your favourite jeans.",
      },
    ],
  },
  bestSellers: {
    eyebrow: "Favourites",
    title: "The pieces our customers *love most*.",
    cta: "View product",
    viewAll: "View all best sellers",
    prev: "Previous",
    next: "Next",
  },
  newArrivals: {
    eyebrow: "New arrivals",
    title: "What's *new* at BAMTAE.",
    viewAll: "View all",
    prev: "Previous",
    next: "Next",
  },
  reviews: {
    eyebrow: "Testimonials",
    title: "Real stories from women who *love* BAMTAE.",
    stats: [
      { value: "+5,000", label: "Happy customers" },
      { value: "4.8/5", label: "Average rating" },
      { value: "8 days", label: "Hassle-free exchanges" },
    ],
  },
  instagram: {
    eyebrow: "Instagram",
    title: "Join the *community*.",
    handle: "@bamtaeforwomen",
    cta: "Follow us on Instagram",
    alt: "BAMTAE community look",
  },
  club: {
    eyebrow: "BAMTAE Club",
    title: "*10%* off, just for you.",
    lead: "Be the first to hear about new arrivals, best sellers and exclusive launches.",
    placeholder: "Your email",
    button: "Subscribe",
    success: "Done! Check your inbox.",
    legal: "By subscribing you agree to receive emails from BAMTAE.",
    whatsapp: "Not sure about your size? Message us on WhatsApp",
  },
  seo: {
    title: "Women's clothing online store in Colombia",
    body: [
      "BAMTAE is a Colombian womenswear brand, designed and made in Medellín. In our online store you'll find bodysuits, sets, dresses and tops with figure-flattering cuts, in one size that fits XS to L.",
      "We ship across Colombia. Shipping is quoted by city at checkout, and it's free on orders over $500,000 COP. In Medellín you can pay cash on delivery; we also accept debit and credit cards, PSE and Nequi.",
      "Looking for a bodysuit for a night out, a set for every day or a dress for a special occasion? Start with our best sellers or see what's new in the collection.",
    ],
    linksLabel: "Shop by category",
    links: [
      { href: "bodys", label: "Bodysuits for women" },
      { href: "conjuntos", label: "Sets" },
      { href: "vestidos", label: "Dresses" },
      { href: "blusas", label: "Tops and crop tops" },
      { href: "novedades", label: "New in" },
      { href: "mas-vendidos", label: "Best sellers" },
    ],
  },
  askPrice: "Ask for price",
}

const copy: Record<Locale, HomeCopy> = { es, en }

export function getHomeCopy(locale: Locale): HomeCopy {
  return copy[locale] ?? es
}
