import type { Metadata } from 'next';
import { ExternalLink } from 'lucide-react';
import { SiteChrome } from '../components/site-chrome';
import { sourceCopy } from '../source-data';

export const metadata: Metadata = {
  title: 'Contact Abhay Jain',
  description: 'Contact Abhay Jain on LinkedIn about leadership, advisory, or business conversations.',
  alternates: { canonical: '/contact-me' },
};

export default function ContactMePage() {
  return (
    <SiteChrome active="contact">
      <section className="contact-page contact-page-copy-only wrap">
        <div className="contact-page-copy">
          <h1>Contact</h1>
          <p>{sourceCopy.contactLead}</p>
          <a className="btn btn-dark" href="https://www.linkedin.com/in/abhay-jain-10/" target="_blank" rel="noopener noreferrer">
            Connect on LinkedIn <ExternalLink className="external-link-icon" size={15} aria-hidden="true" />
          </a>
        </div>
      </section>
    </SiteChrome>
  );
}
