import type { Metadata } from 'next';
import Image from 'next/image';
import { SiteChrome } from '../components/site-chrome';
import { workExperience } from '../source-data';

export const metadata: Metadata = {
  title: 'Experience — Abhay Jain',
  description: 'Executive leadership, management consulting, and industrial engineering experience of Abhay Jain.',
  alternates: { canonical: '/experience' },
};

export default function ExperiencePage() {
  return (
    <SiteChrome active="experience">
      <section className="profile-page-intro wrap">
        <h1>Experience</h1>
        <p>From compressor and turbine engineering in Japan, through consulting and energy work, to semiconductor leadership in India.</p>
      </section>
      <section className="section section-alt profile-list-section">
        <div className="wrap about-section-wrap">
          <div className="career-list">
            {workExperience.map((item) => (
              <article className={`career-item${item.current ? ' career-item-current' : ''}`} key={item.company}>
                <div className="career-period">{item.period}</div>
                <div className="career-content">
                  <div className="career-heading">
                    {item.logoLink && item.logo ? (
                      <a className="renesas-logo-link company-mark-box" href={item.logoLink} target="_blank" rel="noopener noreferrer" aria-label="Renesas Electronics website">
                        <Image src={item.logo} alt="" width={96} height={44} />
                      </a>
                    ) : item.logo ? (
                      <span className="company-mark-box career-logo-box">
                        <Image src={item.logo} alt={item.alt ?? `${item.company} logo`} width={96} height={52} className="career-logo" />
                      </span>
                    ) : null}
                    <div>
                      <h2 className="career-co">{item.company}</h2>
                      <p className="career-role">{item.role}</p>
                    </div>
                  </div>
                  {item.bullets?.length ? (
                    <ul className="career-detail career-bullets">
                      {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                    </ul>
                  ) : <p className="career-detail">{item.detail}</p>}
                  {item.brands ? (
                    <ul className="brand-strip brand-strip-about" aria-label="Organizations during Stanford">
                      {item.brands.map((brand) => (
                        <li className="brand-strip-item" key={brand.name}>
                          <span className="brand-strip-logo"><Image src={brand.logo} alt={brand.alt} width={92} height={48} /></span>
                          <span className="brand-strip-copy">
                            <span className="brand-name">{brand.name}</span>
                            <span className="brand-role">{brand.role}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
