import React from "react";
import './about.css';

const About = () => {
  return (
    <div className="about-container">
      <h1>About This App</h1>
      <p className="intro">
        <strong>TaskMaster</strong> is a simple yet powerful Todo List App designed to
        help you stay organized, manage daily goals, and boost productivity.
        Built using <strong>React.js</strong>, it focuses on performance, clean UI, and
        responsive design.
      </p>

      <section className="features">
        <h2>✨ Key Features</h2>
        <ul>
          <li>Add, edit, and delete tasks in real-time.</li>
          <li>Mark completed tasks and track your progress.</li>
          <li>Automatically saves your list using LocalStorage.</li>
          <li>Responsive layout that works across devices.</li>
        </ul>
      </section>

      <section className="tech-stack">
        <h2>🧩 Tech Stack</h2>
        <ul>
          <li>React.js (Functional Components + Hooks)</li>
          <li>CSS3 (Flexbox, Responsive Design)</li>
          <li>JavaScript (ES6+)</li>
          <li>LocalStorage API</li>
        </ul>
      </section>

      <section className="about-dev">
        <h2>👨‍💻 About the Developer</h2>
        <p>
          Developed by <strong>Subhajit Dutta</strong> — a passionate Web Developer and
          aspiring Tech Industrialist focused on combining full-stack development,
          data analytics, and robotics into innovative projects.
        </p>
        <p>
          🌐 <a href="https://github.com/Subhaji-Dutta" target="_blank" rel="noreferrer">
            GitHub Profile
          </a>
        </p>
      </section>

      <footer>
        <p>Version 1.0.0 • Last Updated: October 2025</p>
      </footer>
    </div>
  );
};

export default About;
