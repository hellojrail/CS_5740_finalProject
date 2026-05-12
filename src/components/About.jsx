import { useState } from 'react';

function About({ data }) {
  const [showFullBio, setShowFullBio] = useState(false);

  const visibleParagraphs = showFullBio ? data.paragraphs : data.paragraphs.slice(0, 2);

  return (
    <section id="about" className="section-shell">
      <section className="section-header-card">
        <h2>About Me</h2>
        <p>{data.subtitle}</p>
      </section>

      <section className="card-grid about-card-grid">
        <article className="card about-main-card">
          <div className="card-topline">
            <span className="card-badge">Biography</span>
          </div>

          {visibleParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          <button
            type="button"
            className="card-button"
            onClick={() => setShowFullBio((currentValue) => !currentValue)}
          >
            {showFullBio ? 'Show Less' : 'Read More'}
          </button>
        </article>

        <article className="card info-card accent-card">
          <div className="card-topline">
            <span className="card-badge">Career Focus</span>
          </div>
          <p>{data.careerFocus}</p>
        </article>

        <article className="card info-card">
          <div className="card-topline">
            <span className="card-badge">Highlights</span>
          </div>
          <ul className="clean-list">
            {data.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </article>

        <article className="card info-card">
          <div className="card-topline">
            <span className="card-badge">Professional Links</span>
          </div>
          <ul className="clean-list">
            {data.links.map((link) => (
              <li key={link.url}>
                <a href={link.url} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </section>
  );
}

export default About;
