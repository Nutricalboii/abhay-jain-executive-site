import type { Metadata } from 'next';
import Image from 'next/image';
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
        <figure className="contact-kalam-figure">
          <Image
            src="/abhay-kalam-clean.webp"
            alt="Abhay Jain seated beside Dr. A.P.J. Abdul Kalam at an event."
            width={1751}
            height={898}
            loading="eager"
            sizes="(max-width: 700px) calc(100vw - 48px), 520px"
            className="contact-kalam-image"
          />
          <figcaption>At IIT Kanpur: Abhay Jain with Dr. A.P.J. Abdul Kalam.</figcaption>
        </figure>
      </section>
    </SiteChrome>
  );
}
