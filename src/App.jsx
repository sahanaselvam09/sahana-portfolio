
import { useState } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  const skills = [
    "Python",
    "Java",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "SQL",
    "Machine Learning",
    "Data Analysis",
    "Git & GitHub",
  ];

  const projects = [
    {
      number: "01",
      title: "AI Study Assistant",
      category: "Artificial Intelligence",
      description:
        "A learning assistant designed to help students understand topics and organize their study process.",
      tags: ["AI", "Python", "Learning"],
    },
    {
      number: "02",
      title: "Smart Parking Prediction",
      category: "AI / Data Science",
      description:
        "A smart parking concept that explores predicting parking-space availability using data.",
      tags: ["Python", "Machine Learning", "Data"],
    },
  ];

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <header className="navbar">
        <a
          href="#home"
          className="logo"
          style={{ fontSize: "14px", letterSpacing: "0.5px" }}
        >
          Exploring the World of Technology
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>

        <button
          className="theme-button"
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle theme"
        >
          {darkMode ? "☀" : "☾"}
        </button>
      </header>

      <main>
        {/* HOME */}
        <section className="hero section" id="home">
          <div className="hero-content">
            <p className="intro">HELLO, I'M</p>

            <h1>
              Sahana <span>Selvam</span>
            </h1>

            <h2>
              AI & Data Science Student
            </h2>

            <p className="hero-description">
              Exploring technology, building creative solutions, and
              continuously learning to become a better developer.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work ↗
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://www.linkedin.com/in/sahana-selvam-8845a4364/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>

              <a
                href="https://github.com/sahanaSelvam09"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          <div className="hero-image">
            <div className="image-glow"></div>
            <img src="/sahana.jpeg" alt="Sahana Selvam" />
            <div className="image-label">
              <span>✦</span> Student Developer
            </div>
          </div>

          <div className="hero-bottom">
            <span>BASED IN INDIA</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section about-section" id="about">
          <div className="section-heading">
            <p className="section-label">01 / ABOUT ME</p>
            <h2>Get to know me<span>.</span></h2>
          </div>

          <div className="about-content">
            <div className="about-main">
              <h3>
                Curious mind. Creative thinker. <span>Future developer.</span>
              </h3>

              <p>
                I'm Sahana Selvam, a third-year Artificial Intelligence and
                Data Science engineering student at Velammal Engineering
                College.
              </p>

              <p>
                I'm interested in software development, artificial
                intelligence, machine learning, and web technologies. I enjoy
                learning new skills and exploring how technology can solve
                real-world problems.
              </p>

              <p>
                Apart from academics, I'm also an NCC cadet, which has helped
                me develop discipline, teamwork, and leadership.
              </p>
            </div>

            <div className="about-details">
              <div className="detail-item">
                <span>NAME</span>
                <strong>Sahana Selvam</strong>
              </div>

              <div className="detail-item">
                <span>DEGREE</span>
                <strong>B.Tech. AI & Data Science</strong>
              </div>

              <div className="detail-item">
                <span>COLLEGE</span>
                <strong>Velammal Engineering College</strong>
              </div>

              <div className="detail-item">
                <span>ROLE</span>
                <strong>Student Developer</strong>
              </div>

              <div className="detail-item">
                <span>ACTIVITY</span>
                <strong>NCC Cadet</strong>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section" id="skills">
          <div className="section-heading">
            <p className="section-label">02 / MY SKILLS</p>
            <h2>Technologies I explore<span>.</span></h2>
            <p className="section-description">
              Tools and technologies I'm learning and working with.
            </p>
          </div>

          <div className="skills-container">
            <div className="skills-grid">
              {skills.map((skill) => (
                <div className="skill-card" key={skill}>
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section" id="projects">
          <div className="section-heading">
            <p className="section-label">03 / MY WORK</p>
            <h2>Selected projects<span>.</span></h2>
            <p className="section-description">
              Ideas and projects from my learning journey.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">
                    {project.category}
                  </span>
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="project-bottom">
                  <span>PROJECT OVERVIEW</span>
                  <span>↗</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section" id="education">
          <div className="section-heading">
            <p className="section-label">04 / EDUCATION</p>
            <h2>My academic journey<span>.</span></h2>
          </div>

          <div className="education-list">
            <div className="education-card">
              <div className="education-year">2024 — PRESENT</div>
              <div>
                <h3>B.Tech. Artificial Intelligence & Data Science</h3>
                <p>Velammal Engineering College</p>
                <span>Currently pursuing third year</span>
              </div>
            </div>

            <div className="education-card">
              <div className="education-year">2024</div>
              <div>
                <h3>Higher Secondary Education</h3>
                <p>Sethu Bhaskara Matric Hr. Sec. School</p>
                <span>Completed in 2024</span>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact-section" id="contact">
          <div className="section-heading">
            <p className="section-label">05 / CONTACT</p>
            <h2>Let's connect<span>.</span></h2>
          </div>

          <p className="contact-description">
            I'm always open to connecting, learning, and exploring
            opportunities in technology.
          </p>

          <a
            href="mailto:sahanaselvam09@gmail.com"
            className="contact-email"
          >
            sahanaselvam09@gmail.com ↗
          </a>

          <div className="contact-socials">
            <a
              href="https://www.linkedin.com/in/sahana-selvam-8845a4364/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://github.com/sahanaSelvam09"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">
          Sahana<span>.</span>
        </a>

        <p>Designed & built by Sahana Selvam © 2026</p>

        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
