import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Project from './Project';
import './App.css';

export default function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project/:id" element={<Project />} />
        </Routes>
      </div>
    </Router>
  );
}
