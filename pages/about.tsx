import Head from 'next/head';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>Pranay Yadav | About</title>
        <meta
          name="description"
          content="How Pranay Yadav approaches dependable product engineering."
        />
      </Head>

      <article className="article-page" data-od-id="about-article">
        <p className="eyebrow">About</p>
        <h1 data-od-id="about-title">Engineering that makes product work feel straightforward.</h1>
        <p data-od-id="about-intro">
          I am a software engineer who moves comfortably between product interface, application state,
          backend contracts, and the operating details that make a release dependable.
        </p>

        <section data-od-id="about-approach">
          <h2 data-od-id="about-approach-title">How I work</h2>
          <p>
            I like complex product problems with a clear human consequence: a validation rule that saves
            support time, a dashboard that makes an operation understandable, or a migration that leaves
            existing users undisturbed.
          </p>
          <ul className="principles" data-od-id="about-principles">
            <li data-od-id="about-principle-user-path">
              <strong>Start with the user path.</strong>
              <span>Build the simple, visible path before adding machinery around it.</span>
            </li>
            <li data-od-id="about-principle-system">
              <strong>Respect the existing system.</strong>
              <span>Compatibility and maintainability are part of the feature, not cleanup work.</span>
            </li>
            <li data-od-id="about-principle-proof">
              <strong>Leave proof behind.</strong>
              <span>Tests, review, and small feedback loops make change safer for the next person.</span>
            </li>
          </ul>
        </section>

        <section data-od-id="about-next">
          <h2 data-od-id="about-next-title">What I am looking for</h2>
          <p>
            I enjoy collaborative teams that care about product quality, technical clarity, and the
            patience to make a complicated experience feel calm.
          </p>
          <Link className="back-link" data-od-id="about-contact-link" href="/contact">
            Get in touch
          </Link>
        </section>
      </article>
    </>
  );
}
