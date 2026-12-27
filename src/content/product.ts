import type { Locale } from "@/lib/i18n"

/**
 * Product-page copy. Facts mirror the store FAQ in lib/catalogo.json
 * (talla única XS–L, envíos 1–4 días hábiles, cambios en 8 días, envío gratis > $500.000).
 * Wrap a word in *asterisks* for the italic display cut.
 */
const es = {
  breadcrumbHome: "Inicio",
  categoryLabel: {
    bodys: "Body escultural",
    conjuntos: "Conjunto coordinado",
    vestidos: "Vestido",
    blusas: "Blusa",
  } as Record<string, string>,
  color: "Color",
  size: "Talla única",
  sizeHint: "Se adapta de XS a L",
  addToCart: "Añadir al carrito",
  askPrice: "Consultar precio",
  askWhatsApp: "Consultar por WhatsApp",
  reviews: "reseñas",
  shippingChip: "Envío en 1–4 días",
  imageOf: "Foto",
  glance: {
    eyebrow: "De un vistazo",
    title: "Lo esencial de *{name}*.",
    category: "Categoría",
    colors: "Colores",
    size: "Talla",
    sizeValue: "Única · XS a L",
    shipping: "Envío",
    shippingValue: "1–4 días hábiles a toda Colombia",
    exchanges: "Cambios",
    exchangesValue: "8 días desde que lo recibes",
  },
  highlights: {
    eyebrow: "Por qué te va a encantar",
    title: "Pensado para *lo que importa*.",
    items: [
      { title: "Cortes que esculpen", text: "Diseñado para realzar tu silueta natural." },
      { title: "Telas premium suaves", text: "No se transparentan y se sienten como una segunda piel." },
      { title: "Hecho en Medellín", text: "Confeccionado en nuestro taller familiar, pieza por pieza." },
      { title: "Pensado para moverte", text: "Cómodo todo el día, del trabajo a la noche." },
    ],
  },
  steps: {
    eyebrow: "Cómo comprar",
    title: "Tu pedido, *paso a paso*.",
    aside: "Envío en 1–4 días hábiles",
    items: [
      { title: "Elige tu color", text: "Todas nuestras prendas son talla única y se adaptan de XS a L." },
      { title: "Añádelo al carrito", text: "Suma las piezas que quieras. El envío se cotiza según tu destino; gratis desde $500.000." },
      { title: "Finaliza por WhatsApp", text: "Te confirmamos disponibilidad, envío y pago: débito, crédito, PSE, Nequi o contraentrega." },
      { title: "Recíbelo en casa", text: "Entre 1 y 4 días hábiles a toda Colombia, desde Medellín." },
    ],
  },
  before: {
    eyebrow: "Antes de comprar",
    title: "Todo lo que *necesitas saber*.",
    tabs: {
      details: "Detalles",
      shipping: "Envíos",
      exchanges: "Cambios",
      care: "Cuidado",
    },
    details: ["Talla única: se adapta de XS a L", "Tela premium que no se transparenta", "Diseñado y hecho en Medellín"],
    shipping: [
      "Entre 1 y 4 días hábiles a toda Colombia",
      "Envío gratis en pedidos sobre $500.000",
      "Envío a toda Colombia, cotizado según tu destino",
      "Pago contra entrega en Medellín",
    ],
    exchanges: [
      "Tienes 8 días desde que recibes tu pedido para solicitar un cambio",
      "La prenda debe estar sin usar y con sus etiquetas",
      "Te ayudamos con el cambio por WhatsApp",
    ],
    care: [
      "Lavado a mano o en máquina con ciclo delicado",
      "Agua fría, sin secadora",
      "Así conservas la compresión y elasticidad de la tela",
    ],
  },
  about: {
    title: "Sobre *{name}*",
    brand:
      "Cada pieza BAMTAE sale de nuestro taller familiar en Medellín, pensada para celebrar tu figura y acompañarte del día a la noche.",
    tipsTitle: "Consejos para *acertar*",
    tips: [
      "Todo es talla única. Si tienes dudas, escríbenos por WhatsApp y te ayudamos.",
      "Lávalo con agua fría y ciclo delicado para conservar la compresión.",
      "Si no te queda como esperabas, tienes 8 días para cambiarlo.",
    ],
  },
  reviewsBlock: {
    eyebrow: "Reseñas",
    title: "Lo que dicen *nuestras clientas*.",
    summary: "de calificación promedio",
    prev: "Reseña anterior",
    next: "Reseña siguiente",
  },
  photos: {
    title: "Fotos de *{name}*",
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "¿Tienes *dudas*?",
  },
  related: {
    eyebrow: "Sigue explorando",
    title: "También te puede *gustar*.",
    cta: "Ver producto",
    prev: "Anterior",
    next: "Siguiente",
  },
  final: {
    eyebrow: "Asesoría",
    title: "Tu próximo favorito empieza con un *mensaje*.",
    text: "Cuéntanos qué buscas y te ayudamos a elegir color y a finalizar tu pedido.",
    cta: "Escríbenos por WhatsApp",
    note: "Respondemos por WhatsApp en horario de atención.",
  },
}

