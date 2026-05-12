import { useState } from 'react';

function ResumeEntryCard({ entry }) {
  const [expanded, setExpanded] = useState(false);

  const shownDetails = expanded ? entry.details : entry.details.slice(0, 2);

  return (
    <article className="card resume-entry-card interactive-card">
      <div className="resume-card-heading">
        <span className="resume-icon" aria-hidden="true">{entry.icon}</span>
        <div>
          <h3>{entry.category}</h3>
          <p className="resume-summary">{entry.summary}</p>
        </div>
      </div>

      <ul className="clean-list">
        {shownDetails.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>

      {entry.details.length > 2 && (
        <button
          type="button"
          className="card-button"
          onClick={() => setExpanded((currentValue) => !currentValue)}
        >
          {expanded ? 'Show Less' : 'Show More'}
        </button>
      )}
    </article>
  );
}

function Resume({ overview, keyStrengths, entries }) {
  return (
    <section id="resume" className="section-shell">
      <section className="resume-highlights card-grid">
        <article className="card highlight-card">
          <div className="card-topline">
            <span className="card-badge">Overview</span>
          </div>
          <h2>Resume</h2>
          <p>{overview}</p>
        </article>

        <article className="card highlight-card">
          <div className="card-topline">
            <span className="card-badge">Key Strengths</span>
          </div>
          <h3>What I bring</h3>
          <ul className="clean-list">
            {keyStrengths.map((strength) => (
              <li key={strength}>{strength}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="resume-card-grid card-grid">
        {entries.map((entry) => (
          <ResumeEntryCard key={entry.category} entry={entry} />
        ))}
      </section>
    </section>
  );
}

export default Resume;
