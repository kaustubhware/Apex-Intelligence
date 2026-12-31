/** Grouped questions for /faq. The first group also appears on /services. */
import type { FaqEntry } from '@/types';
import { gearFaqs } from './equipment';

export interface FaqGroup { id: string; title: string; intro: string; items: FaqEntry[] }

export const faqGroups: FaqGroup[] = [
  {
    id: 'buying', title: 'Buying from us',
    intro: 'Who makes it, what it costs and who supports it.',
    items: gearFaqs,
  },
  {
    id: 'choosing', title: 'Choosing equipment',
    intro: 'Quick pointers to help you shortlist.',
    items: [
      { question: 'What do you need to know to recommend something?', answer: 'The package type and size, how many parts you test in a day, what you use now, and what is going wrong. Drawings help for sockets, fixtures and packaging machines.' },
      { question: 'Dry ice or laser: which cleaning method is right for us?', answer: 'It depends on the residue, the socket material and how often you clean. Both are dry and use no chemicals. Tell us what you are cleaning and we will explain which one fits and why.' },
      { question: 'Do we need an automated thermal system?', answer: 'Not to begin with. A manual head suits development boards and early samples. Automation starts to pay when someone spends much of the day loading parts by hand.' },
      { question: 'Can one SSD station handle both NVMe and SATA drives?', answer: 'Yes. The stations take M.2 drives of both types and 2.5-inch SATA drives. The 37-port station suits volume work, and the 4-port unit suits service desks and sample checks.' },
      { question: 'Can you supply a single machine, or only a full line?', answer: 'Either. Many customers have one weak step to fix. If you are planning a new line, we can look at the machines together so the carriers and package sizes match.' },
    ],
  },
  {
    id: 'working', title: 'Working with us',
    intro: 'Where we work and who you deal with.',
    items: [
      { question: 'Where are you based?', answer: 'Nashik, Maharashtra. We supply across India. We can visit sites in Maharashtra, and start with a call elsewhere.' },
      { question: 'Who will we deal with?', answer: 'One of the founders, from the first call to repeat orders.' },
      { question: 'Can we order only spares or consumables?', answer: 'Yes. Probe pins, sockets, mats, hand tools and similar items can be ordered on their own. Send one list and we will quote it together.' },
      { question: 'What if you are not the right supplier for something?', answer: 'We will say so. For everyday factory items in particular, a supplier close to you is sometimes the better choice.' },
    ],
  },
];

/** Flattened, for the FAQPage structured data. */
export const allFaqs = faqGroups.flatMap((g) => g.items);
