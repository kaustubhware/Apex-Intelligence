/**
 * The services: semiconductor equipment and supplies, shown under /services.
 *
 * Skyvolt supplies this range; it does not design or manufacture it, and the
 * copy must keep saying so. Figures are the manufacturers' published ones.
 * Check them against a current datasheet before quoting.
 */
import type { FaqEntry } from '@/types';

export type GearArtId = 'thermal' | 'probe' | 'clean' | 'contact' | 'ssd' | 'line' | 'scope' | 'lab' | 'floor';

export interface Gear {
  slug: string;
  art: GearArtId;
  /** Describes public/services/<slug>.jpg. Stock photo: sources in docs/photo-sources.md */
  photo: string;
  name: string;
  /** Tab label on the homepage */
  short: string;
  /** Short note for menus */
  line: string;
  /** Page heading */
  headline: string;
  summary: string;
  intro: string[];
  /** Four quick facts under the heading */
  facts: [string, string][];
  rangeTitle: string;
  range: { name: string; text: string }[];
  specs?: [string, string][];
  fit: string[];
  related: [string, string];
}

export const gear: Gear[] = [
  {
    slug: 'thermal-testing', art: 'thermal', photo: 'A chip lit in blue and pink', name: 'Thermal Test Systems', short: 'Thermal',
    line: 'Hold a chip hot or cold while you test it',
    headline: 'Test the chip at the temperature it will face',
    summary: 'Bench and automated systems that take a chip from deep cold to high heat, and press it with a controlled force, while your tester runs.',
    intro: [
      'A chip that passes at room temperature can still fail in a car engine bay or a cold warehouse. The only way to know is to test it there.',
      'These systems place a thermal head directly on the device. It heats or cools the chip quickly, holds it steady, and controls how hard it presses. Temperature and force are shown live, so you can see a drift before it spoils a run.',
      'Start with a manual head on a development board. When volumes grow, move to a setup that loads the parts for you.',
    ],
    facts: [['Temperature', '-55°C to 150°C'], ['Device size', '3 × 3 to 70 × 70 mm'], ['Contact force', 'Up to 2000 N, by model'], ['Connection', 'USB, RS232 or RS485']],
    rangeTitle: 'Choose by how you test',
    range: [
      { name: 'Manual head', text: 'For development boards and early samples, where an engineer places each part.' },
      { name: 'Semi-automatic head', text: 'For characterisation boards. Comes with fixed or dynamic force control.' },
      { name: 'Automated bench system', text: 'Pairs the thermal head with a benchtop handler, so batches run without someone feeding them.' },
      { name: 'Matching chillers', text: 'One type for work down to -40°C, and a low-temperature type for work down to -55°C.' },
    ],
    specs: [
      ['Temperature range', '-55°C to 150°C, or -40°C to 150°C with the standard chiller'],
      ['Accuracy', '±2°C with no load'],
      ['Stability', '1°C under controlled conditions'],
      ['Heating rate', 'About 0.85°C per second'],
      ['Cooling rate', 'About 0.60°C per second'],
      ['Protection', 'Over-voltage, over-current, over-temperature and leakage'],
      ['Power', '220 V, 50 Hz, single phase'],
    ],
    fit: ['Chip design teams validating new silicon', 'Automotive and industrial parts with a wide temperature rating', 'Labs doing case or junction temperature tests'],
    related: ['probes-and-sockets', 'lab-software'],
  },
  {
    slug: 'probes-and-sockets', art: 'probe', photo: 'Gold contact pads on the underside of a chip', name: 'Probe Pins & Test Sockets', short: 'Probes',
    line: 'The contact parts that wear out first',
    headline: 'Contact parts that last longer between changes',
    summary: 'Hard-alloy probe pins and low-profile elastomer sockets for final test, made to keep a steady contact over many more touchdowns.',
    intro: [
      'Every chip you test is pressed onto a set of tiny contacts. As those contacts wear and pick up solder, resistance creeps up and good chips start failing.',
      'The probe pins in this range use a much harder tip alloy than common palladium or beryllium copper pins, so the tip keeps its shape for longer. The sockets use fine vertical contacts in a thin elastomer body, which keeps the signal path short.',
      'Fewer changes mean fewer stops, and fewer good parts thrown away.',
    ],
    facts: [['Tip hardness', 'Around Hv 1000'], ['Pin pitch', '0.35 to 0.50 mm'], ['Temperature', '-55°C to 150°C'], ['Packages', 'BGA, QFN and QFP']],
    rangeTitle: 'What you can order',
    range: [
      { name: 'Pointed-tip pins', text: 'For the flat pads on QFN and QFP packages. Contact resistance of 50 to 80 mΩ, carrying 1.3 to 2.0 A.' },
      { name: 'Crown-tip pins', text: 'For the solder balls on BGA packages. Contact resistance around 50 mΩ, carrying 1.0 to 2.0 A.' },
      { name: 'Elastomer sockets', text: 'Low height and fine pitch, for high-density and high-speed parts. Built for repeated hot and cold testing.' },
    ],
    specs: [
      ['Hardness, this range', 'Around Hv 1000'],
      ['Hardness, palladium alloy', 'Hv 480'],
      ['Hardness, beryllium copper', 'Hv 400'],
      ['Tip wear after 1 million touchdowns', '18 μm, against 41 μm for palladium alloy and 64 μm for beryllium copper'],
      ['Tip plating', 'Gold'],
    ],
    fit: ['Test floors changing pins too often', 'Fine-pitch BGA, QFN and QFP parts', 'Lines with false failures near the end of a socket’s life'],
    related: ['socket-cleaning', 'contact-testing'],
  },
  {
    slug: 'socket-cleaning', art: 'clean', photo: 'A processor seated in its socket', name: 'Socket Cleaning', short: 'Cleaning',
    line: 'Dry-ice and laser cleaning, no chemicals',
    headline: 'Clean the socket instead of replacing it',
    summary: 'Two dry methods, dry ice and green laser, that lift solder, flux and dust off test sockets without liquids or scrubbing.',
    intro: [
      'A dirty socket looks like a bad chip. Residue builds up on the contacts, readings drift, and parts get retested or scrapped for no reason.',
      'Dry-ice cleaning blows fine frozen CO₂ at the surface. The cold cracks the dirt, the gas lifts it, and nothing is left to dry or wipe away. Laser cleaning uses short pulses of green light to remove residue from the contacts, and is chosen because it is gentler on plastic housings than infrared.',
      'We help you pick the method by looking at what you clean, how often, and what the residue is.',
    ],
    facts: [['Methods', 'Dry ice or green laser'], ['Chemicals', 'None'], ['Drying time', 'None'], ['Use', 'Manual or automatic']],
    rangeTitle: 'Two ways to clean',
    range: [
      { name: 'Dry-ice cleaner, single nozzle', text: 'A compact mobile unit for manual cleaning of sockets and small assemblies.' },
      { name: 'Dry-ice module, multi-nozzle', text: 'A main module with several ports, for building into a line.' },
      { name: 'Mobile laser cleaner', text: 'Wheel it to the bench and clean sockets by hand, with vacuum extraction built in.' },
      { name: 'Automatic laser cleaner', text: 'For load boards, probe cards and burn-in boards, where there are many sites to clean.' },
    ],
    specs: [
      ['Laser wavelength', '532 nm (green)'],
      ['Laser energy', 'Up to 300 or 350 mJ per pulse, by model'],
      ['CO₂ supply', 'Liquid for light use, gas for volume production'],
      ['Air supply', 'Clean dry air, 5 to 8 kg/cm²'],
      ['Power', '220 V. Phase and current depend on the model'],
    ],
    fit: ['Test floors with high retest rates', 'Teams moving away from solvent cleaning', 'Sites with many sockets, load boards or probe cards'],
    related: ['probes-and-sockets', 'contact-testing'],
  },
  {
    slug: 'contact-testing', art: 'contact', photo: 'A processor on a green circuit board', name: 'Contact Resistance Testing', short: 'Contact',
    line: 'Find the bad pin before production does',
    headline: 'Find the one bad pin before it stops the line',
    summary: 'An automated bench system that checks every pin in a socket for resistance and spring force, then shows you exactly which ones to change.',
    intro: [
      'When a socket misbehaves, most teams swap the whole thing or hunt for the fault by hand. Both take the tester out of use.',
      'This system presses and measures each pin in turn. It checks the electrical contact and the mechanical movement together, so it catches a tired spring as well as a dirty tip, and marks the position of each failed pin.',
      'Check a socket before it goes on the floor, and again when it comes back. Over time you get real data on when to replace it.',
    ],
    facts: [['Checks', 'Resistance and pin force'], ['Working area', '500 × 500 mm'], ['Position step', '0.5 μm'], ['Force accuracy', '0.1 gf']],
    rangeTitle: 'What it does for you',
    range: [
      { name: 'Finds the exact pin', text: 'Gives you a location, not only a pass or fail for the whole socket.' },
      { name: 'Tests force as well', text: 'Shows pins with weak springs or short travel before they fail electrically.' },
      { name: 'Handles many layouts', text: 'Change between BGA layouts through software or a simple fixture.' },
      { name: 'Works off the tester', text: 'Sockets are checked on the bench, so your production tester keeps running.' },
    ],
    specs: [
      ['X and Y travel', '500 mm each'],
      ['X and Y resolution', '0.5 μm'],
      ['Z travel', '200 mm'],
      ['Maximum pin load', '1 kgf'],
      ['Load accuracy', '0.1 gf'],
    ],
    fit: ['High pin-count BGA sockets', 'Incoming checks on new or repaired sockets', 'Teams that want replacement decisions based on data'],
    related: ['socket-cleaning', 'probes-and-sockets'],
  },
  {
    slug: 'ssd-testing', art: 'ssd', photo: 'SSD drives fitted in a device', name: 'SSD Test Stations', short: 'SSD',
    line: 'Health checks, firmware and copying in bulk',
    headline: 'Check, update and copy SSDs by the tray',
    summary: 'Stations that run health checks, firmware updates, copying and erasing on up to 37 SSDs at once, with or without a PC.',
    intro: [
      'Testing drives one at a time on a desktop PC does not scale past a few dozen a day.',
      'These stations hold NVMe and SATA drives together. Load them, choose the job on the touchscreen, and the station checks drive health, loads firmware, makes verified copies or wipes the drives. Drives that write too slowly are rejected, so one weak unit does not hold up the batch.',
      'Each copy or erase job is logged with the drive details, which helps when a customer asks what was done to a serial number.',
    ],
    facts: [['Drives at once', 'Up to 37'], ['Drive types', 'NVMe and SATA'], ['Copy speed', 'Up to 24 GB per minute'], ['Control', 'Touchscreen or PC']],
    rangeTitle: 'Sizes and setups',
    range: [
      { name: '37-port station', text: 'For production and high-volume refurbishing. Runs on its own from a built-in touchscreen.' },
      { name: '4-port station', text: 'A small unit for service desks, repair shops and sample checks.' },
      { name: 'PC-linked testers', text: 'Smaller testers controlled from one computer. The scalable version can be chained as you grow.' },
    ],
    specs: [
      ['Interfaces', 'M.2 (NVMe and SATA) and 2.5-inch SATA'],
      ['Jobs', 'S.M.A.R.T. health check, firmware update, copy, erase'],
      ['Copy checks', 'Full compare and CRC'],
      ['Copy speed', 'Up to 24 GB per minute, limited by the drive’s own controller'],
      ['Records', 'Protected event log for copy jobs'],
    ],
    fit: ['SSD makers and module assemblers', 'Refurbishers and IT asset disposal companies', 'System builders loading one image onto many drives'],
    related: ['lab-software', 'test-instruments'],
  },
  {
    slug: 'assembly-inspection', art: 'line', photo: 'A machine head working above circuit boards', name: 'Assembly & Inspection Machines', short: 'Assembly',
    line: 'Machines for the back end of the line',
    headline: 'Machines for packaging, inspecting and moving chips',
    summary: 'Equipment for chip packaging lines: camera inspection, open and short testing, dispensing, lid attach, solder printing and handling.',
    intro: [
      'After a wafer is cut, each chip still has to be mounted, connected, sealed, checked and moved many times. Each of those steps can damage it.',
      'This range covers the machines around those steps for flip-chip, BGA, QFN and similar packages. You can add one machine to fix a weak point, or plan several together.',
      'Package size, carrier type and hourly output decide which model fits, so we start from your drawings and targets.',
    ],
    facts: [['Packages', 'FCBGA, FCCSP, PBGA, QFN'], ['Package size', '3 × 3 to 120 × 120 mm, by machine'], ['Carriers', 'Trays, boats and strips'], ['Scope', 'One machine or a line']],
    rangeTitle: 'Machine families',
    range: [
      { name: 'Camera inspection', text: 'Five-side, six-side and 3D inspection, plus checks for die position, underfill, lid gap, LED wafers and cracks inside a wafer.' },
      { name: 'Open and short testing', text: 'Finds broken or bridged connections after wire bonding, after underfill, or in finished parts on a tray.' },
      { name: 'Dispensing and lid attach', text: 'Applies adhesive, thermal film and heat-spreading lids to flip-chip and BGA packages.' },
      { name: 'Solder paste printing', text: 'Automatic and semi-automatic stencil printers for packages, strips and carriers.' },
      { name: 'Pick, place and sort', text: 'Moves parts between trays and boats, flips heat sinks and removes rejects.' },
      { name: 'Wafer storage', text: 'An automated cabinet that stores and retrieves up to 1,400 twelve-inch wafers.' },
    ],
    fit: ['New assembly and test plants in India', 'Lines replacing manual visual inspection', 'Packaging teams adding flip-chip capacity'],
    related: ['contact-testing', 'factory-supplies'],
  },
  {
    slug: 'test-instruments', art: 'scope', photo: 'An oscilloscope and circuit board on a lab bench', name: 'Test Instruments', short: 'Instruments',
    line: 'Bench tools for design and validation',
    headline: 'The right instrument for the signal in front of you',
    summary: 'Logic and protocol analysers, high-speed signal tools, probes, fixtures and cooling equipment for electronics labs, matched to your project.',
    intro: [
      'Choosing an instrument is mostly about the interface you are debugging and how fast it runs. A tool that suits a sensor bus is no help on a PCIe link.',
      'Tell us the signal, the speed and what you need to prove. We suggest options, explain the differences in plain terms and get you a quote.',
      'Brands and models vary by country. We confirm what can be supplied in India, and who provides the warranty, before you order.',
    ],
    facts: [['Interfaces', 'I²C and SPI to USB4 and PCIe'], ['For', 'Design, validation and repair'], ['Rental or refurbished', 'Ask for current options'], ['Supply', 'Confirmed for India per order']],
    rangeTitle: 'What we can source',
    range: [
      { name: 'Logic and protocol analysers', text: 'See and decode traffic on I²C, SPI, USB, CAN and similar buses.' },
      { name: 'High-speed signal testing', text: 'Generators and analysers for camera, display and memory links such as MIPI, DisplayPort and DDR.' },
      { name: 'Probes and fixtures', text: 'Differential probes, holders and compliance fixtures for USB, PCIe, HDMI and Thunderbolt.' },
      { name: 'Programmable USB hubs', text: 'Switch ports, power and data by script, for repeatable device testing.' },
      { name: 'Chip programmers', text: 'Load firmware into flash memory and microcontrollers.' },
      { name: 'Cooling and airflow', text: 'Heat sinks, cold plates, thermoelectric chillers and wind tunnels for thermal design work.' },
      { name: 'Network and optical test', text: 'Ethernet, automotive network and optical component testing.' },
      { name: 'Power testing', text: 'Fast load tools and adapters for checking voltage regulators.' },
    ],
    fit: ['Embedded and hardware design teams', 'Validation labs working on USB, PCIe or display links', 'Colleges and research labs setting up a bench'],
    related: ['lab-software', 'thermal-testing'],
  },
  {
    slug: 'lab-software', art: 'lab', photo: 'A test computer connected to instruments', name: 'Lab Automation Software', short: 'Lab software',
    line: 'Run tests, machines and images from one place',
    headline: 'Let the lab run while your engineers sleep',
    summary: 'Software that schedules tests, controls instruments, sets up test PCs and shows the state of the whole lab on one screen.',
    intro: [
      'Many labs still run on scripts that one person understands and PCs that were each set up by hand. When a result looks odd, nobody can say whether the chip changed or the setup did.',
      'These tools fix the setup first, then the running, then the record. You can start with one and add the others later.',
    ],
    facts: [['Works with', 'Windows and Linux test PCs'], ['Start with', 'One tool, add more later'], ['Your scripts', 'Can be connected'], ['Results', 'Shared with the whole team']],
    rangeTitle: 'Four tools, one lab',
    range: [
      { name: 'Lab control panel', text: 'See every test system, its health and its use. Deploy and restart software from one screen.' },
      { name: 'Instrument automation', text: 'Controls instruments, runs steps in parallel and saves the data with a clear trail.' },
      { name: 'Test PC imaging', text: 'Puts the same approved setup on every Windows or Linux machine, and rolls it back when something breaks.' },
      { name: 'Test planner and reports', text: 'Build tests from reusable parts, queue them by priority and share the results with the team.' },
    ],
    fit: ['Validation teams with more tests than people', 'Labs with many PCs that must match', 'Managers who need results without chasing files'],
    related: ['test-instruments', 'thermal-testing'],
  },
  {
    slug: 'factory-supplies', art: 'floor', photo: 'Workers in protective suits in a cleanroom', name: 'Cleanroom & Factory Supplies', short: 'Supplies',
    line: 'Static control, furniture, tools and safety',
    headline: 'The everyday things a clean floor depends on',
    summary: 'Static-safe seating and mats, wafer handling tools, cleanroom furniture, custom metalwork, hand tools and floor safety for electronics plants.',
    intro: [
      'A static shock you cannot feel can still kill a chip, and a poor trolley can shake a tray of good parts loose.',
      'We bring the everyday items together so your purchase team deals with fewer suppliers: static control, handling, furniture, tools and safety.',
      'Where an item is better or cheaper from a supplier near you, we will tell you.',
    ],
    facts: [['Static control', 'Chairs, mats and handling'], ['Furniture', 'Standard or made to size'], ['Safety', 'Projected signs and walkways'], ['Orders', 'One list, one contact']],
    rangeTitle: 'What we supply',
    range: [
      { name: 'Static-safe workstations', text: 'Dissipative chairs and two-layer mats for benches and floors.' },
      { name: 'Vacuum handling tools', text: 'Pens and wands for picking up chips and wafers without touching the surface.' },
      { name: 'Cleanroom furniture', text: 'Workbenches, racks, storage, trolleys and conveyors in modular sizes.' },
      { name: 'Custom fabrication', text: 'Covers, frames, socket lids and one-off parts made to your drawing.' },
      { name: 'Projected safety signs', text: 'Bright signs, floor lines and walkways shown by a projector, so there is no paint or tape to wear off.' },
      { name: 'Tools and protective gear', text: 'Precision hand tools, gloves, eyewear, footwear and other daily-use items.' },
      { name: 'Data erasing and copying', text: 'Stand-alone units for wiping or duplicating drives and USB media.' },
    ],
    fit: ['Electronics assembly and repair units', 'Plants fitting out a new clean area', 'Warehouses with mixed forklift and foot traffic'],
    related: ['assembly-inspection', 'ssd-testing'],
  },
];

export const getGear = (slug: string) => gear.find((g) => g.slug === slug);

export const gearFaqs: FaqEntry[] = [
  { question: 'Do you make this equipment yourselves?', answer: 'No. Specialist manufacturers design and build it. We help you choose, get the quote and stay your contact in India.' },
  { question: 'How do I get a price?', answer: 'Send us the package type, size, volume and what you want to improve. Most of this equipment is configured to order, so there is no standard price list. The quote will state what is included, the delivery terms, and any duty or freight.' },
  { question: 'Can I see a datasheet or a demo first?', answer: 'Yes, ask for the datasheet of the item you are looking at. For machines, tell us what you need to see and we will ask the manufacturer what kind of demo or sample test is possible.' },
  { question: 'Who handles installation and warranty?', answer: 'It depends on the product. Before you order, the quote will say in writing who installs it, who trains your team, what the warranty covers and where repairs are done.' },
  { question: 'Are the figures on these pages guaranteed?', answer: 'They are the manufacturers’ published figures and depend on model and conditions. Use them to shortlist. The datasheet and quote for your exact configuration are what count.' },
];
