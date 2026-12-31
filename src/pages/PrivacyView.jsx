import React from 'react';
import LegalLayout from '../components/layout/LegalLayout';

export const PrivacyView = () => {
  const sections = [
    {
      id: 'who-we-are',
      title: '1. Who we are',
      body: (
        <>
          <p>
            Archery Technocrats Private Limited provides industrial automation, barcode,
            RFID, mobility, IoT, tracking and traceability, and software solutions,
            including Perfect Audit, Perfect PMS, Perfect Trace, Perfect Verifier,
            Perfect Warehouse, Computer Vision and Perfect Edge MDM, together with
            hardware, installation, training and annual maintenance services.
          </p>
          <p>
            <strong>Registered office and head office:</strong> Flat AF-3, A-Block,
            Sripathy Towers, Plot No 1-4, Syndicate Bank Colony,
            Pallavaram-Thoraipakkam Radial Road, Kovilambakkam, Chennai, Tamil Nadu – 600117.
          </p>
        </>
      )
    },
    {
      id: 'information-we-collect',
      title: '2. Information we collect',
      body: (
        <ul>
          <li>
            <strong>Website visitors and enquiries:</strong> When you use our contact,
            demo request or service request forms, or contact us by email, phone,
            WhatsApp or chat, we collect your name, email address, phone number,
            company, subject and message.
          </li>
          <li>
            <strong>Customers and partners:</strong> Business contact details, order,
            delivery, installation, service and support records, and invoicing details
            needed to supply products and services.
          </li>
          <li>
            <strong>Software and cloud services:</strong> Account details of the users
            our customers authorise (name, email, mobile number, role), the business
            data our customers enter or process through our applications, and usage
            and audit logs.
          </li>
          <li>
            <strong>Perfect Edge MDM:</strong> Device information (serial number,
            model, app version, battery level, network type, IP address and status),
            device settings status (such as Wi-Fi, Bluetooth and airplane mode),
            device location where the customer&rsquo;s administrator has enabled it,
            audit and incident logs, and voice messages sent through push-to-talk.
          </li>
          <li>
            <strong>Technical data:</strong> IP address, browser type, device type,
            pages visited and cookie identifiers, collected automatically when you
            use our website.
          </li>
        </ul>
      )
    },
    {
      id: 'how-we-use-information',
      title: '3. How we use information',
      body: (
        <ul>
          <li>To respond to enquiries, schedule demos and provide quotations.</li>
          <li>
            To supply, install, support and maintain products and services, including
            annual maintenance contracts.
          </li>
          <li>To operate, secure and improve our software, cloud services and website.</li>
          <li>
            To send service notices and, where permitted, information about our
            products, with an option to unsubscribe.
          </li>
          <li>To meet legal, tax, accounting and security obligations.</li>
        </ul>
      )
    },
    {
      id: 'customer-data',
      title: '4. Our role: customer data',
      body: (
        <p>
          For business data processed through our applications on behalf of our
          customers, the customer decides why and how the data is used, and ATPL acts
          as a service provider under a written agreement. Requests about that data
          should first go to the customer&rsquo;s organization.
        </p>
      )
    },
    {
      id: 'mdm-accessibility',
      title: '5. Perfect Edge MDM and the Accessibility service',
      body: (
        <p>
          The Perfect Edge MDM device app is installed on company-owned devices that
          are managed by the customer&rsquo;s organization. The app uses Android&rsquo;s
          Accessibility service only to carry out remote support actions started by
          the customer&rsquo;s authorised administrator, to apply device policies such as
          airplane mode, and to detect the hardware push-to-talk key. The app does not
          collect or send passwords, personal messages or other screen content through
          the Accessibility service. Remote screen sharing requires approval on the
          device for each session. The Accessibility service can be turned off at any
          time in Android Settings &gt; Accessibility.
        </p>
      )
    },
    {
      id: 'cookies',
      title: '6. Cookies and similar technologies',
      body: (
        <p>
          Our website uses cookies and similar technologies for essential site
          functions, performance and analytics, and to support features such as chat
          and embedded maps and videos. You can control cookies through your browser
          settings.
        </p>
      )
    },
    {
      id: 'sharing',
      title: '7. Sharing of information',
      body: (
        <>
          <p>We do not sell personal data. We share it only with:</p>
          <ul>
            <li>
              the customer&rsquo;s organization, for the services we deliver to it;
            </li>
            <li>
              service providers that host or support our systems, send email or
              messages, or provide analytics, under contract and only to the extent
              needed;
            </li>
            <li>
              authorities or advisers where required by law or to protect our rights.
            </li>
          </ul>
        </>
      )
    },
    {
      id: 'data-location',
      title: '8. Data location and transfers',
      body: (
        <p>
          Our cloud services are hosted with third-party infrastructure providers,
          including in India. If data is transferred outside India, we use appropriate
          safeguards as required by applicable law.
        </p>
      )
    },
    {
      id: 'retention',
      title: '9. Retention',
      body: (
        <p>
          We keep personal data only as long as needed for the purposes described
          above, for the term of the customer&rsquo;s agreement, or as required by law,
          which is generally as long as the customer&rsquo;s agreement is in force and as
          required by law. After that we delete or anonymise it.
        </p>
      )
    },
    {
      id: 'security',
      title: '10. Security',
      body: (
        <p>
          We use measures such as encrypted connections, role-based access controls,
          authentication and activity logging. No system is completely secure, and
          we cannot guarantee absolute security.
        </p>
      )
    },
    {
      id: 'your-rights',
      title: '11. Your rights',
      body: (
        <p>
          Under applicable Indian data protection law, including the Digital Personal
          Data Protection Act, 2023, you may request access to your personal data,
          correction or erasure, and may withdraw consent where processing is based
          on consent. To exercise these rights, contact us using the details below.
          For data held for a customer, we may refer your request to that customer.
        </p>
      )
    },
    {
      id: 'children',
      title: '12. Children',
      body: (
        <p>
          Our website and services are intended for businesses and are not directed
          at children.
        </p>
      )
    },
    {
      id: 'third-party-links',
      title: '13. Third-party links',
      body: (
        <p>
          Our website links to third-party sites such as social media pages. We are
          not responsible for their privacy practices.
        </p>
      )
    },
    {
      id: 'changes',
      title: '14. Changes to this policy',
      body: (
        <p>
          We may update this policy from time to time. The latest version will
          always be on this page with its date.
        </p>
      )
    },
    {
      id: 'contact',
      title: '15. Contact and grievances',
      body: (
        <address className="legal-contact">
          <strong>Grievance Officer: P. Amarnath Paramasivam, Managing Director</strong>
          <span>
            Email:{' '}
            <a href="mailto:softwaresupport@atplgroup.com">softwaresupport@atplgroup.com</a>
            {' | '}
            <a href="mailto:sales@atplgroup.com">sales@atplgroup.com</a>
            {' | '}
            <a href="mailto:support@atplgroup.com">support@atplgroup.com</a>
          </span>
          <span>
            Sales (Chennai): <a href="tel:+9173056 35993">+91 73056 35993</a>
            {' | '}
            Software: <a href="tel:+917904748478">+91 79047 48478</a>
          </span>
        </address>
      )
    }
  ];

  return (
    <LegalLayout
      title="Privacy Policy"
      metaTitle="Privacy Policy | ATPL Group"
      description="How Archery Technocrats Private Limited collects, uses and protects personal information across atplgroup.com, software products, hardware sales, AMC services, and Perfect Edge MDM."
      path="/privacy"
      intro="Archery Technocrats Private Limited (“ATPL”, “we”, “us”, “our”) respects your privacy. This policy explains what personal data we collect through our website (https://atplgroup.com), our software products and services, our hardware sales and annual maintenance services, and our mobile device management service (Perfect Edge MDM), and how we use and protect it."
      updated="2 November 2026"
      sections={sections}
      related={{ to: '/terms', label: 'Terms & Conditions' }}
    />
  );
};
