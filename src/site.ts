// Placeholder values until real content is supplied. href stays empty so nothing renders as a dead link.
type Contact = { label: string; text: string; href?: string };

export const site = {
  name: 'Rey',
  title: 'Rey | Portfolio',
  description: 'Placeholder site. Real content is on the way.',
  url: 'https://ree2507.github.io',
  contacts: [
    { label: 'Email', text: 'you@example.com' },
    { label: 'LinkedIn', text: 'linkedin.com/in/placeholder' },
    { label: 'GitHub', text: 'github.com/placeholder' },
    { label: 'Instagram', text: 'instagram.com/placeholder' },
    { label: 'Threads', text: 'threads.net/@placeholder' },
  ] as Contact[],
};
