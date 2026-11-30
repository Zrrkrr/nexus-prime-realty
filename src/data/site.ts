export interface NavLink {
  label: string;
  href: string;
}

// Brand and contact details used across the site (nav, footer, enquiry, SEO).
// PLACEHOLDER values are marked: replace them with the client's real details before launch.
export const site = {
  name: 'Nexus Prime Realty',
  shortName: 'Nexus Prime',
  url: 'https://nexusprimerealty.com',
  description:
    'Nexus Prime Realty: designed, finished homes ready to move into, with projects including Pantheon in Bhuj and Raghunandan NX in Mundra.',
  ogImage: '/og.jpg',
  locale: 'en',
} as const;

export const contact = {
  address: {
    name: 'Nexus Prime Realty',
    street: '123 Main Road', // PLACEHOLDER
    city: 'Your City, Gujarat', // PLACEHOLDER
  },
  phone: { display: '+91 98000 00000', href: 'tel:+919800000000' }, // PLACEHOLDER
  whatsapp: '919800000000', // PLACEHOLDER: digits only, with country code
  email: 'hello@nexusprimerealty.com', // PLACEHOLDER
  mapUrl: 'https://maps.google.com/?q=Bhuj,+Gujarat', // PLACEHOLDER
} as const;

export const nav = {
  cta: { label: 'Enquire', href: '/#enquire' },
  menu: {
    cards: [
      { label: 'How we work', href: '/#approach' },
      { label: 'Projects', href: '/#projects' },
      { label: 'Interiors', href: '/#interiors' },
    ],
    links: [
      { label: 'Explore a home', href: '/#explore' },
      { label: 'Locations', href: '/#locations' },
    ],
    secondaryLinks: [
      { label: 'Terms & Conditions', href: '/terms/' },
      { label: 'Privacy Policy', href: '/privacy/' },
    ],
  },
} as const;

export const footerLinkGroups: NavLink[][] = [
  [
    { label: 'How we work', href: '/#approach' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Interiors', href: '/#interiors' },
    { label: 'Explore a home', href: '/#explore' },
    { label: 'Locations', href: '/#locations' },
  ],
  [
    { label: 'Terms & Conditions', href: '/terms/' },
    { label: 'Privacy Policy', href: '/privacy/' },
  ],
];

// WhatsApp chat link with a prefilled message (works on phones and desktop)
export const whatsappLink = (message: string) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
