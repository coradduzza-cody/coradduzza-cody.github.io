const projects = [
  {
    id: 1,
    name: 'Library Management System',
    description: 'A web application for managing library resources, including book inventory, member management, and borrowing/returning functionality.',
    gitHubLink: 'https://github.com/teachermarchesan/ps-coradduzza-cody/Library',
    readmeUrl: './data/Library-README.md',
    technicalReportUrl: './data/Library-TECHNICAL_REPORT.md'
  },
  {
    id: 2,
    name: 'Client Management System',
    description: 'An application to store client information on a shared database, with a login system for employees.',
    gitHubLink: 'https://github.com/teachermarchesan/ps-coradduzza-cody/Clients',
    readmeUrl: './data/Clients-README.md',
    technicalReportUrl: './data/Clients-TECHNICAL_REPORT.md'
  },
  {
    id: 3,
    name: 'CRUD Application',
    description: 'A simple CRUD app for managing a list of clients.',
    gitHubLink: 'https://github.com/teachermarchesan/ps-coradduzza-cody/CRUD',
    readmeUrl: './data/CRUD-README.md',
    technicalReportUrl: './data/CRUD-TECHNICAL_REPORT.md'
  },
  {
    id: 4,
    name: 'Authentication System',
    description: 'A secure authentication system with user registration and login functionality.',
    gitHubLink: 'https://github.com/teachermarchesan/ps-coradduzza-cody/Auth',
    readmeUrl: './data/Auth-README.md',
    technicalReportUrl: './data/Auth-TECHNICAL_REPORT.md'
  },
  {
    id: 5,
    name: 'MRC (Customer Registration Form)',
    description: 'A registration form demonstrating secure data collection and validation.',
    gitHubLink: 'https://github.com/teachermarchesan/ps-coradduzza-cody/MRC',
    readmeUrl: './data/MRC-README.md',
    technicalReportUrl: './data/MRC-TECHNICAL_REPORT.md'
  }
];

const languages = ['PHP', 'HTML', 'CSS', 'JavaScript'];
const app = document.getElementById('app');

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderInlineMarkdown(text) {
  return text
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
}

