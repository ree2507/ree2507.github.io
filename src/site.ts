// Placeholder values until real content is supplied.
type Contact = { label: string; href: string; icon: string };

export const site = {
  name: 'Rey',
  fullName: 'Reyhan Dany A.H. Mohammad',
  title: 'Rey | Portfolio',
  description: 'Portfolio and writing of Reyhan Dany, machine learning and backend engineer.',
  url: 'https://ree2507.github.io',
  role: 'Machine learning engineer | Backend engineer | Open source contributor on GitHub',
  affiliation:
    "Third-year student in the Informatics Engineering bachelor's program at Tadulako University.",
  contacts: [
    { label: 'GitHub', href: 'https://github.com/ree2507', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/reyhandany/', icon: 'linkedin' },
    { label: 'Instagram', href: 'https://www.instagram.com/reyhandny/', icon: 'instagram' },
    { label: 'Threads', href: 'https://www.threads.com/@reyhandny', icon: 'threads' },
    // Placeholder address until the real email is known.
    { label: 'Email', href: 'mailto:hello@example.com', icon: 'mail' },
  ] as Contact[],
};
