export const business = {
  name: 'Zillion Pro Cleaners',
  legalName: 'Zillion Creative Solutions Inc.',
  url: 'https://zillionprocleaners.com',
  phone: '587-377-4721',
  phoneHref: 'tel:+15873774721',
  email: 'hello@zillionprocleaners.com',
  streetAddress: "58 Martha's Meadow Close",
  city: 'Calgary',
  region: 'AB',
  postalCode: 'T3J 4N7',
  country: 'CA',
};

export const sisterSites = [
  { name: 'ZillionStay', desc: 'Short-, mid- and long-term rentals & property management', url: 'https://zillionstay.com' },
];

// Current opening, shown on /careers. Update validThrough (or remove the page and footer link) when hiring ends.
export const job = {
  title: 'Cleaner',
  hourlyPay: 20,
  openings: 3,
  datePosted: '2026-12-28',
  validThrough: '2027-01-31T23:59:59-07:00',
  summary: 'We are hiring 2 to 3 cleaners in Calgary. We clean homes, Airbnb rentals, offices and newly renovated spaces.',
  duties: [
    'Clean kitchens, bathrooms, bedrooms and living areas using a checklist',
    'Make beds, change linens and set up rentals for the next guest',
    'Vacuum, mop, dust and take out garbage',
    'Take photos of finished work and report damage or low supplies',
  ],
  needs: [
    'To be reliable and on time',
    'To be legally able to work in Canada',
    'A dependable way to get to jobs around Calgary',
    'A phone for schedules and photos',
    'To be able to lift, bend and stand for a full shift',
    'To agree to a background check and give two references',
  ],
  hours: 'Weekday and weekend shifts. Tell us when you are available. Cleaning or hotel housekeeping experience is a plus. We supply the products and equipment.',
};

