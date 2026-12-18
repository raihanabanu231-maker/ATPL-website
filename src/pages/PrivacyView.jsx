import React from 'react';
import LegalLayout, { LegalContact } from '../components/layout/LegalLayout';

export const PrivacyView = () => {
  const sections = [
    {
      id: 'who-we-are',
      title: 'Who we are',
      body: (
        <>
          <p>
            Archery Technocrats Private Limited (&ldquo;ATPL&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) provides
            industrial automation, AIDC hardware and enterprise shopfloor software
            from offices in Chennai, Hosur and Madurai. This policy explains what
            personal information we collect through atplgroup.com, why we collect
            it, and the choices you have.
          </p>
          <p>
            It applies to this website only. Data processed inside our customer
            software portals is handled under the agreement we sign with each
            customer.
          </p>
        </>
      )
    },
    {
      id: 'information-we-collect',
      title: 'Information we collect',
      body: (
        <>
          <p>We collect only what we need to respond to you and run the site.</p>
          <div className="legal-table-wrap">
            <table className="legal-table">
              <thead>
                <tr>
                  <th scope="col">Where</th>
                  <th scope="col">What we collect</th>
                  <th scope="col">Why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Contact form</td>
                  <td>
                    Name, work email, phone number, company, solution scope,
                    industry sector and your message
                  </td>
                  <td>To reply to your enquiry and prepare a proposal</td>
                </tr>
                <tr>
                  <td>Newsletter</td>
                  <td>Email address</td>
                  <td>To send product updates and insights</td>
                </tr>
                <tr>
                  <td>Phone, email, WhatsApp</td>
                  <td>The details you share when you contact us</td>
                  <td>To respond and keep a record of the conversation</td>
                </tr>
                <tr>
                  <td>Site visits</td>
                  <td>
                    IP address, browser and device type, pages viewed and
                    referring page
                  </td>
                  <td>To keep the site secure and understand how it is used</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            We do not ask for sensitive personal information such as financial
            account details or government ID numbers through this site.
          </p>
        </>
      )
    },
    {
      id: 'how-we-use-it',
      title: 'How we use your information',
      body: (
        <ul>
          <li>Respond to enquiries, quotations and support requests.</li>
          <li>Send newsletters, only to people who have subscribed.</li>
          <li>Maintain the security and performance of the website.</li>
          <li>Meet legal, accounting and regulatory obligations.</li>
        </ul>
      )
    },
    {
      id: 'consent-and-law',
      title: 'Consent and applicable law',
      body: (
        <p>
          We process personal data with your consent, which you give when you
          submit a form or subscribe, or where the law allows us to process it for
          a legitimate purpose. We follow the Digital Personal Data Protection
          Act, 2023 and the Information Technology Act, 2000, and the rules made
          under them. You can withdraw consent at any time (see &ldquo;Your rights&rdquo;).
        </p>
      )
    },
    {
      id: 'sharing',
      title: 'Who we share it with',
      body: (
        <>
          <p>We do not sell your personal information. We share it only with:</p>
          <ul>
            <li>
              Service providers that host the site, deliver email or help us run
              it, under confidentiality obligations.
            </li>
            <li>
              Our OEM partners (for example Honeywell or Zebra), only when your
              enquiry needs their involvement, such as a product quotation or
              support case.
            </li>
            <li>
              Authorities or professional advisers, where the law requires it.
            </li>
          </ul>
        </>
      )
    },
    {
      id: 'cookies',
      title: 'Cookies and similar technologies',
      body: (
        <p>
          The site may use cookies and similar tools that are needed for it to
          work, and to measure how pages are used. You can block or delete cookies
          in your browser settings. Some parts of the site may not work as
          expected if you block all of them.
        </p>
      )
    },
    {
      id: 'retention',
      title: 'How long we keep it',
      body: (
        <p>
          We keep personal information only as long as needed for the purpose it
          was collected, or as the law requires. When it is no longer needed, we
          delete it or make it anonymous.
        </p>
      )
    },
    {
      id: 'security',
      title: 'How we protect it',
      body: (
        <p>
          We use reasonable technical and organisational safeguards, including
          encrypted connections (HTTPS) and restricted access to stored data. No
          method of transmission or storage is completely secure, so we cannot
          guarantee absolute security.
        </p>
      )
    },
    {
      id: 'your-rights',
      title: 'Your rights',
      body: (
        <>
          <p>You can ask us to:</p>
          <ul>
            <li>Tell you what personal data we hold about you.</li>
            <li>Correct or update it.</li>
            <li>Delete it, where we are not required to keep it.</li>
            <li>Stop sending you newsletters or other messages.</li>
            <li>Withdraw consent you gave earlier.</li>
          </ul>
          <p>
            Email us at the address in &ldquo;Contact us&rdquo; with the subject &ldquo;Privacy
            request&rdquo;. We may need to confirm who you are before acting on it.
          </p>
        </>
      )
    },
    {
      id: 'third-party-links',
      title: 'Links to other sites',
      body: (
        <p>
          Our site links to other websites, including our customer portals, social
          profiles and WhatsApp. They have their own privacy practices, and this
          policy does not cover them.
        </p>
      )
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      body: (
        <p>
          If we change this policy, we will post the new version here and update
          the date at the top.
        </p>
      )
    },
    {
      id: 'contact',
      title: 'Contact us',
      body: (
        <>
          <p>Questions or complaints about your personal data? Write to us:</p>
          <LegalContact subject="Privacy request" />
        </>
      )
    }
  ];

  return (
    <LegalLayout
      title="Privacy Policy"
      metaTitle="Privacy Policy | ATPL Group"
      description="How Archery Technocrats Private Limited collects, uses and protects personal information on atplgroup.com."
      path="/privacy"
      intro="What we collect when you use our website, why we collect it, and how you can control it."
      updated="18 December 2026"
      sections={sections}
      related={{ to: '/terms', label: 'Terms & Conditions' }}
    />
  );
};
