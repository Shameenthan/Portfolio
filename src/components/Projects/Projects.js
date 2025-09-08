import React, { useState, useEffect, useCallback } from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCards from "./ProjectCards";
import Particle from "../Particle";
import "./Projects.css";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchGitHubProjects = useCallback(async () => {
    try {
      const response = await fetch(
        "https://api.github.com/users/Shameenthan/repos?sort=updated&per_page=8"
      );

      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
      }

      const repos = await response.json();

      const projectsData = repos.map((repo) => ({
        id: repo.id,
        title: repo.name,
        description: repo.description || "No description available",
        ghLink: repo.html_url,
        demoLink: repo.homepage || null,
        // Instead of placeholder, use a professional dev/coding background
        imgPath:
          "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop",
        topics: repo.topics || [],
      }));

      // Add the Food Festival project to the beginning of the array
      const foodFestivalProject = {
        id: "food-festival-2024",
        title: "Taste of Northern Food Festival",
        description:
          "A student-led food festival showcasing traditional Sri Lankan cuisine, organized as part of the Professional Skills Module at SLIIT Northern Uni. Featured authentic snacks and sweets like kottu roti, vada, and watalappan, attracting over 100 attendees and generating LKR 8,100 profit donated to the Student Welfare Fund.",
        ghLink: null,
        demoLink: null,
        pdfLink: "/Assets/Projects/Food Festival at SLIIT Northern Uni.pdf",
        imgPath:
          "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=400&h=250&fit=crop",
        topics: ["Event Management", "Culinary", "Community", "Leadership"],
      };

      setProjects([foodFestivalProject, ...projectsData]);
      setLoading(false);
    } catch (err) {
      console.error("Failed to fetch GitHub projects:", err);
      setError(true);
      setLoading(false);

      // Display static projects including the food festival when GitHub API fails
      const staticProjects = [
        {
          id: "food-festival-2024",
          title: "Taste of Northern Food Festival",
          description:
            "A student-led food festival showcasing traditional Sri Lankan cuisine, organized as part of the Professional Skills Module at SLIIT Northern Uni. Featured authentic snacks and sweets like kottu roti, vada, and watalappan, attracting over 100 attendees and generating LKR 8,100 profit donated to the Student Welfare Fund.",
          ghLink: null,
          demoLink: null,
          pdfLink: "/Assets/Projects/Food Festival at SLIIT Northern Uni.pdf",
          imgPath:
            "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=400&h=250&fit=crop",
          topics: ["Event Management", "Culinary", "Community", "Leadership"],
        },
        {
          id: 1,
          title: "Student Management System",
          description:
            "A comprehensive web-based student management system built with modern web technologies. Features include student registration, course management, grade tracking, and administrative dashboard.",
          ghLink:
            "https://github.com/Shameenthan/student-management-system",
          demoLink: null,
          imgPath:
            "https://images.unsplash.com/photo-1581092334607-1e7b1b1d80c2?w=400&h=250&fit=crop",
          topics: ["Web", "Management", "Education"],
        },
        {
          id: 2,
          title: "Mobile Shop Management System",
          description:
            "Complete e-commerce solution for mobile phone retail business. Includes inventory management, sales tracking, customer management, and reporting features.",
          ghLink:
            "https://github.com/Shameenthan/mobile-shop-management",
          demoLink: null,
          imgPath:
            "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=250&fit=crop",
          topics: ["E-commerce", "Management", "Retail"],
        },
        {
          id: 3,
          title: "Movie Ticket Booking App",
          description:
            "Mobile application for movie ticket booking with real-time seat selection, payment processing, and booking management.",
          ghLink:
            "https://github.com/Shameenthan/movie-ticket-booking",
          demoLink: null,
          imgPath:
            "https://images.unsplash.com/photo-1581905764498-f1b60bae3f87?w=400&h=250&fit=crop",
          topics: ["Mobile", "Booking", "Entertainment"],
        },
      ];

      setProjects(staticProjects);
    }
  }, []);

  useEffect(() => {
    fetchGitHubProjects();
  }, [fetchGitHubProjects]);

  return (
    <section>
      <Container fluid className="project-section" id="projects">
        <Particle />
        <Container>
          <h1 className="project-heading">
            My Recent <strong className="purple">Works</strong>
          </h1>
          <p style={{ color: "white" }}>
            Here are a few projects I've worked on recently from my GitHub.
          </p>

          {loading && (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3" style={{ color: "white" }}>
                Loading projects from GitHub...
              </p>
            </div>
          )}

          {error && (
            <div className="alert alert-warning">
              Note: Couldn't fetch live GitHub projects. Showing static projects
              instead.
            </div>
          )}

          <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
            {projects.map((project) => (
              <Col md={4} className="project-card" key={project.id}>
                <ProjectCards
                  imgPath={project.imgPath}
                  title={project.title}
                  description={project.description}
                  ghLink={project.ghLink}
                  demoLink={project.demoLink}
                  pdfLink={project.pdfLink}
                  topics={project.topics}
                />
              </Col>
            ))}
          </Row>

          <div className="text-center mt-5">
            <a
              href="https://github.com/Shameenthan?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg"
            >
              View All Projects on GitHub
            </a>
          </div>
        </Container>
      </Container>
    </section>
  );
}

export default Projects;
