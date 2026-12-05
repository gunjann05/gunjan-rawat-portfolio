
import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import emailjs from "@emailjs/browser";

gsap.registerPlugin(ScrollTrigger);

// ========================================
// PERSONAL LINKS & CONFIGURATION
// ========================================

const github = "https://github.com/gunjann05";
const emailAddress = "gunjanrawat050203@gmail.com";
const email = `mailto:${emailAddress}`;
const linkedin =
  "https://www.linkedin.com/in/gunjan-rawat-6b8355272";

const baseUrl = import.meta.env.BASE_URL;

const assetUrl = (path) =>
  `${baseUrl}${path.replace(/^\/+/, "")}`;

// EmailJS public identifiers
// These are NOT passwords or private keys.
const EMAILJS_SERVICE_ID = "service_w2c5ule";
const EMAILJS_TEMPLATE_ID = "template_w5mxgiw";
const EMAILJS_PUBLIC_KEY = "AtRNd8zhIILnA7202";

// ========================================
// SKILLS
// ========================================

const skills = {
  "Frontend Development": [
    "HTML5",
    "CSS3",
    "JavaScript",
    "TypeScript",
    "React.js",
    "Tailwind CSS",
    "Responsive Web Design",
    "GSAP",
  ],

  "Backend Development": [
    "Python",
    "FastAPI",
    "REST API Development",
    "JWT Authentication",
    "SQLAlchemy",
    "Pydantic",
  ],

  "Database": [
    "PostgreSQL",
    "SQL",
    "Firebase Firestore",
    "Firebase Realtime Database",
    "Alembic",
  ],

  "Tools & Deployment": [
    "Git",
    "GitHub",
    "VS Code",
    "Vercel",
    "Render",
    "pgAdmin",
  ],

  "Programming": [
    "Python",
    "JavaScript",
    "TypeScript",
    "Java",
  ],

  "Core Technical Skills": [
    "Object-Oriented Programming",
    "DBMS",
    "DSA Fundamentals",
    "Operating Systems",
    "Problem Solving",
  ],

  "AI & LLM": [
    "Prompt Engineering",
    "Generative AI",
    "LLM Evaluation",
    "Data Annotation",
    "RLHF",
  ],

  "Other Skills": [
    "API Integration",
    "Responsive UI Development",
    "Debugging",
    "Cross-functional Collaboration",
  ],
};

// ========================================
// SERVICES
// ========================================

const services = [
  [
    "01",
    "Website Development",
    "Building responsive business websites, landing pages, and modern web interfaces.",
  ],
  [
    "02",
    "React.js Development",
    "Developing reusable React components, interactive pages, and dynamic frontend applications.",
  ],
  [
    "03",
    "Python Backend Development",
    "Building backend functionality and REST APIs using Python and FastAPI.",
  ],
  [
    "04",
    "Full-Stack Web Development",
    "Connecting React frontends with Python APIs and databases.",
  ],
  [
    "05",
    "API Integration",
    "Integrating REST APIs and displaying dynamic application data.",
  ],
  [
    "06",
    "Database Integration",
    "Working with PostgreSQL and Firebase for application data management.",
  ],
  [
    "07",
    "UI & Responsive Design",
    "Creating user-friendly interfaces optimized for desktop, tablet, and mobile devices.",
  ],
  [
    "08",
    "Website Improvements",
    "Improving existing interfaces, fixing frontend issues, and adding interactive functionality.",
  ],
];

// ========================================
// PROJECTS
// ========================================

