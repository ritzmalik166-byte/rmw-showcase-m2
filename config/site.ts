/** Details shared by the header, footer and WhatsApp button on every page. */

export const brand = {
  name: "4:DESIGN",
  role: "Consultants",
  location: "New Delhi, India",
  year: 2026,
};

const phone = "+91 981 122 5522";
const email = "info@4design.co.in";
const address = "B-10, Chirag Enclave, Greater Kailash 1, New Delhi 110048";
const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export const contact = {
  address,
  // Assumes the phone number is also on WhatsApp.
  whatsappHref: `https://wa.me/${phone.replace(/\D/g, "")}`,
};

/** An entry without an `href` shows as plain text until its address is known. */
export type SiteLink = { label: string; href?: string };

export const contactLinks: (SiteLink & { note: string })[] = [
  { label: phone, note: "Call", href: `tel:${phone.replaceAll(" ", "")}` },
  { label: email, note: "Mail", href: `mailto:${email}` },
  { label: "Instagram", note: "Follow" },
  { label: "Find us", note: "Location", href: mapHref },
];

export const privacyPolicy: SiteLink = { label: "Privacy policy" };

export const navigation = [
  { label: "Work", href: "/#work" },
  { label: "What we do", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Recognition", href: "/#numbers" },
  { label: "Contact", href: "/#contact" },
];
