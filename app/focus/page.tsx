import type { Metadata } from 'next';
import { SiteChrome } from '../components/site-chrome';
import { focusAreas, focusMarkets, focusProducts } from '../source-data';

export const metadata: Metadata = {
  title: 'Focus — Abhay Jain',
  description: 'Current business and operating focus for Abhay Jain at Renesas Electronics in India.',
  alternates: { canonical: '/focus' },
};

export default function FocusPage() {
  return (
    <SiteChrome active="focus">
      <section className="profile-page-intro wrap">
        <h1>Focus</h1>
        <p>Leading Power &amp; Analog for India through locally relevant products, semiconductor strategy, and partnerships.</p>
      </section>
      <section className="section section-alt profile-list-section">
        <div className="wrap profile-list">
          {focusAreas.map((area) => (
            <article className="focus-page-item" key={area.title}>
              <h2>{area.title}</h2>
              <p>{area.detail}</p>
            </article>
          ))}
          <div className="focus-scope-grid" aria-label="Products and markets">
            <section className="focus-scope-card">
              <h2>Products</h2>
              <ul>{focusProducts.map((product) => <li key={product}>{product}</li>)}</ul>
            </section>
            <section className="focus-scope-card">
              <h2>Markets</h2>
              <ul>{focusMarkets.map((market) => <li key={market}>{market}</li>)}</ul>
            </section>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
