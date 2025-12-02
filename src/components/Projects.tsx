import React from 'react';

const projects = [
  {
    title: 'Project One',
    description: 'Description of project one.',
    link: 'https://example.com/project-one',
  },
  {
    title: 'Project Two',
    description: 'Description of project two.',
    link: 'https://example.com/project-two',
  },
  {
    title: 'Project Three',
    description: 'Description of project three.',
    link: 'https://example.com/project-three',
  },
];

const Projects: React.FC = () => {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="projects-list">
        {projects.map((project, index) => (
          <div key={index} className="project-item">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer">View Project</a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;