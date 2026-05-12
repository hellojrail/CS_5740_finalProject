import { useEffect, useState } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

function ProjectCard({ project }) {
  const [liked, setLiked] = useState(false);
  const imageSource = project.image?.startsWith('http')
    ? project.image
    : `${API_BASE_URL}${project.image}`;

  return (
    <article className="card project-card interactive-card">
      <img src={imageSource} alt={project.title} className="project-image" />

      <div className="project-card-body">
        <div className="project-header stacked-project-header">
          <span className="card-badge">{project.category}</span>
          <h3>{project.title}</h3>
        </div>

        <p>{project.description}</p>

        <ul className="tech-tag-list" aria-label={`${project.title} tools`}>
          {project.tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>

        <div className="card-actions">
          <button
            type="button"
            className={`card-button secondary-button ${liked ? 'liked' : ''}`}
            onClick={() => setLiked((currentValue) => !currentValue)}
            aria-pressed={liked}
          >
            {liked ? 'Liked' : 'Like'}
          </button>
        </div>
      </div>
    </article>
  );
}

function Projects({ intro }) {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState('Loading projects from MongoDB through the Express backend...');

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/projects`);

        if (!response.ok) {
          throw new Error('Unable to load projects.');
        }

        const projectData = await response.json();
        setProjects(projectData);
        setStatus('');
      } catch (error) {
        setStatus('Start the Express server with node server.js and confirm MongoDB is connected to load project data.');
      }
    };

    loadProjects();
  }, []);

  return (
    <section id="projects" className="section-shell">
      <article className="section-header-card">
        <h2>Projects</h2>
        <p>{intro}</p>
      </article>

      {status && <p className="api-status-message">{status}</p>}

      <section className="projects-grid card-grid">
        {projects.map((project) => (
          <ProjectCard key={project._id || project.title} project={project} />
        ))}
      </section>
    </section>
  );
}

export default Projects;
