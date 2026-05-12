function Skills({ skills, technicalStrengths, professionalStrengths }) {
  return (
    <section id="skills">
      <article>
        <h2>Marketable Skills and Abilities</h2>
        <ul className="skills-list">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </article>

      <section className="info-grid">
        <article className="info-card">
          <h3>Technical Strengths</h3>
          <ul className="clean-list">
            {technicalStrengths.map((strength) => (
              <li key={strength}>{strength}</li>
            ))}
          </ul>
        </article>

        <article className="info-card">
          <h3>Professional Strengths</h3>
          <ul className="clean-list">
            {professionalStrengths.map((strength) => (
              <li key={strength}>{strength}</li>
            ))}
          </ul>
        </article>
      </section>
    </section>
  );
}

export default Skills;
