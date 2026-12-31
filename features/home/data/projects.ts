type Media =
  /** File name in public/images/work. */
  | { image: string }
  /** Name of a .webm file in public/videos, with a .webp poster beside it. */
  | { video: string };

export type Project = Media & {
  caption: string;
  alt: string;
  /** Takes two columns on desktop. */
  wide?: boolean;
  /** Takes two columns on tablet as well. */
  wideOnTablet?: boolean;
  /** Add once the case study page exists. */
  href?: string;
};

/** Set to the case study index once it exists. */
export const allWorkHref: string | undefined = undefined;

/** Rows hold four columns on desktop, three on tablet and one on phones. */
export const projects: Project[] = [
  { image: "trevana.webp", wide: true, wideOnTablet: true, caption: "Trevana - Luxury apartments, Delhi NCR", alt: "Trevana Residences logo over a child lying in long grass" },
  { image: "splendid-homes.avif", caption: "Splendid Homes - Luxury interiors", alt: "Splendid Homes sign on a stone facade" },
  { image: "migos.avif", caption: "Migos - Mediterranean restaurant, Mumbai", alt: "Gold Migos logo on burnt orange" },

  { video: "miraabilis", wide: true, caption: "Miraabilis: Real estate branding, Ghaziabad", alt: "Miraabilis logo over film of nature and children playing" },
  { image: "miraabilis-giveaways.avif", caption: "Miraabilis - Promo giveaways", alt: "Gold Miraabilis crest on purple silk" },
  { image: "miraabilis-brochure.avif", caption: "Miraabilis: Luxury real estate brochure", alt: "Miraabilis brochure on a leather chair" },

  { image: "silq.avif", wide: true, caption: "Silq — Restaurant branding, New Delhi", alt: "Brass Silq lettering on a white building" },
  { image: "saaqi.avif", caption: "Saaqi — Restaurant branding, New York", alt: "Illustrated Saaqi menu beside a cocktail" },

  { image: "karyan.avif", wide: true, caption: "Karyan — Real estate rebranding, Delhi NCR", alt: "Karyan symbol in stone and its sign on a building" },
  { image: "one-fng.avif", caption: "One FNG — Commercial project, Delhi NCR", alt: "One FNG logo on teal" },
  { image: "ottimo.avif", caption: "Ottimo — Real estate branding, New Delhi", alt: "Glossy pink Ottimo symbol" },

  { image: "group-108.avif", caption: "Group 108 — Real estate corporate branding", alt: "Group 108 logo over glass towers" },
  { image: "swasti.avif", wide: true, caption: "Swasti — Restaurant branding, New Delhi", alt: "Swasti logo with green mandala patterns" },
  { image: "khan-chacha.avif", caption: "Khan Chacha —Restaurant rebranding, Delhi", alt: "Khan Chacha round logos in red and cream" },

  { image: "whatr.avif", wide: true, caption: "Responsible Whatr — Consumer branding", alt: "Responsible Whatr logo over deep blue water" },
  { image: "saddle-house.avif", caption: "The Saddle House — Restaurant branding, New Delhi", alt: "The Saddle House entrance at night" },
  { image: "acaso.avif", caption: "Acaso — Luxury villa branding, Goa", alt: "Acaso Homes logos on sage green" },
];
