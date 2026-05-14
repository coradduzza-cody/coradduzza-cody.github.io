import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { projectsData } from './data/projectsData';
import './Project.css';

export default function Project() {
  const { id } = useParams();
  const project = projectsData.find((p) => p.id === parseInt(id));

  if (!project) {
    return (
      <div className="project-container">
        <Link to="/" className="back-link">← Back to Portfolio</Link>
        <div className="not-found">
          <h1>Project not found</h1>
          <p>Sorry, we couldn't find the project you're looking for.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="project-container">
      <Link to="/" className="back-link">← Back to Portfolio</Link>
      
      <header className="project-header">
        <h1>{project.name}</h1>
        {project.gitHubLink && (
          <a href={project.gitHubLink} target="_blank" rel="noopener noreferrer" className="github-link">
            View on GitHub
          </a>
        )}
      </header>

      <div className="project-content">
        <section className="readme-section">
          <h2>README</h2>
          <div className="markdown-content">
            <ReactMarkdown>{project.readme}</ReactMarkdown>
          </div>
        </section>

        <section className="technical-report-section">
          <h2>Technical Report</h2>
          <div className="markdown-content">
            <ReactMarkdown>{project.technicalReport}</ReactMarkdown>
          </div>
        </section>
      </div>
    </div>
  );
}
