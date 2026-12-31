import React from 'react';
import { useApp } from '../context/AppContext';
import LegalLayout, { LegalContact } from '../components/layout/LegalLayout';

export const TermsView = () => {
  const { setCurrentView } = useApp();

  const sections = [
    {
      id: 'acceptance',
      title: 'Acceptance of these terms',
      body: (
        <p>
          By using atplgroup.com you agree to these terms. If you do not agree,
          please do not use the website. These terms cover the website only. Sales
          of products, services and software are governed by a separate quotation,
          purchase order or agreement.
        </p>
      )
    },
    {
      id: 'website-information',
      title: 'Website information',
      body: (
        <p>
          The site describes our hardware, software and services for general
          information. Specifications, images, availability and features may
          change without notice, and may differ from what the manufacturer
          publishes. Nothing on the site is an offer to sell. Please confirm
          details with us before you rely on them.
        </p>
      )
    },
    {
      id: 'enquiries-and-quotations',
      title: 'Enquiries and quotations',
      body: (
        <ul>
          <li>Sending an enquiry does not create a contract.</li>
          <li>
            A quotation is binding only when it is issued in writing by ATPL and
            accepted by you within its validity period.
          </li>
          <li>Prices exclude applicable taxes unless the quotation says otherwise.</li>
        </ul>
      )
    },
    {
      id: 'partners-and-trademarks',
      title: 'Partners and trademarks',
      body: (
        <p>
          Honeywell, Brady, Zebra, TSC Printronix, Datalogic, Newland, Unitech,
          Nilfisk and other product and company names shown on the site belong to
          their owners. We use them only to identify the products we supply and
          the partnerships we hold. Their appearance here does not mean that the
          owner endorses this website.
        </p>
      )
    },
    {
      id: 'software-portals',
      title: 'Software portals and accounts',
      body: (
        <p>
          Access to our software portals, such as PerfectEdge MDM, Perfect Labeler
          and Perfect Flow 360, is governed by your agreement with ATPL. You are
          responsible for keeping your login details confidential and for activity
          under your account. Tell us promptly if you suspect unauthorised use.
        </p>
      )
    },
    {
      id: 'intellectual-property',
      title: 'Intellectual property',
      body: (
        <p>
          The text, graphics, logos, software and design on this site belong to
          ATPL or its licensors and are protected by law. You may view and print
          pages for your own business use. You may not copy, modify, distribute or
          reuse our content or software without written permission.
        </p>
      )
    },
    {
      id: 'acceptable-use',
      title: 'Acceptable use',
      body: (
        <>
          <p>When using the site, you agree not to:</p>
          <ul>
            <li>Break the law or infringe anyone&apos;s rights.</li>
            <li>Try to gain unauthorised access to our systems or data.</li>
            <li>Introduce malware or interfere with how the site works.</li>
            <li>
              Use automated tools to scrape the site in a way that burdens it.
            </li>
            <li>Submit false or misleading information through our forms.</li>
          </ul>
        </>
      )
    },
    {
      id: 'third-party-links',
      title: 'Links to other sites',
      body: (
        <p>
          We link to sites we do not control. We are not responsible for their
          content or practices.
        </p>
      )
    },
    {
      id: 'disclaimer',
      title: 'Disclaimer',
      body: (
        <p>
          We work to keep the site accurate and available, but it is provided &ldquo;as
          is&rdquo;. We do not promise that it will be error-free, uninterrupted or
          free of harmful components.
        </p>
      )
    },
    {
      id: 'liability',
      title: 'Limitation of liability',
      body: (
        <p>
          To the extent the law allows, ATPL is not liable for indirect or
          consequential loss, or loss of profit or data, arising from your use of
          this website. Nothing in these terms limits liability that cannot be
          limited by law.
        </p>
      )
    },
    {
      id: 'governing-law',
      title: 'Governing law',
      body: (
        <p>
          These terms are governed by the laws of India. Courts in Chennai, Tamil
          Nadu have exclusive jurisdiction over disputes about the website, subject
          to any different arrangement in a signed agreement.
        </p>
      )
    },
    {
      id: 'changes',
      title: 'Changes to these terms',
      body: (
        <p>
          We may update these terms from time to time. The version on this page,
          with the date above, is the one that applies. Our{' '}
          <a
            href="/privacy"
            onClick={(e) => {
              e.preventDefault();
              setCurrentView('privacy');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Privacy Policy
          </a>{' '}
          explains how we handle personal information.
        </p>
      )
    },
    {
      id: 'contact',
      title: 'Contact us',
      body: (
        <>
          <p>Questions about these terms? Write to us:</p>
          <LegalContact subject="Terms enquiry" />
        </>
      )
    }
  ];

  return (
    <LegalLayout
      title="Terms & Conditions"
      metaTitle="Terms & Conditions | ATPL Group"
      description="Terms for using atplgroup.com, the website of Archery Technocrats Private Limited."
      path="/terms"
      intro="The rules for using our website, in plain language."
      updated="31 December 2026"
      sections={sections}
      related={{ to: '/privacy', label: 'Privacy Policy' }}
    />
  );
};