const projects = [
  {
    featured: true,
    number: "01",
    title: "AFTERHOURS",
    subtitle: "Full-Stack Sneaker E-Commerce Application",
    image: "projects/afterhours.png",

    description:
      "A modern sneaker shopping platform built using React and Python, featuring product browsing, category filters, shopping cart functionality, and backend API integration.",

    tags: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "PostgreSQL",
    ],

    features: [
      "Responsive e-commerce interface",
      "Product listings and category filters",
      "Shopping cart functionality",
      "REST API integration",
      "JWT-based authentication",
      "PostgreSQL database integration",
    ],

    result:
      "Developed a full-stack e-commerce application connecting a React frontend with a FastAPI backend.",

    github: "https://github.com/gunjann05/AFTERHOURS",
    demo: "https://afterhours-zeta-ruby.vercel.app/",
  },

  {
    featured: false,
    number: "02",
    title: "EVENZA",
    subtitle: "Smart Event Management Web Application",

    // Screenshot will be added after the upgrade.

    description:
      "A web-based event management system designed to simplify event coordination and streamline event registration.",

    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "Firebase",
      "EmailJS",
    ],

    features: [
      "Dynamic event listings",
      "Event registration forms",
      "Firebase database integration",
      "Admin dashboard",
      "Event analytics",
      "Responsive design",
    ],

    result:
      "Built an event management platform with registration, administration, and event tracking features.",

    github: "https://github.com/gunjann05/EVENZA",
    demo: "https://gunjann05.github.io/EVENZA/",
  },

  {
    featured: false,
    number: "03",
    title: "Portfolio Design Clone",
    subtitle: "Responsive Portfolio Design Recreation",
    image: "projects/portfolio-clone.png",

    description:
      "A responsive portfolio design recreation focused on modern layouts, smooth animations, and interactive user interfaces.",

    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "GSAP",
    ],

    features: [
      "Responsive design",
      "Interactive animations",
      "Smooth scrolling",
      "Mobile-friendly interface",
      "Cross-browser compatibility",
    ],

    result:
      "Recreated an interactive portfolio design to practice frontend development and animations.",

    // Replace with the exact repository URL later.
    github: github,
    demo:
      "https://gunjann05.github.io/Cynthia-ugwu-portfolio-Clone/",
  },
];

// ========================================
// ICON COMPONENT
// ========================================

function Icon({ name }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const paths = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),

    github: (
      <>
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 4 5 5 0 0 0 19.2.4S18 0 15 2.2a13.4 13.4 0 0 0-6 0C6 0 4.8.4 4.8.4A5 5 0 0 0 4.7 4a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.5 6.6 6.8 7A4.8 4.8 0 0 0 9 18v4" />
        <path d="M9 18c-4.5 2-5-2-7-2" />
      </>
    ),

    linkedin: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
        <path d="M2 9h4v12H2z" />
        <path d="M4 4.5a2 2 0 1 0 0 .1" />
      </>
    ),

    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),

    code: (
      <>
        <path d="m8 9-4 3 4 3" />
        <path d="m16 9 4 3-4 3" />
        <path d="m14 5-4 14" />
      </>
    ),

    external: (
      <>
        <path d="M14 3h7v7" />
        <path d="M10 14 21 3" />
        <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
      </>
    ),

    menu: (
      <>
        <path d="M4 6h16" />
        <path d="M4 12h16" />
        <path d="M4 18h16" />
      </>
    ),

    close: (
      <>
        <path d="m6 6 12 12" />
        <path d="m18 6-12 12" />
      </>
    ),

    check: (
      <path d="m5 12 4 4L19 6" />
    ),
  };

  return <svg {...common}>{paths[name]}</svg>;
}

