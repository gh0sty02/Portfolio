import { profile } from 'data/portfolio';
import { useRouter } from 'next/router';

const links = [
  { label: 'Work', href: '/' },
  { label: 'Experience', href: '/experience' },
  { label: 'About', href: '/about' },
  { label: 'Skills', href: '/skills' },
  { label: 'Writing', href: '/writing' },
  { label: 'Contact', href: '/contact' },
];

export function PortfolioNav() {
  const { pathname } = useRouter();

  return (
    <nav aria-label="Primary navigation" className="site-nav" data-od-id="primary-navigation">
      {links.map((link) => (
        <a
          aria-current={pathname === link.href ? 'page' : undefined}
          data-od-id={`nav-${link.label.toLowerCase()}`}
          href={link.href}
          key={link.href}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}

export function PortfolioWordmark() {
  return (
    // The brief explicitly requires a real anchor href for all internal navigation.
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a className="wordmark" data-od-id="wordmark" href="/">
      {profile.name}
    </a>
  );
}
