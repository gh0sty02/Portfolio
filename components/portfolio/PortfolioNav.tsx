import { profile } from 'data/portfolio';
import Link from 'next/link';
import { useRouter } from 'next/router';

const links = [
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'Writing', href: '/writing' },
  { label: 'Experience', href: '/experience' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function PortfolioNav() {
  const { pathname } = useRouter();

  return (
    <nav aria-label="Primary navigation" className="site-nav">
      {links.map((link) => (
        <Link
          aria-current={pathname === link.href ? 'page' : undefined}
          href={link.href}
          key={link.href}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export function PortfolioWordmark() {
  return (
    <Link className="wordmark" href="/">
      {profile.name}
    </Link>
  );
}