// ========================================
// MAIN APP COMPONENT
// ========================================

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState("idle");

  const heroRef = useRef(null);

  // ======================================
  // GSAP ANIMATIONS
  // ======================================

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(
        ".hero-kicker, .hero-title, .hero-copy, .hero-actions, .hero-card",
        {
          y: 35,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
        }
      );

      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.from(el, {
          y: 45,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
          },
        });
      });

      gsap.to(".orb-one", {
        x: 35,
        y: -25,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".orb-two", {
        x: -25,
        y: 30,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // ======================================
  // NAVIGATION
  // ======================================

  const scrollTo = (id) => {
    setMenuOpen(false);

    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth" });
  };

  // ======================================
  // EMAILJS CONTACT FORM
  // ======================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formState === "sending") return;

    const form = e.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      setFormState("error");
      return;
    }

    setFormState("sending");

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        form,
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      );

      setFormState("success");
      form.reset();

    } catch (error) {
      console.error("EmailJS Error:", error);
      setFormState("error");
    }
  };

  return (
    <div ref={heroRef} className="site">

      {/* BACKGROUND */}
      <div className="ambient orb-one" />
      <div className="ambient orb-two" />

      {/* =================================
          NAVBAR
      ================================= */}

      <header className="navbar">

        <button
          className="brand"
          onClick={() => scrollTo("home")}
          aria-label="Go to home"
        >
          <span className="brand-mark">GR</span>
          <span>Gunjan Rawat</span>
        </button>

        <nav
          className={menuOpen ? "nav-links open" : "nav-links"}
          aria-label="Primary navigation"
        >
          {[
            "home",
            "about",
            "skills",
            "services",
            "projects",
            "experience",
            "education",
            "contact",
          ].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
            >
              {item[0].toUpperCase() + item.slice(1)}
            </button>
          ))}

          <button
            className="nav-cta"
            onClick={() => scrollTo("contact")}
          >
            Let's Connect
            <Icon name="arrow" />
          </button>

        </nav>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>

      </header>

      <main>

        {/* =================================
            HERO SECTION
        ================================= */}

        <section id="home" className="hero section-pad">
          <div className="hero-grid">

            <div>

              <p className="eyebrow hero-kicker">
                <span className="status-dot" />
                Open to freelance projects & developer opportunities
              </p>

              <h1 className="hero-title">
                Building digital
                <br />
                <span>experiences that matter.</span>
              </h1>

              <p className="hero-copy">
                I'm Gunjan, a{" "}
                <strong>
                  React & Python Full-Stack Developer
                </strong>{" "}
                and MCA graduate passionate about building
                responsive websites, interactive applications,
                and scalable backend solutions.
              </p>

              <div className="hero-actions">

                <button
                  className="button primary"
                  onClick={() => scrollTo("projects")}
                >
                  View Projects
                  <Icon name="arrow" />
                </button>

                <a
                  className="button secondary"
                  href={assetUrl("Gunjan_Rawat_Resume.pdf")}
                  download
                >
                  Download Resume
                </a>

                <button
                  className="text-button"
                  onClick={() => scrollTo("contact")}
                >
                  Hire Me / Let's Connect
                </button>

              </div>

              <div className="hero-stack">
                {[
                  "React.js",
                  "TypeScript",
                  "Python",
                  "FastAPI",
                  "PostgreSQL",
                  "Tailwind CSS",
                ].map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

            </div>

            <div className="hero-card">

              <div className="portrait-wrap">

                <div className="portrait-placeholder">
                  <img
                    src={assetUrl("profile.jpg")}
                    alt="Gunjan Rawat"
                  />
                </div>

              </div>

              <div className="code-window">

                <div className="window-bar">
                  <i />
                  <i />
                  <i />
                  <span>gunjan.jsx</span>
                </div>

                <pre>{`const developer = {
  name: "Gunjan Rawat",
  role: "Full-Stack Developer",
  frontend: ["React", "TypeScript"],
  backend: ["Python", "FastAPI"],
  database: "PostgreSQL",
  mindset: "build + learn"
};`}</pre>

              </div>

            </div>

          </div>
        </section>

        {/* =================================
            ABOUT
        ================================= */}

        <section id="about" className="section-pad">

          <div className="section-heading reveal">
            <span className="section-number">01</span>
            <h2>About me</h2>
            <p>More than a tech stack.</p>
          </div>

          <div className="about-grid">

            <div className="about-copy reveal">

              <p className="lead">
                I enjoy turning ideas into functional,
                interactive, and user-friendly web applications.
              </p>

              <p>
                I'm Gunjan, an Integrated MCA graduate
                with hands-on experience building frontend
                and full-stack web applications using
                React, JavaScript, TypeScript, Python,
                FastAPI, and PostgreSQL.
              </p>

              <p>
                My projects include AFTERHOURS, a sneaker
                e-commerce application, and EVENZA, an
                event management system. I enjoy working
                across frontend interfaces, API integration,
                and backend development.
              </p>

              <p>
                I'm open to freelance web development
                projects and entry-level software
                development opportunities where I can
                contribute, solve problems, and grow.
              </p>

            </div>

            <div className="traits reveal">

              {[
                "Full-Stack Development",
                "React & Python",
                "Creative",
                "Problem Solver",
                "Continuous Learner",
                "Team Collaboration",
                "Singing • Guitar • Cooking",
              ].map((trait) => (
                <span key={trait}>{trait}</span>
              ))}

            </div>

          </div>
        </section>

        {/* =================================
            SKILLS
        ================================= */}

        <section
          id="skills"
          className="section-pad section-muted"
        >

          <div className="section-heading reveal">
            <span className="section-number">02</span>
            <h2>Skills</h2>
            <p>
              Technologies I use to build frontend
              and full-stack applications.
            </p>
          </div>

          <div className="skill-grid">

            {Object.entries(skills).map(
              ([category, items]) => (

                <article
                  className="skill-card reveal"
                  key={category}
                >

                  <div className="card-index">
                    / {category}
                  </div>

                  <div className="pill-wrap">

                    {items.map((item) => (
                      <span className="pill" key={item}>
                        {item}
                      </span>
                    ))}

                  </div>

                </article>

              )
            )}

          </div>
        </section>

        {/* =================================
            SERVICES
        ================================= */}

        <section id="services" className="section-pad">

          <div className="section-heading reveal">
            <span className="section-number">03</span>
            <h2>Services</h2>
            <p>
              Web development services focused on
              functionality, usability, and clean design.
            </p>
          </div>

          <div className="service-grid">

            {services.map(([num, title, desc]) => (

              <article
                className="service-card reveal"
                key={title}
              >

                <span className="service-num">
                  {num}
                </span>

                <div className="service-icon">
                  <Icon name="code" />
                </div>

                <h3>{title}</h3>
                <p>{desc}</p>

                <span className="service-arrow">
                  ↗
                </span>

              </article>

            ))}

          </div>
        </section>

        {/* =================================
            PROJECTS
        ================================= */}

        <section
          id="projects"
          className="section-pad section-muted"
        >

          <div className="section-heading reveal">
            <span className="section-number">04</span>
            <h2>Featured projects</h2>
            <p>
              Real development work,
              from frontend interfaces to backend integration.
            </p>
          </div>

          <div className="projects">

            {projects.map((project) => (

              <article
                className={
                  project.featured
                    ? "project featured reveal"
                    : "project reveal"
                }
                key={project.title}
              >

                {/* PROJECT IMAGE */}

                <div className="project-visual">

                  {project.image ? (

                    <img
                      className="project-image"
                      src={assetUrl(project.image)}
                      alt={`${project.title} website screenshot`}
                      loading="lazy"
                    />

                  ) : (

                    <div className="mock-browser">

                      <div className="mock-top">
                        <i />
                        <i />
                        <i />
                        <span>
                          {project.title.toLowerCase()}.app
                        </span>
                      </div>

                      <div className="mock-body">

                        <div className="mock-nav">
                          EVENTS
                          <span>Dashboard</span>
                          <span>Register</span>
                          <span>Profile</span>
                        </div>

                        <div className="mock-content">

                          <div className="mock-line long" />
                          <div className="mock-line medium" />

                          <div className="mock-cards">
                            <b />
                            <b />
                            <b />
                          </div>

                        </div>
                      </div>

                    </div>

                  )}

                </div>

                {/* PROJECT DETAILS */}

                <div className="project-content">

                  <div className="project-top">
                    <span>{project.number}</span>
                    <span>
                      {project.featured
                        ? "Featured"
                        : "Project"}
                    </span>
                  </div>

                  <h3>{project.title}</h3>
                  <h4>{project.subtitle}</h4>

                  <p>{project.description}</p>

                  <div className="pill-wrap">

                    {project.tags.map((tag) => (
                      <span className="pill" key={tag}>
                        {tag}
                      </span>
                    ))}

                  </div>

                  <ul>

                    {project.features.map((feature) => (

                      <li key={feature}>
                        <Icon name="check" />
                        {feature}
                      </li>

                    ))}

                  </ul>

                  <p className="result">
                    <strong>Result:</strong>{" "}
                    {project.result}
                  </p>

                  <div className="project-actions">

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button secondary"
                    >
                      GitHub
                      <Icon name="github" />
                    </a>

                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button primary"
                    >
                      Live Demo
                      <Icon name="external" />
                    </a>

                  </div>

                </div>

              </article>

            ))}

          </div>
        </section>

        {/* =================================
            EXPERIENCE
        ================================= */}

        <section id="experience" className="section-pad">

          <div className="section-heading reveal">
            <span className="section-number">05</span>
            <h2>Experience</h2>
            <p>
              Early professional exposure,
              backed by hands-on projects.
            </p>
          </div>

          <div className="timeline reveal">

            <div className="timeline-dot" />

            <div>

              <span className="timeline-label">
                LLM Post-Trainee (Intern)
              </span>

              <h3>ETHARA AI</h3>

              <p className="experience-date">
                Feb 2026 – May 2026
              </p>

              <p>
                Assisted in Large Language Model
                post-training and evaluation workflows
                to improve response quality,
                contextual accuracy, and alignment.
              </p>

              <div className="pill-wrap">

                {[
                  "LLM Evaluation",
                  "Prompt Engineering",
                  "Data Annotation",
                  "RLHF",
                  "Generative AI",
                  "NLP Evaluation",
                ].map((skill) => (
                  <span className="pill" key={skill}>
                    {skill}
                  </span>
                ))}

              </div>

              <ul className="experience-points">

                <li>
                  Assisted in LLM post-training
                  and evaluation workflows.
                </li>

                <li>
                  Worked on data curation,
                  cleaning, and annotation for
                  model improvement.
                </li>

                <li>
                  Developed and refined prompts
                  for LLM evaluation tasks.
                </li>

                <li>
                  Collaborated with team members
                  to assess and document
                  model responses.
                </li>

              </ul>

            </div>

          </div>
        </section>

        {/* =================================
            EDUCATION
        ================================= */}

        <section
          id="education"
          className="section-pad section-muted"
        >

          <div className="section-heading reveal">
            <span className="section-number">06</span>
            <h2>Education & learning</h2>
            <p>
              A foundation in software development
              with continuous upskilling.
            </p>
          </div>

          <div className="education-grid">

            <article className="education-card reveal">

              <span className="year">
                2021 — 2026
              </span>

              <h3>Integrated MCA</h3>

              <p>
                Acropolis Institute of
                Technology & Research
              </p>

              <strong>
                Primary academic qualification
              </strong>

            </article>

            <article className="education-card reveal">

              <span className="year">
                May 2025
              </span>

              <h3>
                Java Programming Fundamentals
              </h3>

              <p>Certificate completed</p>

            </article>

            <article className="education-card reveal">

              <span className="year">
                March 2026
              </span>

              <h3>
                GenAI Powered Data Analytics
                Job Simulation
              </h3>

              <p>Forage</p>

              <small>
                EDA & risk profiling • AI delinquency
                prediction • business reporting •
                AI-driven collections strategy
              </small>

            </article>

          </div>
        </section>

        {/* =================================
            CURRENTLY LEARNING
        ================================= */}

        <section className="learning section-pad">

          <div className="learning-box reveal">

            <span className="eyebrow">
              07 / CURRENTLY
            </span>

            <h2>
              Currently learning.
              <br />
              <span>Building. Growing.</span>
            </h2>

            <div className="learning-list">

              {[
                "Python Backend",
                "FastAPI",
                "React.js",
                "TypeScript",
                "DSA",
                "Full-Stack Projects",
                "Technical Interviews",
              ].map((topic) => (
                <span key={topic}>{topic}</span>
              ))}

            </div>

            <p>
              Currently improving my backend,
              full-stack development, and
              problem-solving skills while
              building practical projects.
              Open to freelance work and
              entry-level developer opportunities.
            </p>

          </div>

        </section>

        {/* =================================
            CONTACT
        ================================= */}

        <section
          id="contact"
          className="section-pad contact-section"
        >

          <div className="section-heading reveal">

            <span className="section-number">
              08
            </span>

            <h2>
              Let's build something together.
            </h2>

            <p>
              Have a project in mind or a
              developer opportunity?
              Let's connect.
            </p>

          </div>

          <div className="contact-grid">

            {/* CONTACT DETAILS */}

            <div className="contact-details reveal">

              <a href={email}>
                <Icon name="mail" />
                <span>{emailAddress}</span>
              </a>

              <div>
                <span className="contact-symbol">
                  ⌖
                </span>
                <span>Indore, India</span>
              </div>

              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="github" />
                <span>github.com/gunjann05</span>
              </a>

              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="linkedin" />
                <span>LinkedIn profile</span>
              </a>

            </div>

            {/* EMAILJS CONTACT FORM */}

            <form
              className="contact-form reveal"
              onSubmit={handleSubmit}
              noValidate
            >

              <label>
                Name

                <input
                  name="from_name"
                  required
                  placeholder="Your name"
                />
              </label>

              <label>
                Email

                <input
                  name="reply_to"
                  type="email"
                  required
                  placeholder="you@example.com"
                />
              </label>

              <label>
                Message

                <textarea
                  name="message"
                  required
                  minLength={10}
                  placeholder="Tell me a little about your opportunity or project..."
                />
              </label>

              <button
                className="button primary"
                type="submit"
                disabled={formState === "sending"}
              >
                {formState === "sending"
                  ? "Sending..."
                  : "Send Message"}

                <Icon name="arrow" />
              </button>

              {formState === "success" && (

                <p
                  className="form-success"
                  role="status"
                >
                  Thanks! Your message has
                  been sent successfully.
                </p>

              )}

              {formState === "error" && (

                <p
                  className="form-error"
                  role="alert"
                >
                  Something went wrong.
                  Please check your details
                  and try again.
                </p>

              )}

            </form>

          </div>
        </section>

      </main>

      {/* =================================
          FOOTER
      ================================= */}

      <footer>

        <div>
          <strong>Gunjan Rawat</strong>
          <span>
            React & Python Full-Stack Developer
          </span>
        </div>

        <div className="footer-links">

          {[
            "home",
            "about",
            "skills",
            "projects",
            "contact",
          ].map((item) => (

            <button
              key={item}
              onClick={() => scrollTo(item)}
            >
              {item[0].toUpperCase() + item.slice(1)}
            </button>

          ))}

        </div>

        <div className="footer-social">

          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a href={email}>
            Email
          </a>

        </div>

        <small>
          © 2026 Gunjan Rawat.
          Built with React & GSAP.
        </small>

      </footer>

    </div>
  );
}

export default App;
