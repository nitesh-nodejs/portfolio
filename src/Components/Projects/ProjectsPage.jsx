import React from "react";
import "./ProjectsPage.css";

const projects = [
  {
    id: 1,
    title: "E-Commerce Website",
    description:
      "A full-stack e-commerce platform with cart, payment integration, and admin dashboard.",
    image: "https://via.placeholder.com/400x250",
    github: "https://github.com/yourusername/project1",
    demo: "https://yourprojectdemo.com",
  },
  {
    id: 2,
    title: "Task Management App",
    description:
      "A productivity app that allows users to manage tasks with authentication and real-time updates.",
    image: "https://via.placeholder.com/400x250",
    github: "https://github.com/yourusername/project2",
    demo: "https://yourprojectdemo.com",
  },
  {
    id: 3,
    title: "Portfolio Website",
    description:
      "Personal portfolio website showcasing projects, skills, and contact form.",
    image: "https://via.placeholder.com/400x250",
    github: "https://github.com/yourusername/project3",
    demo: "https://yourprojectdemo.com",
  },
  {
    id: 4,
    title: "Advance Calculator",
    description:
      "Personal portfolio website showcasing projects, skills, and contact form.",
    image: "https://via.placeholder.com/400x250",
    github: "https://github.com/yourusername/project3",
    demo: "file:///E:/javaScript/calculator/calculate.html",
  },
  {
    id: 5,
    title: "My Drive",
    description:
      "My drive Full-Stack drive platform, Where you can upload, delete, rename your files, and contact form.",
    image: "https://via.placeholder.com/400x250",
    github: "https://github.com/yourusername/project3",
    demo: "https://yourprojectdemo.com",
  },
];

const ProjectsPage = () => {
  return (
    <div className="projects-container">
      <h1 className="projects-title mirror-text">My Projects</h1>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <img
              src={project.image}
              alt={project.title}
              className="project-image"
            />
            <div className="project-content">
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <div className="project-buttons">
                <a href={project.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href={project.demo} target="_blank" rel="noreferrer">
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;