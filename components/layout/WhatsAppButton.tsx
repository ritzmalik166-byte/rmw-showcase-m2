import { contact } from "@/config/site";

export function WhatsAppButton() {
  return (
    <a
      href={contact.whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-10 bottom-10 z-30 grid size-11 place-items-center rounded-full bg-whatsapp shadow-[0_4px_24px_rgb(0_0_0/0.18)] max-md:right-5 max-md:bottom-5"
    >
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" aria-hidden="true">
        <path d="M1.2 22.8l1.5-5.4A10.8 10.8 0 1 1 6.6 21.300z" strokeWidth="2" strokeLinejoin="round" />
        <path
          d="M8.300 6.300c-.5 0-1.800.8-1.800 2.500 0 3.500 5.200 8.800 9 8.800 1.600 0 2.500-1.200 2.500-2.100 0-.6-2.300-1.800-2.900-1.800-.7 0-1.100 1.200-1.700 1.200-.9 0-4-2.900-4-3.800 0-.5 1-1 1-1.700 0-.6-1-3.100-2.100-3.100z"
          fill="#fff"
          stroke="none"
        />
      </svg>
    </a>
  );
}
