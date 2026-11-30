// Every project on the site lives here. Add a project by adding one entry:
// the projects section, the carousel and its own page (/projects/<slug>) are built from this list.
//
// photos: [file in public/images/projects, caption]  (a small copy with the same name goes in public/images/thumbs)
// sample: true marks a placeholder project, shown with a "Sample" tag until it's replaced.
// landmark: shown in the "Our landmarks" section, with the height of its tower tile.

const local = (file, n, caps) => caps.map((cap, i) => ({
  src: `/images/projects/${file}-${i + 1}.webp`,
  thumb: `/images/thumbs/${file}-${i + 1}.webp`,
  cap,
}));
const unsplash = (ids, caps) => ids.map((id, i) => ({
  src: `https://images.unsplash.com/photo-${id}?w=1400&q=70&auto=format`,
  thumb: `https://images.unsplash.com/photo-${id}?w=300&q=70&auto=format`,
  cap: caps[i],
}));

export const projects = [
  {
    id: 'pan', slug: 'pantheon', name: 'Pantheon',
    meta: 'Commercial hub · Bhuj, Kutch',
    desc: 'A 2.5-acre commercial landmark: road-facing retail on G+2, premium offices from 400 to 1,250 sq. ft, and basement parking.',
    photos: local('pantheon', 5, ['Street elevation', 'Night facade', 'Main entrance', 'Glass-roofed atrium', 'Office floors']),
    landmark: { image: '/images/hero/m-pantheon.webp', thumb: '/images/thumbs/m-pantheon.webp', height: '62%',
      alt: 'Pantheon, Bhuj: night view of the facade', place: 'Commercial hub in Bhuj, Kutch',
      line: '2.5 acres of road-facing retail and offices from 400 to 1,250 sq. ft.' },
  },
  {
    id: 'rgn', slug: 'raghunandan-nx', name: 'Raghunandan NX',
    meta: 'Commercial hub · Mundra',
    desc: 'A 1.5-acre commercial hub: road-facing retail on G+2 and offices from 400 to 800 sq. ft, with EV charging.',
    photos: local('raghunandan', 6, ['Night elevation', 'Corner facade', 'Aerial view', 'Retail frontage', 'Office with port view', 'Office corridor']),
    landmark: { image: '/images/hero/m-raghunandan.webp', thumb: '/images/thumbs/m-raghunandan.webp', height: '52%',
      alt: 'Raghunandan NX, Mundra: corner facade at dusk', place: 'Commercial hub in Mundra',
      line: '1.5 acres of road-facing retail on G+2 and offices from 400 to 800 sq. ft.' },
  },
  {
    id: 'shr', slug: 'shreeji-excelencia', name: 'Shreeji Excelencia',
    meta: 'Residential high-rise',
    desc: 'A residential tower with a landscaped podium and a grand entrance plaza.',
    photos: local('shreeji', 8, ['Night view', 'Landscaped podium', 'Tower elevation', 'Entrance plaza', 'Twin towers', 'Festive lighting', 'Aerial view', 'Construction progress']),
    landmark: { image: '/images/projects/shreeji-1.webp', thumb: '/images/thumbs/shreeji-1.webp', height: '100%',
      alt: 'Shreeji Excelencia: residential tower at night', place: 'Residential high-rise',
      line: 'A residential tower with a landscaped podium and a grand entrance plaza.' },
  },
  {
    id: 'sop', slug: 'sopan-elegance', name: 'Sopan Elegance',
    meta: 'Residential · 3 BHK',
    desc: 'Premium 3 BHK homes with a clubhouse, pool and kids’ play area.',
    photos: local('sopan', 8, ['Evening elevation', 'Street elevation', 'Entrance and parking', 'Clubhouse and pool', 'Kids’ play area', 'Central courtyard', 'Main entrance', 'Construction progress']),
    landmark: { image: '/images/projects/sopan-1.webp', thumb: '/images/thumbs/sopan-1.webp', height: '76%',
      alt: 'Sopan Elegance: evening elevation', place: 'Residential',
      line: 'Premium 3 BHK homes with a clubhouse, pool and kids’ play area.' },
  },
  {
    id: 'gvv', slug: 'greenview-villas', name: 'Greenview Villas', sample: true,
    meta: 'Villas',
    desc: 'Sample project: placeholder photos and text, to be replaced with a real project.',
    photos: unsplash(['1600596542815-ffad4c1539a9', '1512917774080-9991f1c4c750', '1600566753190-17f0baa2a6c3', '1600585154340-be6161a56a0c'],
      ['Villa with pool', 'Garden elevation', 'Timber-clad villa', 'Villa at dusk']),
  },
  {
    id: 'rbp', slug: 'riverside-business-park', name: 'Riverside Business Park', sample: true,
    meta: 'Commercial',
    desc: 'Sample project: placeholder photos and text, to be replaced with a real project.',
    photos: unsplash(['1486406146926-c627a92ad1ab', '1545324418-cc1a3fa10c00', '1503387762-592deb58ef4e'],
      ['Office tower', 'Annexe block', 'Construction progress']),
  },
  {
    id: 'mci', slug: 'maple-court-interiors', name: 'Maple Court Interiors', sample: true,
    meta: 'Interiors',
    desc: 'Sample project: placeholder photos and text, to be replaced with a real project.',
    photos: unsplash(['1600607687939-ce8a6c25118c', '1618221195710-dd6b41faaea6', '1586023492125-27b2c045efd7'],
      ['Living room', 'Lounge', 'Family room']),
  },
];

export const landmarks = projects.filter(p => p.landmark);
