import { Seo } from '@/components/portfolio/Seo';
import { enquiryUrl, services } from '@/data/portfolio';
import Link from 'next/link';

export default function ServicesPage() {
  return (
    <>
      <Seo
        description="Full-stack development, AI and retrieval systems, workflow automation, and performance work for startups and software agencies."
        path="/services"
        title="Services"
      />

      <div className="sheet intro">
        <h1>What I can help with</h1>
        <p>
          I can help startups and software agencies with features, internal tools and AI
          integrations. That can be a fixed piece of work, a technical discovery, improvements to
          an existing codebase, or short-term help for an agency team.
        </p>
        <p className="link-row">
          <a href={enquiryUrl}>Discuss a project</a>
        </p>
      </div>

      <div className="sheet">
        <section aria-label="Services" className="more">
          {services.map((service) => (
            <article className="entry" key={service.title}>
              <h2>{service.title}</h2>
              <p>{service.summary}</p>
              <dl>
                <dt>Example</dt>
                <dd>{service.example}</dd>
                <dt>Related</dt>
                <dd>
                  <ul>
                    {service.related.map((item) => (
                      <li key={item.href}>
                        {item.href.startsWith('/') ? (
                          <Link href={item.href}>{item.label}</Link>
                        ) : (
                          <a href={item.href} rel="noreferrer" target="_blank">
                            {item.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </dd>
              </dl>
            </article>
          ))}
        </section>
      </div>
    </>
  );
}