export type Service = {
  slug: string;
  short: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  price: string;
  priceNote: string;
  intro: string;
  forWho: string[];
  included: string[];
  why: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: 'airbnb-cleaning-calgary',
    short: 'Airbnb & Short-Term Rental',
    title: 'Airbnb & Short-Term Rental Cleaning in Calgary',
    metaTitle: 'Airbnb Cleaning Calgary | Turnover Cleaning from $75',
    metaDescription:
      'Reliable Airbnb and short-term rental turnover cleaning in Calgary from $75. Guest-ready staging, restocking checks and photo reports between every stay.',
    image: '/images/bedroom-towels.jpg',
    price: 'From $75',
    priceNote: 'per turnover, based on property size',
    intro:
      'Back-to-back check-ins leave no room for a missed hair or an empty toilet roll. We turn your rental around between guests, so every arrival walks into a spotless, hotel-ready space and your reviews keep climbing.',
    forWho: ['Airbnb & VRBO hosts', 'Property managers', 'Furnished mid-term rentals', 'Corporate housing'],
    included: [
      'Kitchen: counters, appliances, sink, dishes put away',
      'Bathrooms scrubbed and sanitized',
      'Beds made with fresh linens, towels staged',
      'Floors vacuumed and mopped throughout',
      'Garbage and recycling taken out',
      'Restocking check for essentials',
      'Damage or missing-item report with photos',
      'Same-day turnovers available',
    ],
    why: [
      { title: 'Built around your calendar', text: 'We work to your check-out and check-in times, including same-day turnovers.' },
      { title: 'Photo reports', text: 'See the finished space and get notified about damage or low supplies.' },
      { title: 'Host-run business', text: 'We are part of the ZillionStay family, so we know what guests notice.' },
    ],
    faqs: [
      { q: 'How much does Airbnb cleaning cost in Calgary?', a: 'Turnovers start at $75 for a studio or one-bedroom. Larger homes are priced by bedrooms and bathrooms. Ask us for a flat-rate quote for your property.' },
      { q: 'Can you clean on the same day guests check out?', a: 'Yes. Same-day turnovers between check-out and check-in are our core service.' },
      { q: 'Do you handle linens and laundry?', a: 'Yes, we can wash and stage your linens, or swap in a fresh set you keep on site. Ask about linen service when you request a quote.' },
    ],
  },
  {
    slug: 'residential-cleaning-calgary',
    short: 'Residential House Cleaning',
    title: 'Residential House Cleaning in Calgary',
    metaTitle: 'House Cleaning Calgary | Weekly, Bi-Weekly & One-Time',
    metaDescription:
      'Professional house cleaning in Calgary. Weekly, bi-weekly, monthly or one-time home cleaning by insured cleaners who bring their own supplies.',
    image: '/images/living-room-bright.jpg',
    price: 'Free quote',
    priceNote: 'based on home size and how often we clean',
    intro:
      'Get your evenings and weekends back. Our cleaners keep your home consistently fresh on a schedule that suits you, with the same checklist every visit.',
    forWho: ['Busy families', 'Condos & apartments', 'Seniors', 'Pet owners'],
    included: [
      'Dusting of reachable surfaces, shelves and décor',
      'Kitchen counters, sink, stovetop and appliance fronts',
      'Bathrooms: toilet, tub, shower, sink and mirrors',
      'Vacuuming and mopping of all floors',
      'Beds made and tidy-up of living areas',
      'Garbage emptied',
    ],
    why: [
      { title: 'Recurring discounts', text: 'Weekly and bi-weekly clients pay less per visit than one-time cleans.' },
      { title: 'Supplies included', text: 'We bring our own equipment and products. Just tell us if you prefer eco-friendly ones.' },
      { title: 'Flexible scheduling', text: 'Skip or move a visit with simple notice.' },
    ],
    faqs: [
      { q: 'How often should I book house cleaning?', a: 'Most households choose bi-weekly. Weekly suits busy families and pet owners, and monthly works for smaller homes.' },
      { q: 'Do I need to be home?', a: 'No. Many clients give us a key, lockbox or door code.' },
    ],
  },
  {
    slug: 'deep-cleaning-calgary',
    short: 'Deep Cleaning',
    title: 'Deep Cleaning Services in Calgary',
    metaTitle: 'Deep Cleaning Calgary | Top-to-Bottom Home Cleaning',
    metaDescription:
      'Top-to-bottom deep cleaning in Calgary for homes and rentals. Inside appliances, baseboards, cabinets and built-up grime. Get a free quote.',
    image: '/images/kitchen-modern.jpg',
    price: 'Free quote',
    priceNote: 'based on size and condition',
    intro:
      'A deep clean reaches the places regular cleaning skips. It’s ideal for spring cleaning, before a recurring plan starts, or before you host family.',
    forWho: ['Spring & seasonal cleaning', 'First clean before recurring service', 'Before or after hosting', 'Rental resets'],
    included: [
      'Everything in a standard clean',
      'Inside oven, fridge and microwave',
      'Baseboards, door frames and light switches',
      'Cabinet fronts and handles',
      'Window sills and tracks',
      'Built-up soap scum and limescale removal',
      'Behind and under movable furniture',
    ],
    why: [
      { title: 'Detailed checklist', text: 'A room-by-room checklist so nothing is missed.' },
      { title: 'Right tools', text: 'Commercial-grade equipment for grout, glass and grime.' },
      { title: 'Add-ons available', text: 'Inside windows, walls and more, on request.' },
    ],
    faqs: [
      { q: 'How long does a deep clean take?', a: 'Usually 4 to 8 hours for a typical home with a team of two, depending on size and condition.' },
    ],
  },
  {
    slug: 'move-in-move-out-cleaning-calgary',
    short: 'Move-In / Move-Out',
    title: 'Move-In & Move-Out Cleaning in Calgary',
    metaTitle: 'Move Out Cleaning Calgary | Move-In Cleaning for Tenants & Landlords',
    metaDescription:
      'Move-in and move-out cleaning in Calgary for tenants, landlords and realtors. Empty-home deep clean to help you get your damage deposit back.',
    image: '/images/dining-room.jpg',
    price: 'Free quote',
    priceNote: 'based on home size',
    intro:
      'Moving is stressful enough. We deep clean the empty home so tenants can get their deposit back, landlords can re-list fast, and new owners can move straight in.',
    forWho: ['Tenants', 'Landlords & property managers', 'Realtors & home sellers', 'New homeowners'],
    included: [
      'Inside all cabinets, drawers and closets',
      'Inside oven, fridge, dishwasher and microwave',
      'Bathrooms fully descaled and sanitized',
      'Baseboards, doors, frames and switches',
      'Window sills and tracks',
      'All floors vacuumed and washed',
    ],
    why: [
      { title: 'Deposit-ready', text: 'We follow a checklist modelled on landlord inspections.' },
      { title: 'Fast booking', text: 'We work around possession dates, including weekends.' },
      { title: 'Landlord partners', text: 'We are part of the ZillionStay family and clean rental turnovers every week.' },
    ],
    faqs: [
      { q: 'Does the home need to be empty?', a: 'It is best when furniture and belongings are out, so we can reach every surface.' },
    ],
  },
  {
    slug: 'commercial-cleaning-calgary',
    short: 'Commercial & Office',
    title: 'Commercial & Office Cleaning in Calgary',
    metaTitle: 'Commercial Cleaning Calgary | Office & Business Cleaning',
    metaDescription:
      'Dependable commercial cleaning in Calgary for offices, retail, clinics and studios. After-hours schedules and custom plans. Get a free quote.',
    image: '/images/hero-commercial.jpg',
    price: 'Custom quote',
    priceNote: 'based on square footage and frequency',
    intro:
      'A clean workplace makes a strong first impression and keeps your team healthy. We build a cleaning plan around your hours, so your business runs without interruption.',
    forWho: ['Offices', 'Retail stores', 'Clinics & wellness studios', 'Showrooms & common areas'],
    included: [
      'Desks, surfaces and high-touch points wiped and disinfected',
      'Washrooms cleaned and restocked',
      'Kitchen and break room cleaning',
      'Floors vacuumed, swept and mopped',
      'Garbage and recycling removal',
      'Entrance glass and reception areas',
    ],
    why: [
      { title: 'After-hours service', text: 'Evening, early-morning and weekend cleaning.' },
      { title: 'One point of contact', text: 'A direct line for requests and changes.' },
      { title: 'Contract discounts', text: 'Lower rates for weekly and multi-day plans.' },
    ],
    faqs: [
      { q: 'How is commercial cleaning priced?', a: 'By square footage, type of space and how often we clean. We do a free walkthrough and give you a fixed monthly price.' },
    ],
  },
  {
    slug: 'post-construction-cleaning-calgary',
    short: 'Post-Construction',
    title: 'Post-Construction & Renovation Cleaning in Calgary',
    metaTitle: 'Post Construction Cleaning Calgary | Renovation Cleanup',
    metaDescription:
      'Post-construction and renovation cleaning in Calgary for builders, contractors and homeowners. Dust, debris and final-clean ready for handover.',
    image: '/images/bathroom-new.jpg',
    price: 'Custom quote',
    priceNote: 'based on project size and phase',
    intro:
      'Construction dust gets everywhere. We remove it from every surface, fixture and vent so your project is ready for inspection, handover or move-in.',
    forWho: ['Builders & general contractors', 'Renovation companies', 'Homeowners after a reno', 'Commercial fit-outs'],
    included: [
      'Fine dust removal from all surfaces, ledges and vents',
      'Sticker, paint-spot and residue removal',
      'Windows, frames and tracks',
      'Cabinets and fixtures inside and out',
      'Floors vacuumed and washed',
      'Rough, final and touch-up cleans available',
    ],
    why: [
      { title: 'Phase-based cleaning', text: 'Rough, final and touch-up cleans scheduled with your project.' },
      { title: 'Handover-ready', text: 'Ready for inspections, walkthroughs and possession.' },
      { title: 'Trade-friendly', text: 'Part of the Zillion family alongside ZillionPro Works renovations.' },
    ],
    faqs: [
      { q: 'How long does post-construction cleaning take?', a: 'A typical home renovation takes one to two days. Larger builds are scheduled in phases.' },
    ],
  },
];

