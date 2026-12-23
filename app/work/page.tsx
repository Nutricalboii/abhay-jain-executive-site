import type { Metadata } from 'next';
import { ExternalLink } from 'lucide-react';
import { SiteChrome } from '../components/site-chrome';
import { publications } from '../source-data';

export const metadata: Metadata = {
  title: 'Selected Work — Abhay Jain',
  description: 'Selected research, technical papers, and patent records by Abhay Jain.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <SiteChrome active="work">
      <section className="profile-page-intro wrap">
        <h1>Selected work</h1>
        <p>Research, technical writing, and patent records from consulting, Stanford, and industrial engineering.</p>
      </section>
      <section className="section section-alt profile-list-section">
        <div className="wrap">
          <div className="work-list">
            {publications.map((work) => (
              <article className="work-item" key={work.title}>
                <div className="work-info">
                  <span className="work-title">{work.title}</span>
                  <p className="work-detail">{work.detail}</p>
                </div>
                <span className="work-context">{work.source}</span>
                <span className="work-view">
                  <a href={work.href} target="_blank" rel="noopener noreferrer" aria-label={`View ${work.title}`}>
                    View <ExternalLink className="external-link-icon" size={15} aria-hidden="true" />
                  </a>
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
