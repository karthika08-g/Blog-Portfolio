
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./common/Footer";
import "./Home.css";

import BlogProfileImage from "../assets/me.jpeg";

import HTML from "../assets/html.png";
import CSS from "../assets/css-3.png";
import JS from "../assets/js.png";
import REACTICON from "../assets/physics.png";
import NODE from "../assets/node-js.png";
import DB from "../assets/data-server.png";

import P1 from "../assets/p1.jpg";
import P2 from "../assets/p2.png";
import P3 from "../assets/p3.png";

const ROLES = [
  "Full Stack Developer",
  "Frontend Developer",
  "Web Developer",
];

function Home() {
  const navigate = useNavigate();

  const [role, setRole] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // Typing animation
  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    let timer;

    if (!deleting && role.length < currentRole.length) {
      timer = setTimeout(() => {
        setRole(currentRole.substring(0, role.length + 1));
      }, 100);
    } else if (deleting && role.length > 0) {
      timer = setTimeout(() => {
        setRole(currentRole.substring(0, role.length - 1));
      }, 45);
    } else if (!deleting && role.length === currentRole.length) {
      timer = setTimeout(() => {
        setDeleting(true);
      }, 1300);
    } else if (deleting && role.length === 0) {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }

    return () => clearTimeout(timer);
  }, [role, deleting, roleIndex]);

  // Scroll reveal animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = document.querySelectorAll(".reveal");

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Skills
  const skills = [
    { name: "HTML", image: HTML },
    { name: "CSS", image: CSS },
    { name: "JavaScript", image: JS },
    { name: "React", image: REACTICON },
    { name: "Node.js", image: NODE },
    { name: "Database", image: DB },
  ];

  // Projects
  const projects = [
    {
      title: "NEXORA Login System",
      description:
        "A modern authentication system with a clean UI and responsive design, built using React and Node.js.",
      image: P1,
      number: "01",
      github:
        "https://github.com/karthika08-g/NEXORA-Modern-Login-System",
      live:
        "https://karthika08-g.github.io/NEXORA-Modern-Login-System/",
      tech: ["React", "Node.js", "CSS"],
    },
    {
      title: "Bulk Mail Application",
      description:
        "A full-stack email application designed to send bulk emails efficiently using modern web technologies.",
      image: P2,
      number: "02",
      github:
        "https://github.com/karthika08-g/Bulk-Mail-App",
      live:
        "https://bulk-mail-app-omega.vercel.app/",
      tech: ["React", "Node.js", "MongoDB"],
    },
    {
      title: "Blog Portfolio",
      description:
        "A personal blogging platform featuring Firebase authentication, an admin dashboard and blog management.",
      image: BlogProfileImage,
      number: "03",
      github: "",
      live: "",
      tech: ["React", "Firebase", "MongoDB"],
    },
    {
      title: "CareerPath",
      description:
        "A student career preparation platform with learning resources and aptitude quiz features.",
      image: P3,
      number: "04",
      github:
        "https://github.com/Kannan-2K/studentportal",
      live:
        "https://studentportal-coral-seven.vercel.app/",
      tech: ["HTML", "CSS", "JavaScript"],
    },
  ];

  return (
    <div className="portfolio">
      {/* Background */}
      <div className="background-glow glow-one"></div>
      <div className="background-glow glow-two"></div>
      <div className="background-grid"></div>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <div className="hero-text">
            <p className="hero-greeting">
              <span className="greeting-line"></span>
              HELLO, WELCOME TO MY WORLD
            </p>

            <h1 className="hero-title">
              I'm <span>Karthika.</span>
            </h1>

            <h2 className="hero-role">
              I'm a <span>{role}</span>
              <span className="typing-cursor">|</span>
            </h2>

            <p className="hero-description">
              A passionate Computer Science student who loves creating
              beautiful, interactive and user-friendly web experiences.
              Always curious to learn, build and explore new technologies.
            </p>

            <div className="hero-buttons">
              <button
                className="primary-btn"
                onClick={() => navigate("/blogs")}
              >
                Explore My Blogs <span>↗</span>
              </button>

              <a href="#projects" className="secondary-btn">
                View Projects <span>↓</span>
              </a>
            </div>

            <div className="hero-social">
              <span>CREATIVE</span>
              <span className="social-dot"></span>
              <span>CURIOUS</span>
              <span className="social-dot"></span>
              <span>DEVELOPER</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="image-glow"></div>

            <div className="hero-image-wrapper">
              <img
                src={BlogProfileImage}
                alt="Karthika portfolio"
                className="hero-image"
              />
            </div>

            <div className="floating-card card-top">
              <span className="floating-icon">✦</span>
              <div>
                <strong>Creative Mind</strong>
                <small>Always building</small>
              </div>
            </div>

            <div className="floating-card card-bottom">
              <span className="status-dot"></span>
              <div>
                <strong>Open to Learn</strong>
                <small>Growing every day</small>
              </div>
            </div>
          </div>
        </div>

        <a href="#about" className="scroll-indicator">
          <span></span>
          SCROLL TO EXPLORE
        </a>
      </section>

      {/* About Section */}
      <section className="section about-section" id="about">
        <div className="section-heading reveal">
          <p className="section-label">01 / ABOUT ME</p>
          <h2>
            Turning ideas into <span>digital reality.</span>
          </h2>
        </div>

        <div className="about-content reveal">
          <div className="about-number">01</div>

          <div className="about-text">
            <p>
              I'm Karthika, a third-year Computer Science Engineering
              student with a strong interest in web development and technology.
            </p>

            <p>
              I enjoy transforming ideas into real-world applications.
              My journey is all about learning new skills, experimenting
              with designs and building projects that make a difference.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="section skills-section" id="skills">
        <div className="section-heading reveal">
          <p className="section-label">02 / MY SKILLS</p>
          <h2>
            Tools I use to <span>create.</span>
          </h2>
          <p className="section-subtitle">
            Technologies I'm learning and working with.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div
              className="skill-card reveal"
              key={skill.name}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="skill-icon">
                <img src={skill.image} alt={skill.name} />
              </div>

              <h3>{skill.name}</h3>
              <span className="skill-arrow">↗</span>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="section projects-section" id="projects">
        <div className="section-heading reveal">
          <p className="section-label">03 / SELECTED WORK</p>
          <h2>
            Things I've <span>created.</span>
          </h2>
          <p className="section-subtitle">
            A few projects from my development journey.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              className="project-card reveal"
              key={project.number}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />

                <span className="project-number">
                  {project.number}
                </span>

                <div className="project-overlay">
                  <span>PROJECT PREVIEW ↗</span>
                </div>
              </div>

              <div className="project-info">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="project-tech">
                    {project.tech.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>

                  <div className="project-actions">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action github-action"
                      >
                        GitHub ↗
                      </a>
                    )}

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action live-action"
                      >
                        Live Demo ↗
                      </a>
                    )}

                    {!project.github && !project.live && (
                      <span className="project-coming-soon">
                        Links coming soon
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="section contact-section" id="contact">
        <div className="contact-box reveal">
          <p className="section-label">04 / LET'S CONNECT</p>

          <h2>Have an idea?</h2>
          <h3>Let's make it happen.</h3>

          <p>
            I'm always excited to learn, collaborate and create something new.
          </p>

          <a
            href="mailto:gkarthika117@gmail.com"
            className="primary-btn"
          >
            Say Hello <span>↗</span>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