export const serviceAreas = {
  calgary: ['Downtown & Beltline', 'NW Calgary', 'NE Calgary', 'SW Calgary', 'SE Calgary', 'Kensington', 'Inglewood', 'Bridgeland', 'Mission', 'Marda Loop', 'Mount Royal', 'Killarney', 'Eau Claire'],
  nearby: ['Airdrie', 'Cochrane', 'Chestermere', 'Okotoks', 'High River', 'Strathmore'],
};

export const generalFaqs = [
  { q: 'Are your cleaners insured and covered by WCB?', a: 'Yes. Zillion Pro Cleaners is a registered Alberta business with liability insurance and WCB Alberta coverage for our cleaners. Proof of insurance and a WCB clearance letter are available on request.' },
  { q: 'Do you bring your own supplies?', a: 'Yes. We bring all equipment and products. If you prefer specific or eco-friendly products, just let us know.' },
  { q: 'How do I get a quote?', a: 'Call or text 587-377-4721, or fill out the quote form. We usually reply the same day.' },
  { q: 'Do you offer discounts for recurring cleaning?', a: 'Yes. Weekly, bi-weekly and contract clients get lower rates than one-time cleans.' },
  { q: 'Do you charge a travel fee outside Calgary?', a: 'Nearby towns are often included. Any travel fee will be clearly listed in your quote.' },
];