function markdownToHtml(markdown) {
  const lines = markdown.split('\n');
  const html = [];
  let inCodeBlock = false;
  let codeLines = [];
  let listType = null;

  function closeList() {
    if (!listType) return;
    html.push(listType === 'ol' ? '</ol>' : '</ul>');
    listType = null;
  }

  function flushCodeBlock() {
    if (!inCodeBlock) return;
    html.push('<pre><code>' + escapeHtml(codeLines.join('\n')) + '</code></pre>');
    codeLines = [];
    inCodeBlock = false;
  }

  for (let rawLine of lines) {
    const line = rawLine.replace(/\r$/, '');

    if (line.startsWith('```')) {
      if (inCodeBlock) {
        flushCodeBlock();
      } else {
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      continue;
    }

    if (line.trim() === '') {
      closeList();
      continue;
    }

    const headingMatch = line.match(/^(#{1,6})\s+(.*)$/);
    if (headingMatch) {
      closeList();
      const level = headingMatch[1].length;
      html.push(`<h${level}>${renderInlineMarkdown(escapeHtml(headingMatch[2]))}</h${level}>`);
      continue;
    }

    const blockquoteMatch = line.match(/^>\s?(.*)$/);
    if (blockquoteMatch) {
      closeList();
      html.push(`<blockquote>${renderInlineMarkdown(escapeHtml(blockquoteMatch[1]))}</blockquote>`);
      continue;
    }

    const orderedMatch = line.match(/^\s*\d+\.\s+(.*)$/);
    if (orderedMatch) {
      if (listType !== 'ol') {
        closeList();
        listType = 'ol';
        html.push('<ol>');
      }
      html.push(`<li>${renderInlineMarkdown(escapeHtml(orderedMatch[1]))}</li>`);
      continue;
    }

    const unorderedMatch = line.match(/^\s*[-*+]\s+(.*)$/);
    if (unorderedMatch) {
      if (listType !== 'ul') {
        closeList();
        listType = 'ul';
        html.push('<ul>');
      }
      html.push(`<li>${renderInlineMarkdown(escapeHtml(unorderedMatch[1]))}</li>`);
      continue;
    }

    const tableMatch = line.includes('|') && line.trim().startsWith('|');
    if (tableMatch) {
      closeList();
      html.push(`<p>${renderInlineMarkdown(escapeHtml(line))}</p>`);
      continue;
    }

    html.push(`<p>${renderInlineMarkdown(escapeHtml(line))}</p>`);
  }

  flushCodeBlock();
  closeList();
  return html.join('\n');
}

function renderHome() {
  document.title = "Coradduzza's Portfolio";
  app.innerHTML = `
    <div class="home">
      <header class="hero">
        <div class="hero-content">
          <h1>Cody Coradduzza's Portfolio</h1>
          <p>IT student, passionate about web development and programming. This portfolio was made to showcase projects made for school.</p>
        </div>
        <a class="github-link" href="https://github.com/coradduzza-cody" target="_blank" rel="noopener noreferrer">View GitHub Profile</a>
      </header>

      <section class="projects">
        <h2>Projects</h2>
        <div class="grid">
          ${projects
            .map(
              (project) => `
            <article class="card">
              <h3>${project.name}</h3>
              <p>${project.description}</p>
              <a class="card-link" href="#/project/${project.id}">View Details</a>
            </article>`
            )
            .join('')}
        </div>
      </section>

      <section class="skills">
        <h2>Languages Known</h2>
        <div class="languages">
          ${languages.map((language) => `<span class="language">${language}</span>`).join('')}
        </div>
      </section>
    </div>
  `;
}

function renderNotFound() {
  document.title = 'Page Not Found';
  app.innerHTML = `
    <div class="project-container">
      <a class="back-link" href="#/">← Back to Portfolio</a>
      <div class="not-found">
        <h1>Page not found</h1>
        <p>Sorry, the page you requested does not exist.</p>
      </div>
    </div>
  `;
}

async function renderProjectPage(id) {
  const project = projects.find((item) => item.id === Number(id));
  if (!project) {
    renderNotFound();
    return;
  }

  document.title = `${project.name} | Coradduzza's Portfolio`;
  app.innerHTML = `
    <div class="project-container">
      <a class="back-link" href="#/">← Back to Portfolio</a>
      <header class="project-header">
        <h1>${project.name}</h1>
        <a class="github-link" href="${project.gitHubLink}" target="_blank" rel="noopener noreferrer">View on GitHub</a>
      </header>
      <div class="project-content">
        <section class="readme-section">
          <h2>README</h2>
          <div id="project-readme" class="markdown-content">Loading...</div>
        </section>
        <section class="technical-report-section">
          <h2>Technical Report</h2>
          <div id="project-report" class="markdown-content">Loading...</div>
        </section>
      </div>
    </div>
  `;

  try {
    const readme = await fetch(project.readmeUrl).then((response) => response.text());
    document.getElementById('project-readme').innerHTML = markdownToHtml(readme);
  } catch (error) {
    document.getElementById('project-readme').innerHTML = '<p>Unable to load README content.</p>';
  }

  try {
    const report = await fetch(project.technicalReportUrl).then((response) => response.text());
    document.getElementById('project-report').innerHTML = markdownToHtml(report);
  } catch (error) {
    document.getElementById('project-report').innerHTML = '<p>Unable to load technical report content.</p>';
  }
}

function router() {
  const hash = window.location.hash.replace('#', '');
  if (!hash || hash === '/' || hash === '') {
    renderHome();
    return;
  }

  const projectMatch = hash.match(/^\/project\/(\d+)$/);
  if (projectMatch) {
    renderProjectPage(projectMatch[1]);
    return;
  }

  renderNotFound();
}

window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', router);
