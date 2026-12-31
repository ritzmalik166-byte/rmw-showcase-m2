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
  mapHref,
  // Assumes the phone number is also on WhatsApp.
  whatsappHref: `https://wa.me/${phone.replace(/\D/g, "")}`,
};

const phoneHref = `tel:${phone.replaceAll(" ", "")}`;
const emailHref = `mailto:${email}`;
const instagramHref = "https://www.instagram.com/weare4design/";

export const contactLinks = [
  { label: phone, note: "Call", href: phoneHref },
  { label: email, note: "Mail", href: emailHref },
  { label: "Instagram", note: "Follow", href: instagramHref },
  { label: "Find us", note: "Location", href: mapHref },
];

export const socialLinks = [
  { label: "IN", name: "Instagram", href: instagramHref },
  { label: "PH", name: "Phone", href: phoneHref },
  { label: "EM", name: "Email", href: emailHref },
];

/** Shows as plain text until the page exists and `href` is set. */
export const privacyPolicy: { label: string; href?: string } = { label: "Privacy policy" };

export const navigation = [
  { label: "Work", hash: "#work" },
  { label: "What we do", hash: "#services" },
  { label: "Who we work with", hash: "#clients" },
  { label: "About", hash: "#about" },
  { label: "Recognition", hash: "#numbers" },
  { label: "Contact", hash: "#contact" },
];