export type Town = { slug: string; name: string; drive: string; intro: string; notes: string[] };
export const towns: Town[] = [
  {
    slug: 'cleaning-services-airdrie',
    name: 'Airdrie',
    drive: 'just north of Calgary on the QE2',
    intro: 'Airdrie is one of Alberta’s fastest-growing cities, with new communities going up every year. We help Airdrie homeowners, landlords and builders keep homes spotless, from recurring house cleaning to move-out and post-construction cleans.',
    notes: ['Post-construction cleans for new builds in growing communities', 'Move-in cleans for new homeowners', 'Recurring house cleaning for busy commuter families'],
  },
  {
    slug: 'cleaning-services-cochrane',
    name: 'Cochrane',
    drive: 'west of Calgary along Highway 1A',
    intro: 'From Sunset Ridge to Fireside, we bring the same checklist-driven cleaning to Cochrane homes, rentals and businesses that we provide across Calgary.',
    notes: ['Short-term rental turnovers for mountain-gateway stays', 'Deep cleans after a long winter of mud and gravel', 'Office and retail cleaning on the main street'],
  },
  {
    slug: 'cleaning-services-okotoks',
    name: 'Okotoks',
    drive: 'south of Calgary on Highway 2A',
    intro: 'Okotoks families and businesses trust Zillion Pro Cleaners for reliable, insured cleaning with clear, fixed pricing and no hourly surprises.',
    notes: ['Recurring weekly and bi-weekly house cleaning', 'Move-in and move-out cleaning for renters and sellers', 'Renovation cleanup for homeowners and contractors'],
  },
  {
    slug: 'cleaning-services-chestermere',
    name: 'Chestermere',
    drive: 'just east of Calgary',
    intro: 'Whether you live by the lake or in one of Chestermere’s newer communities, we make it easy to keep your home or rental guest-ready and spotless.',
    notes: ['Airbnb and vacation rental turnovers', 'Deep cleaning for larger family homes', 'Post-construction cleaning for new builds'],
  },
];

// Responsive WebP versions of a /images/*.jpg path (originals kept for social share images).
export const pic = (jpg: string, sizes = '(min-width: 1024px) 50vw, 100vw') => ({
  src: jpg.replace(/\.jpg$/, '.webp'),
  srcset: `${jpg.replace(/\.jpg$/, '-800.webp')} 800w, ${jpg.replace(/\.jpg$/, '.webp')} 1600w`,
  sizes,
});

