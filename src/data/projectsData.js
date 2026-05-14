import LibraryReadme from './Library-README.md?raw';
import LibraryTechnical from './Library-TECHNICAL_REPORT.md?raw';
import ClientsReadme from './Clients-README.md?raw';
import ClientsTechnical from './Clients-TECHNICAL_REPORT.md?raw';
import CrudReadme from './CRUD-README.md?raw';
import CrudTechnical from './CRUD-TECHNICAL_REPORT.md?raw';
import AuthReadme from './Auth-README.md?raw';
import AuthTechnical from './Auth-TECHNICAL_REPORT.md?raw';
import MrcReadme from './MRC-README.md?raw';

export const projectsData = [
  {
    id: 1,
    name: 'Library Management System',
    description: 'A web application for managing library resources, including book inventory, member management, and borrowing/returning functionality.',
    gitHubLink: 'https://github.com/teachermarchesan/ps-coradduzza-cody/Library',
    readme: LibraryReadme,
    technicalReport: LibraryTechnical
  },
  {
    id: 2,
    name: 'Client Management System',
    description: "An application to store client information on a shared database, with a login system for employees.",
    gitHubLink: 'https://github.com/teachermarchesan/ps-coradduzza-cody/Clients',
    readme: ClientsReadme,
    technicalReport: ClientsTechnical
  },
  {
    id: 3,
    name: 'CRUD Application',
    description: 'A simple CRUD app for managing a list of clients.',
    gitHubLink: 'https://github.com/teachermarchesan/ps-coradduzza-cody/CRUD',
    readme: CrudReadme,
    technicalReport: CrudTechnical
  },
  {
    id: 4,
    name: 'Authentication System',
    description: 'A secure authentication system with user registration and login functionality.',
    gitHubLink: 'https://github.com/teachermarchesan/ps-coradduzza-cody/Auth',
    readme: AuthReadme,
    technicalReport: AuthTechnical
  },
  {
    id: 5,
    name: 'MRC (Customer Registration Form)',
    description: 'A registration form demonstrating secure data collection and validation.',
    gitHubLink: 'https://github.com/teachermarchesan/ps-coradduzza-cody/MRC',
    readme: MrcReadme,
    technicalReport: `# Technical Report - Coming Soon\n\nThe technical report for this project will be available soon.`
  }
];
