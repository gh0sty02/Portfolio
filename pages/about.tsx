import { Seo } from '@/components/portfolio/Seo';
import Link from 'next/link';

const principles = [
  {
    title: 'Start with the user path.',
    text: 'Build the simple, visible path before adding machinery around it.',
  },
  {
    title: 'Respect the existing system.',
    text: 'Compatibility and maintainability are part of the feature, not cleanup work.',
  },
  {
    title: 'Leave proof behind.',
    text: 'Tests, review, and small feedback loops make change safer for the next person.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Seo
        description="How Pranay Yadav approaches dependable product engineering, from the user path to safer releases."
        path="/about"
        title="About"
      />

      <div className="sheet intro">
        <h1>Engineering that makes product work feel straightforward</h1>
        <p>
          I build the parts of a product people use, the systems that keep them working, and the
          details that make a release dependable.
        </p>
      </div>

      <div className="sheet">
        <h2>How I work</h2>
        <p>
          I like complex product problems with a clear human consequence: a validation rule that
          saves support time, a dashboard that makes an operation understandable, or a migration
          that leaves existing users undisturbed.
        </p>
        <ul className="list more">
          {principles.map((principle) => (
            <li key={principle.title}>
              <strong>{principle.title}</strong> {principle.text}
            </li>
          ))}
        </ul>

        <h2>What I am working on</h2>
        <p>
          Outside product work I spend my time on AI engineering and tools for developers. I build{' '}
          <Link href="/work/synaptic">Synaptic</Link> in the open and{' '}
          <Link href="/writing">write about</Link> what I learn.
        </p>

        <h2>What I am looking for</h2>
        <p>
          I enjoy collaborative teams that care about product quality, technical clarity, and the
          patience to make a complicated experience feel calm.
        </p>
      </div>
    </>
  );
}
