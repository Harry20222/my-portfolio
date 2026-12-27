export interface NavLink {
  name: string;
  href: string;
}

export const siteConfig = {
  siteUrl: 'https://my-portfolio-five-wine-82.vercel.app',
  siteName: 'Harry Bosco Denis',
  title: 'Harry Bosco Denis | Software Developer & CS Student',
  description:
    'Harry Bosco Denis is a Computer Science student at the University of Cincinnati building AI, backend, and full-stack products for real-world impact.',
  socialDescription:
    'Computer Science student at the University of Cincinnati building AI, backend, and full-stack products with a strong co-op focus.',
  keywords: [
    'Harry Bosco Denis',
    'Computer Science',
    'University of Cincinnati',
    'Software Engineer',
    'Python',
    'TensorFlow',
    'React',
    'Next.js',
    'AI',
  ],
  designCredit: 'Design Inspired by Maya Nigrin (Tooplate)',
  formspreeEndpoint:
    process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || 'https://formspree.io/f/mqpawerl',
  navLinks: [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Extracurriculars', href: '#extracurriculars' },
    { name: 'Contact', href: '#contact' },
  ] satisfies NavLink[],
} as const;
