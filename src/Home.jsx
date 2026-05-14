import { Link } from 'react-router-dom';
import './Home.css';

const projects = [
  {
    id: 1,
    name: 'Library Management System',
    description: 'A web application for managing library resources, including book inventory, member management, and borrowing/returning functionality.',
  },
  {
    id: 2,
    name: 'Client Management System',
    description: "An application to store client information on a shared database, with a login system for employees.",
  },
  {
    id: 3,
    name: 'CRUD Application',
    description: 'A simple CRUD app for managing a list of clients.',
  },
  {
    id: 4,
    name: 'Authentication System',
    description: 'A secure authentication system with user registration and login functionality.',
  },
  {
    id: 5,
    name: 'MRC (Customer Registration Form)',
    description: 'A simulated registration form that returns user data to demonstrate secure data acquisition.',
  }
];

const languages = ['PHP', 'HTML', 'CSS', 'JavaScript'];

export default function Home() {
  return (
    <div className="home">
      <header className="hero">
        <div className="hero-content">
          <h1>Cody Coradduzza's Portfolio</h1>
          <p>IT student, passionate about web development and programming. This portfolio was made to showcase projects made for school.</p>
        </div>
        <a href="https://github.com/coradduzza-cody" target="_blank" rel="noopener noreferrer" className="github-link">
            View GitHub Profile
        </a>
      </header>

      <section className="projects">
        <h2>Projects</h2>
        <div className="grid">
          {projects.map((project) => (
            <article className="card" key={project.id}>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <Link to={`/project/${project.id}`} className="card-link">
                View Details
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="skills">
        <h2>Languages Known</h2>
        <div className="languages">
          {languages.map((language) => (
            <span className="language" key={language}>
              {language}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