export const gallery = [
  { img: '/images/condo-mountain-view.jpg', alt: 'Bright open-plan condo living room with mountain view' },
  { img: '/images/kitchen-modern.jpg', alt: 'Spotless modern kitchen with stainless steel appliances' },
  { img: '/images/bedroom-towels.jpg', alt: 'Hotel-style made bed with rolled towels for guests' },
  { img: '/images/bathroom-new.jpg', alt: 'Sparkling clean bathroom with tiled shower' },
  { img: '/images/dining-kitchen.jpg', alt: 'Clean dining area and kitchen' },
  { img: '/images/kids-bedroom.jpg', alt: 'Fresh, tidy kids bedroom with space mural' },
  { img: '/images/living-room-bright.jpg', alt: 'Sunny, freshly cleaned living room' },
  { img: '/images/bathroom-vanity.jpg', alt: 'Polished bathroom vanity and mirror' },
];

// Amazon Associates. Product boxes only show once a tracking ID is set here.
export const amazon = { store: 'https://www.amazon.ca', tag: 'zillionstor0a-20' };
export const amazonLink = (query: string) =>
  `${amazon.store}/s?k=${encodeURIComponent(query)}${amazon.tag ? `&tag=${amazon.tag}` : ''}`;

export const blogProducts: Record<string, { name: string; why: string; query: string }[]> = {
  'house-cleaning-cost-calgary': [
    { name: 'Microfibre cleaning cloths (bulk pack)', why: 'Streak-free on glass, stainless steel and counters between professional cleans.', query: 'microfiber cleaning cloths bulk' },
    { name: 'Cordless stick vacuum', why: 'Quick daily pickups keep floors tidy between visits.', query: 'cordless stick vacuum' },
    { name: 'All-purpose cleaner concentrate', why: 'One refillable bottle for most surfaces.', query: 'all purpose cleaner concentrate' },
  ],
  'move-out-cleaning-checklist-calgary': [
    { name: 'Magic eraser sponges', why: 'Lifts scuffs off walls and baseboards before the inspection.', query: 'magic eraser sponges' },
    { name: 'Heavy-duty oven cleaner', why: 'The oven is the #1 thing landlords check.', query: 'heavy duty oven cleaner' },
    { name: 'Grout cleaning brush set', why: 'Gets into tile lines and window tracks.', query: 'grout cleaning brush set' },
  ],
  'airbnb-turnover-checklist-calgary': [
    { name: 'Hotel-quality white bath towels', why: 'Bleachable and look crisp in listing photos.', query: 'hotel white bath towels set' },
    { name: 'Hotel-style bed sheet sets', why: 'Keep two sets per bed for fast turnovers.', query: 'hotel collection bed sheets queen' },
    { name: 'Guest toiletry refill dispensers', why: 'Less waste and easy restocking than mini bottles.', query: 'shower dispenser bottles shampoo conditioner body wash' },
    { name: 'Boot tray and entrance mat', why: 'Essential for Calgary winters.', query: 'boot tray entrance mat' },
  ],
  'deep-clean-vs-regular-clean': [
    { name: 'Handheld steam cleaner', why: 'Cuts through grime on grout, stovetops and tracks without harsh chemicals.', query: 'handheld steam cleaner' },
    { name: 'Descaler for limescale', why: 'Calgary has hard water, so this tackles taps and shower glass.', query: 'limescale remover bathroom' },
    { name: 'Extendable duster', why: 'Reach fans, vents and tops of cabinets.', query: 'extendable microfiber duster' },
  ],
  'post-renovation-cleaning-guide': [
    { name: 'HEPA shop vacuum', why: 'Captures fine drywall dust that regular vacuums blow around.', query: 'HEPA shop vacuum drywall dust' },
    { name: 'Zip door dust barrier', why: 'Seals off work areas during renovations.', query: 'zip door dust barrier' },
    { name: 'Furnace filters (MERV 11+)', why: 'Change them after construction so dust stops circulating.', query: 'furnace filter MERV 11' },
  ],
  'office-cleaning-frequency-calgary': [
    { name: 'Disinfecting wipes (bulk)', why: 'For high-touch surfaces between scheduled cleans.', query: 'disinfecting wipes bulk' },
    { name: 'Touchless soap dispensers', why: 'Fewer germs at washroom and kitchen sinks.', query: 'touchless soap dispenser' },
    { name: 'Office recycling bin sets', why: 'Keeps waste sorted and easy to empty.', query: 'office recycling bins set' },
  ],
};
