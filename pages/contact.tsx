import { CopyEmailButton } from '@/components/portfolio/CopyEmailButton';
import { Seo } from '@/components/portfolio/Seo';
import { contactLinks, profile } from 'data/portfolio';

export default function ContactPage() {
  const secondaryLinks = contactLinks.filter((link) => link.label !== 'Email');

  return (
    <>
      <Seo
        description="Contact Pranay Yadav to discuss product engineering, web applications, or thoughtful technical collaboration."
        path="/contact"
        title="Contact"
      />

      <section className="page-intro" data-od-id="contact-hero">
        <p className="eyebrow">Contact</p>
        <h1 className="page-title" data-od-id="contact-title">
          Have a product problem worth working through?
        </h1>
        <p className="page-lead" data-od-id="contact-intro">
          I am always interested in thoughtful product and engineering conversations.
        </p>

        <section aria-labelledby="contact-email-label" className="contact-card" data-od-id="contact-card">
          <h2 data-od-id="contact-email-label" id="contact-email-label">
            Email
          </h2>
          <a className="contact-email" data-od-id="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <CopyEmailButton email={profile.email} />
        </section>

        <section aria-labelledby="contact-links-title" data-od-id="contact-links-section">
          <h2 data-od-id="contact-links-title" id="contact-links-title">
            Elsewhere
          </h2>
          <ul className="contact-links" data-od-id="contact-links">
            {secondaryLinks.map((link) => (
              <li data-od-id={`contact-link-${link.label.toLowerCase()}`} key={link.label}>
                <a
                  href={link.href}
                  rel={link.href?.startsWith('mailto:') ? undefined : 'noreferrer'}
                  target={link.href?.startsWith('mailto:') ? undefined : '_blank'}
                >
                  <span>{link.label}</span>
                  <span>{link.detail}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="contact-help" data-od-id="contact-availability">
          <h2 data-od-id="contact-availability-title">What to include</h2>
          <p>
            Send a short note about the product, the problem, and your team.
            Email is the quickest way to reach me.
          </p>
        </section>
      </section>
    </>
  );
}
