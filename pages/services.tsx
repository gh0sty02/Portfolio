import { Seo } from '@/components/portfolio/Seo';
import { services } from '@/data/portfolio';
import { getWork, type Work } from '@/lib/case-studies';
import type { GetStaticProps } from 'next';
import Link from 'next/link';

type ServicesPageProps = { work: Work[] };

export const getStaticProps: GetStaticProps<ServicesPageProps> = () => ({
  props: { work: getWork() },
});

export default function ServicesPage({ work }: ServicesPageProps) {
  return (
    <>
      <Seo
        description="Workflow automation, AI and retrieval systems, full-stack development, and performance work for startups and software agencies."
        path="/services"
        title="Services"
      />

      <div className="sheet intro">
        <h1>What I can help with</h1>
        <p>
          I can help startups and software agencies with a fixed piece of work, a technical
          discovery, improvements to an existing codebase, or short-term support for an agency
          team.
        </p>
        <p className="link-row">
          <Link className="button" href="/contact">
            Discuss a project
          </Link>
        </p>
      </div>

      <div className="sheet">
        <section aria-label="Services" className="more">
          {services.map((service) => (
            <article className="work" key={service.title}>
              <h2>{service.title}</h2>
              <p>{service.problem}</p>
              <dl className="facts">
                <dt>You get</dt>
                <dd>{service.deliverable}</dd>
                <dt>Related</dt>
                {work
                  .filter((item) => service.work.includes(item.slug))
                  .map((item) => (
                    <dd key={item.slug}>
                      <Link href={item.href ?? `/work#${item.slug}`}>{item.title}</Link>
                    </dd>
                  ))}
                {service.links?.map((link) => (
                  <dd key={link.href}>
                    {link.href.startsWith('/') ? (
                      <Link href={link.href}>{link.label}</Link>
                    ) : (
                      <a href={link.href} rel="noreferrer" target="_blank">
                        {link.label}
                      </a>
                    )}
                  </dd>
                ))}
              </dl>
            </article>
          ))}
        </section>
      </div>
    </>
  );
}
