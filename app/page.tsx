import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SiteChrome } from './components/site-chrome';
import { publications, workExperience, focusAreas, education, sourceCopy } from './source-data';

export const metadata: Metadata = {
  title: 'Abhay Jain — Senior Director, Power & Analog at Renesas',
  description: 'Abhay Jain leads Renesas Electronics’ Power & Analog business in India, with experience across semiconductors, consulting, energy, and industrial engineering.',
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <SiteChrome active="home">
      <section id="top" className="hero-shell">
        <div className="hero wrap">
          <div className="hero-copy">
            <h1 className="hero-name">Abhay Jain</h1>
            <p className="hero-role">Senior Director, Power &amp; Analog Business Division · Renesas Electronics</p>
            <p className="hero-statement">{sourceCopy.homeLead}</p>
            <div className="hero-actions">
              <Link className="btn btn-dark" href="/contact-me">Contact</Link>
              <Link className="home-text-link" href="/experience">View experience</Link>
            </div>
          </div>
          <div className="hero-visual">
            <figure className="portrait-wrap">
              <Image
                src="/Abhay_Jain_profile_pic.jpg"
                alt="Abhay Jain"
                width={400}
                height={400}
                className="portrait-img"
                sizes="(max-width: 700px) 78vw, (max-width: 960px) 38vw, 380px"
                priority
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="brand-ribbon" aria-label="Selected affiliations">
        <div className="wrap brand-ribbon-inner">
          {['Renesas Electronics', 'McKinsey & Company', 'Mitsubishi Heavy Industries', 'Stanford University', 'IIT Kanpur'].map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
      </section>

      <section className="home-focus section">
        <div className="wrap home-focus-grid">
          <div>
            <h2>Current focus</h2>
            <Link href="/focus">Explore current work</Link>
          </div>
          <div>
            {focusAreas.map((area) => (
              <article className="home-focus-item" key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-index">
        <div className="wrap">
          <div className="brief-columns">
            <section><h2>Experience</h2>
              {workExperience.slice(0, 3).map(job => <div className="brief-entry brief-employer" key={job.company}>{job.logo && <span className="home-logo"><Image src={job.logo} alt="" width={90} height={48} /></span>}<div><h3>{job.company}</h3><p>{job.role}</p></div></div>)}
              <Link href="/experience">Full experience</Link>
            </section>
            <section><h2>Research and patents</h2>
              {[publications[1], publications[4]].map(item => <div className="brief-entry" key={item.title}><h3>{item.title}</h3><p>{item.source}</p></div>)}
              <Link href="/work">All selected work</Link>
            </section>
          </div>
        </div>
      </section>

      <section className="home-education section">
        <div className="wrap home-focus-grid">
          <div><h2>Education</h2><Link href="/about-me">Education and recognition</Link></div>
          <div>{education.map(item => <article className="home-focus-item home-school" key={item.school}><span className="home-logo"><Image src={item.logos[0].logo} alt="" width={90} height={48} /></span><div><h3>{item.school}</h3><p>{item.degree}</p></div></article>)}</div>
        </div>
      </section>

      <section id="kalam-photo" className="home-kalam" aria-label="Abhay Jain with Dr. A.P.J. Abdul Kalam">
        <div className="home-kalam-inner wrap">
          <figure className="home-kalam-figure">
            <Image
              src="/abhay-kalam-clean.webp"
              alt="Abhay Jain seated beside Dr. A.P.J. Abdul Kalam at an event."
              width={1751}
              height={898}
              sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1168px) calc(100vw - 48px), 1120px"
              className="home-kalam-image"
            />
            <figcaption>At IIT Kanpur: Abhay Jain with Dr. A.P.J. Abdul Kalam.</figcaption>
          </figure>
        </div>
      </section>
    </SiteChrome>
  );
}
