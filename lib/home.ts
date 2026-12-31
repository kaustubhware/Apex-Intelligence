/**
 * Short content for the homepage, About and How we work pages.
 * Services: lib/equipment.ts. Contact details: lib/site.ts.
 */

export const audiences = ['Chip design teams', 'Assembly and test plants', 'Validation labs', 'SSD makers and refurbishers', 'Electronics manufacturers', 'Colleges and research labs'];

/** Common problems, each linked to the service that deals with it. */
export const problems = [
  { slug: 'socket-cleaning', head: 'Good chips keep failing the first test', fix: 'Clean the socket contacts' },
  { slug: 'contact-testing', head: 'Nobody knows which pin is bad', fix: 'Measure every pin' },
  { slug: 'probes-and-sockets', head: 'Probe pins wear out too soon', fix: 'Use a harder tip alloy' },
  { slug: 'thermal-testing', head: 'Parts pass here but fail in the field', fix: 'Test hot and cold' },
  { slug: 'ssd-testing', head: 'Drives are tested one at a time', fix: 'Run up to 37 together' },
  { slug: 'assembly-inspection', head: 'Defects are found by eye', fix: 'Add camera inspection' },
];

/** Manufacturers' published figures. Keep in step with lib/equipment.ts. */
export const numbers = [
  { value: 150, suffix: '°C', label: 'top temperature for thermal testing, down to -55°C at the cold end' },
  { value: 37, suffix: '', label: 'SSDs checked, updated or copied at once' },
  { value: 1000, suffix: ' Hv', label: 'approximate tip hardness of our probe pins, against 480 for palladium alloy' },
  { value: 1400, suffix: '', label: 'twelve-inch wafers held in one automated storage cabinet' },
];

export const steps = [
  { when: 'First call', name: 'Problem', head: 'Tell us what is going wrong', text: 'High retest rate, slow changeover, a new package to qualify. We start there, not with a catalogue.', out: ['Package type and size', 'Volume per day', 'Current setup', 'What you want to improve'] },
  { when: 'Shortlist', name: 'Options', head: 'Compare real choices', text: 'You get datasheets and a plain explanation of what each option does and does not do. If a demo or sample test is possible, we ask the manufacturer to arrange it.', out: ['Datasheets', 'Side-by-side comparison', 'Demo or sample test, where possible'] },
  { when: 'Quote', name: 'Terms', head: 'See the full cost in writing', text: 'Price, delivery, duty and freight, installation, training and warranty, all written down before you commit.', out: ['Written quote', 'Delivery terms', 'Installation and training plan', 'Warranty terms'] },
  { when: 'After delivery', name: 'Support', head: 'Keep one contact', text: 'Spares, repeat orders and questions come to us. We take them up with the manufacturer and follow through until you have an answer.', out: ['Spare parts', 'Repeat orders', 'Help with manufacturer queries'] },
];

export const values = [
  { head: 'Your problem first', text: 'We ask what is failing before we suggest a machine. Sometimes the answer is a cheaper part or a cleaning routine.' },
  { head: 'No hidden costs', text: 'Duty, freight, installation and training are listed in the quote, so you can compare offers fairly.' },
  { head: 'Honest about limits', text: 'Every machine has things it cannot do. We tell you those before you order, not after.' },
  { head: 'Talk to the founders', text: 'You deal with us directly. No account managers and no handoffs.' },
  { head: 'Clear about who makes it', text: 'Specialist manufacturers build the equipment. We supply it, and we say in writing who supports it.' },
  { head: 'We come to you', text: 'We can visit your site in Maharashtra to see the test floor before recommending anything.' },
];

export const promises = [
  'A written quote before you commit',
  'A datasheet for the item you are buying',
  'A co-founder on every call',
  'Installation and warranty terms in writing',
  'One contact for spares and repeat orders',
  'Site visits in Maharashtra',
];

/** Starting list of software clients. Once a change is saved at /admin, that list is used instead. */
export const clients: { name: string; work: string; image?: string }[] = [
  { name: 'PNG Jewelers', work: 'Inventory and customer analytics system', image: '/clients/png-jewelers.webp' },
  { name: 'Giri Construction', work: 'Project tracking and resource management' },
  { name: 'PhoneWale', work: 'E-commerce and retail management platform', image: '/clients/phonewale.webp' },
  { name: 'Cellular Care Centre', work: 'Service tracking and job management system', image: '/clients/cellular-care-centre.webp' },
  { name: 'DMart', work: 'Retail analytics and inventory reporting', image: '/clients/dmart.webp' },
  { name: 'Ibis Hotels', work: 'Booking and operations management system', image: '/clients/ibis-hotels.webp' },
];

/** Markets we are aiming for, not past clients. Do not add organisation names or emblems without written permission. */
export const sectors = [
  { icon: 'defence', name: 'Defence electronics', text: 'Hot and cold testing for parts that have to work in the field.' },
  { icon: 'space', name: 'Space research', text: 'Temperature testing and pin-level checks before parts are built in.' },
  { icon: 'nuclear', name: 'Nuclear research', text: 'Contact testing and lab instruments for electronics teams.' },
  { icon: 'labs', name: 'Government labs', text: 'Test instruments, lab software and everyday supplies.' },
] as const;
