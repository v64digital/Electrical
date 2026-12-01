export type FAQ = { id: string; question: string; answer: string };

export const faqs: FAQ[] = [
  {
    id: 'services',
    question: 'What types of electrical work can I enquire about?',
    answer: 'You can enquire about residential, commercial and industrial electrical categories, repairs, panel upgrades, wiring, lighting, EV chargers, generators, solar-related electrical work and more. Share details of your project so suitability can be discussed.',
  },
  {
    id: 'estimate',
    question: 'How do I request an estimate?',
    answer: 'Use the estimate form or call the listed phone number. Include your location, the type of work and a brief description. An estimate is provided when enough information is available and the work is within scope.',
  },
  {
    id: 'area',
    question: 'Where do you work?',
    answer: 'Service areas are confirmed by the business. Share your city, ZIP code or project location when you enquire so coverage can be confirmed for your site.',
  },
  {
    id: 'emergency',
    question: 'Do you offer emergency electrical service?',
    answer: 'Urgent issues can be discussed by phone. Availability is not guaranteed for every request or time of day. If there is immediate danger, contact emergency services and your utility as appropriate.',
  },
  {
    id: 'permits',
    question: 'Who handles permits and inspections?',
    answer: 'Permit and inspection requirements vary by jurisdiction. How these are handled for a specific project is confirmed during the discussion of scope — do not assume they are always included or always excluded.',
  },
  {
    id: 'ev',
    question: 'Can you install EV chargers?',
    answer: 'EV charger installation can be discussed. Feasibility depends on panel capacity, circuit design and the charger specification. Share details of your electrical service and preferred charger when you enquire.',
  },
  {
    id: 'panel',
    question: 'When might a panel upgrade be needed?',
    answer: 'Panel upgrades are sometimes considered when capacity is limited, equipment is outdated or safety improvements are desired. A review of the existing installation helps determine whether an upgrade is appropriate.',
  },
  {
    id: 'prepare',
    question: 'What information should I prepare before contacting you?',
    answer: 'Helpful details include project location, type of property, description of the issue or desired work, any recent changes to the electrical system, and preferred timing. Photos of panels or problem areas can be useful when safe to take.',
  },
];