export type ProductCopy = typeof es

const en: ProductCopy = {
  breadcrumbHome: "Home",
  categoryLabel: {
    bodys: "Sculpting bodysuit",
    conjuntos: "Matching set",
    vestidos: "Dress",
    blusas: "Blouse",
  },
  color: "Colour",
  size: "One size",
  sizeHint: "Fits XS to L",
  addToCart: "Add to cart",
  askPrice: "Ask for price",
  askWhatsApp: "Ask on WhatsApp",
  reviews: "reviews",
  shippingChip: "Ships in 1–4 days",
  imageOf: "Photo",
  glance: {
    eyebrow: "At a glance",
    title: "The essentials of *{name}*.",
    category: "Category",
    colors: "Colours",
    size: "Size",
    sizeValue: "One size · XS to L",
    shipping: "Shipping",
    shippingValue: "1–4 business days across Colombia",
    exchanges: "Exchanges",
    exchangesValue: "8 days from delivery",
  },
  highlights: {
    eyebrow: "Why you'll love it",
    title: "Made for *what matters*.",
    items: [
      { title: "Sculpting cuts", text: "Designed to enhance your natural silhouette." },
      { title: "Soft premium fabrics", text: "Not see-through, and they feel like a second skin." },
      { title: "Made in Medellín", text: "Sewn piece by piece in our family workshop." },
      { title: "Made to move", text: "Comfortable all day, from work to night." },
    ],
  },
  steps: {
    eyebrow: "How to order",
    title: "Your order, *step by step*.",
    aside: "Ships in 1–4 business days",
    items: [
      { title: "Pick your colour", text: "All our pieces are one size and fit XS to L." },
      { title: "Add it to your cart", text: "Add as many pieces as you like. Shipping is quoted by destination; free over $500,000 COP." },
      { title: "Finish on WhatsApp", text: "We confirm stock, shipping and payment: debit, credit, PSE, Nequi or cash on delivery." },
      { title: "Receive it at home", text: "Within 1 to 4 business days anywhere in Colombia, from Medellín." },
    ],
  },
  before: {
    eyebrow: "Before you buy",
    title: "Everything you *need to know*.",
    tabs: {
      details: "Details",
      shipping: "Shipping",
      exchanges: "Exchanges",
      care: "Care",
    },
    details: ["One size: fits XS to L", "Premium fabric that isn't see-through", "Designed and made in Medellín"],
    shipping: [
      "1 to 4 business days anywhere in Colombia",
      "Free shipping on orders over $500,000 COP",
      "Shipping across Colombia, quoted by destination",
      "Cash on delivery in Medellín",
    ],
    exchanges: [
      "You have 8 days from delivery to request an exchange",
      "Items must be unworn with their tags",
      "We help you with the exchange on WhatsApp",
    ],
    care: [
      "Hand wash or machine wash on a delicate cycle",
      "Cold water, no tumble dryer",
      "This keeps the fabric's compression and stretch",
    ],
  },
  about: {
    title: "About *{name}*",
    brand:
      "Every BAMTAE piece comes from our family workshop in Medellín, designed to celebrate your figure and take you from day to night.",
    tipsTitle: "Tips to *get it right*",
    tips: [
      "Everything is one size. If you're unsure, message us on WhatsApp and we'll help.",
      "Wash in cold water on a delicate cycle to keep the compression.",
      "If it doesn't fit as expected, you have 8 days to exchange it.",
    ],
  },
  reviewsBlock: {
    eyebrow: "Reviews",
    title: "What *our customers* say.",
    summary: "average rating",
    prev: "Previous review",
    next: "Next review",
  },
  photos: {
    title: "Photos of *{name}*",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Any *questions*?",
  },
  related: {
    eyebrow: "Keep exploring",
    title: "You may also *like*.",
    cta: "View product",
    prev: "Previous",
    next: "Next",
  },
  final: {
    eyebrow: "Personal advice",
    title: "Your next favourite starts with a *message*.",
    text: "Tell us what you're looking for and we'll help you choose a colour and complete your order.",
    cta: "Message us on WhatsApp",
    note: "We reply on WhatsApp during opening hours.",
  },
}

const copy: Record<Locale, ProductCopy> = { es, en }

export function getProductCopy(locale: Locale): ProductCopy {
  return copy[locale] ?? es
}

/** Replaces {name} placeholders. */
export function withName(text: string, name: string): string {
  return text.replace(/\{name\}/g, name)
}
