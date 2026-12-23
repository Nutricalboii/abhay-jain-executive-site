import type { Metadata } from 'next';
import Image from 'next/image';
import { SiteChrome } from '../components/site-chrome';
import { awards, education, sourceCopy } from '../source-data';

export const metadata: Metadata = {
  title: 'About Abhay Jain',
  description: 'Education, recognition, and background of Abhay Jain, Senior Director of the Power & Analog Business Division at Renesas Electronics.',
  alternates: { canonical: '/about-me' },
};

export default function AboutPage() {
  return (
    <SiteChrome active="about">
      <section className="about-hero wrap">
        <div className="about-hero-copy">
          <h1 className="about-h1">About Abhay</h1>
          <p className="about-current-role">Senior Director, Power &amp; Analog Business Division<br />Renesas Electronics</p>
          <p className="about-origin">{sourceCopy.aboutLead}</p>
          <p className="about-origin">{sourceCopy.aboutBackground}</p>
          <p className="about-origin">{sourceCopy.aboutInterests}</p>
        </div>
        <figure className="about-portrait">
          <Image
            src="/Abhay_Jain_profile_pic.jpg"
            alt="Abhay Jain"
            width={400}
            height={400}
            className="about-portrait-img"
            sizes="(max-width: 640px) 82vw, (max-width: 960px) 36vw, 440px"
            priority
          />
        </figure>
      </section>

      <section className="section section-alt">
        <div className="wrap about-section-wrap">
          <h2 className="about-section-title">Education</h2>
          <div className="edu-list">
            {education.map((item) => (
              <article className="edu-item" key={item.school}>
                <div className="edu-period">{item.period}</div>
                <div className="edu-content">
                  <div className="edu-marks" aria-label={`${item.school} logos`}>
                    {item.logos.map((mark) => (
                      <span className="edu-logo-box" key={mark.logo}>
                        <Image src={mark.logo} alt={mark.alt} width={112} height={56} className="edu-logo" />
                      </span>
                    ))}
                  </div>
                  <div>
                    <h3 className="edu-school">{item.school}</h3>
                    <p className="edu-prog">{item.degree}</p>
                    {item.detail ? <p className="edu-prog">{item.detail}</p> : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap about-section-wrap">
          <h2 className="about-section-title">Recognition</h2>
          <div className="recognition-list">
            {awards.map((item) => (
              <article className="recognition-item" key={item.title}>
                <h3>{item.title}</h3>
                <div className="recognition-meta"><span>{item.kind}</span><time>{item.year}</time></div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
