import { CopyEmailButton } from '@/components/portfolio/CopyEmailButton';
import { Seo } from '@/components/portfolio/Seo';
import { enquiryUrl, profile } from '@/data/portfolio';

export default function ContactPage() {
  return (
    <>
      <Seo
        description="Contact Pranay Yadav about a project, an agency partnership or an engineering role."
        path="/contact"
        title="Contact"
      />

      <div className="sheet intro">
        <h1>Tell me what you want to achieve</h1>
        <p>
          Email is the quickest way to reach me about a project, an agency partnership or a role.
        </p>
      </div>

      <div className="sheet">
        <div className="more">
          <a className="contact-email" href={enquiryUrl}>
            {profile.email}
          </a>
          <CopyEmailButton email={profile.email} />
        </div>

        <h2>Useful things to include</h2>
        <ul className="bullets">
          <li>The problem you want solved, and who has it.</li>
          <li>What should exist at the end.</li>
          <li>Your timeline.</li>
          <li>What you are working with today, including any code already in place.</li>
        </ul>
      </div>
    </>
  );
}
