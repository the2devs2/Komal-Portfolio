// Every personal detail lives here. Replace the values marked TODO before going live.
export const site = {
  // The deploy workflow sets SITE_URL. The fallback is for local builds.
  url: (globalThis.process.env.SITE_URL || 'https://www.komalmotwani.com').replace(/\/$/, ''),
  name: 'Komal Motwani',
  role: 'Logo Designer',
  title: 'Komal Motwani | Logo Designer & Brand Identity Designer',
  description:
    'Komal Motwani is a logo designer crafting distinctive logos and brand identity systems for startups, studios and growing businesses. See the work and start a project.',
  email: 'hello@komalmotwani.com', // TODO
  location: '', // TODO e.g. 'Jaipur, India' (helps local search)
  socials: [
    // TODO: add real profile URLs, e.g. { label: 'Instagram', url: 'https://instagram.com/...' }
  ],
};

export const services = [
  { name: 'Logo design', text: 'A primary mark, wordmark and lockups that stay sharp from a favicon to a billboard.' },
  { name: 'Brand identity', text: 'Colour, type, patterns and rules so every touchpoint looks like the same business.' },
  { name: 'Logo redesign', text: 'Keep the recognition you have earned while fixing what no longer works.' },
  { name: 'Packaging & collateral', text: 'Labels, stationery and social kits built from the same system.' },
];

export const process = [
  { step: 'Listen', text: 'A short brief and a conversation about your audience, rivals and ambitions.' },
  { step: 'Explore', text: 'Research and many rough sketches, narrowed to the strongest directions.' },
  { step: 'Craft', text: 'The chosen direction is drawn on a grid and tested at every size.' },
  { step: 'Deliver', text: 'Final files for print and screen, plus a guide on how to use them.' },
];

export const faqs = [
  { q: 'What do I receive at the end of a logo project?', a: 'Vector and raster files of every logo variation, in colour, black and white, along with colour codes, type choices and a short usage guide.' },
  { q: 'What do you need from me to get started?', a: 'A few lines about your business, who it is for, any brands you admire and where the logo will be used most.' },
  { q: 'Can you redesign an existing logo?', a: 'Yes. A redesign starts with what people already recognise, then improves legibility, consistency and flexibility.' },
  { q: 'Do you work with clients remotely?', a: 'Yes. Briefs, reviews and file delivery all work well online.' },
];
