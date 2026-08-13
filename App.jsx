import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const github = "https://github.com/gunjann05";
const email = "mailto:gunjanrawat050203@gmail.com";
const linkedin = "https://www.linkedin.com/in/gunjan-rawat-6b8355272"; 

const skills = {
  "Frontend Development": ["HTML", "CSS", "JavaScript", "React.js", "Responsive Web Design", "GSAP"],
  "Backend & Database": ["Firebase", "Firebase Realtime Database", "REST APIs"],
  "Programming": ["JavaScript", "Python", "Java"],
  "Tools": ["Git", "GitLab", "VS Code", "Firebase"],
  "Core Technical Skills": ["OOPs", "DSA — Basics", "DBMS", "Operating Systems", "Problem Solving"],
  "AI & LLM": ["Prompt Engineering", "Generative AI", "LLM Evaluation", "Data Annotation", "RLHF"],
  "Other": ["Responsive UI Development", "Cross-functional Collaboration", "Technical Problem Solving"]
};

const services = [
  ["01", "Frontend Web Development", "Building modern and responsive frontend interfaces."],
  ["02", "Responsive Website Development", "Creating websites that work smoothly across desktop, tablet, and mobile devices."],
  ["03", "UI Development", "Developing clean, user-friendly and interactive interfaces."],
  ["04", "React.js Development", "Building component-based modern web interfaces using React.js."],
  ["05", "Website Animations with GSAP", "Adding smooth, purposeful animations and interactions using GSAP."],
  ["06", "Firebase Integration", "Integrating Firebase services for data management, authentication, and real-time functionality."],
  ["07", "REST API Integration", "Connecting frontend applications with REST APIs and displaying dynamic data."]
];

const projects = [
  {
    featured: true,
    number: "01",
    title: "EVENZA",
    subtitle: "Smart Event Management Web Application",
    description: "A web-based event management system designed to simplify event coordination and make event management more efficient.",
    tags: ["HTML", "CSS", "JavaScript", "Firebase", "EmailJS"],
    features: ["Dynamic UI components", "Client-side validation", "Firebase data management & authentication", "Real-time data synchronization", "10+ events", "Designed to support 200+ users"],
    result: "Reduced manual event-coordination effort by approximately 60%.",
    github: github,
    demo: "https://gunjann05.github.io/EVENZA/"
  },
  {
    featured: false,
    number: "02",
    title: "Portfolio Website",
    subtitle: "Responsive personal portfolio",
    description: "A responsive portfolio experience designed to showcase projects, skills, and frontend development work through clean UI and motion.",
    tags: ["HTML", "CSS", "JavaScript", "GSAP"],
    features: ["Responsive design", "Interactive animations", "Smooth scrolling", "Mobile-friendly interface", "Cross-browser compatibility"],
    result: "Built an engaging responsive portfolio with interactive animations and smooth navigation.",
    github: github,
    demo: "https://gunjann05.github.io/Cynthia-ugwu-portfolio-Clone/"
  }
];

function Icon({ name }) {
  const common = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };
  const paths = {
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    github: <><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 4 5 5 0 0 0 19.2.4S18 0 15 2.2a13.4 13.4 0 0 0-6 0C6 0 4.8.4 4.8.4A5 5 0 0 0 4.7 4a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.5 6.6 6.8 7A4.8 4.8 0 0 0 9 18v4"/><path d="M9 18c-4.5 2-5-2-7-2"/></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><path d="M2 9h4v12H2z"/><path d="M4 4.5a2 2 0 1 0 0 .1"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    code: <><path d="m8 9-4 3 4 3"/><path d="m16 9 4 3-4 3"/><path d="m14 5-4 14"/></>,
    external: <><path d="M14 3h7v7"/><path d="M10 14 21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/></>,
    menu: <><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></>,
    close: <><path d="m6 6 12 12"/><path d="m18 6-12 12"/></>,
    check: <><path d="m5 12 4 4L19 6"/></>
  };
  return <svg {...common}>{paths[name]}</svg>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState("idle");
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-kicker, .hero-title, .hero-copy, .hero-actions, .hero-card", {
        y: 35, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out"
      });
      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.from(el, {
          y: 45, opacity: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 84%" }
        });
      });
      gsap.to(".orb-one", { x: 35, y: -25, duration: 6, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".orb-two", { x: -25, y: 30, duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      setFormState("error");
      return;
    }
    setFormState("success");
    form.reset();
  };

  return (
    <div ref={heroRef} className="site">
      <div className="ambient orb-one" />
      <div className="ambient orb-two" />

      <header className="navbar">
        <button className="brand" onClick={() => scrollTo("home")} aria-label="Go to home">
          <span className="brand-mark">GR</span>
          <span>Gunjan Rawat</span>
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Primary navigation">
          {["home", "about", "skills", "services", "projects", "experience", "education", "contact"].map((item) => (
            <button key={item} onClick={() => scrollTo(item)}>{item[0].toUpperCase() + item.slice(1)}</button>
          ))}
          <button className="nav-cta" onClick={() => scrollTo("contact")}>Let's Connect <Icon name="arrow" /></button>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
      </header>

      <main>
        <section id="home" className="hero section-pad">
          <div className="hero-grid">
            <div>
              <p className="eyebrow hero-kicker"><span className="status-dot" /> Open to entry-level opportunities</p>
              <h1 className="hero-title">Building interfaces<br /><span>people enjoy using.</span></h1>
              <p className="hero-copy">I’m Gunjan, an aspiring <strong>Frontend Developer & React Developer</strong> focused on responsive UI, JavaScript, modern web development, and purposeful animation.</p>
              <div className="hero-actions">
                <button className="button primary" onClick={() => scrollTo("projects")}>View Projects <Icon name="arrow" /></button>
                <a className="button secondary" href="/Gunjan_Rawat_Resume.pdf" download>Download Resume</a>
                <button className="text-button" onClick={() => scrollTo("contact")}>Let's Connect</button>
              </div>
              <div className="hero-stack">
                <span>HTML</span><span>CSS</span><span>JavaScript</span><span>React.js</span><span>GSAP</span>
              </div>
            </div>

            <div className="hero-card">
              <div className="portrait-wrap">
                <div className="portrait-placeholder">
  <img
    src="/profile.jpg"
    alt="Gunjan Rawat - Frontend Developer"
  />
</div>
              </div>
              <div className="code-window">
                <div className="window-bar"><i /><i /><i /><span>gunjan.jsx</span></div>
                <pre>{`const developer = {
  name: "Gunjan Rawat",
  role: "Frontend Developer",
  stack: ["React", "JS", "Firebase"],
  mindset: "build + learn"
};`}</pre>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section-pad">
          <div className="section-heading reveal"><span className="section-number">01</span><h2>About me</h2><p>More than a tech stack.</p></div>
          <div className="about-grid">
            <div className="about-copy reveal">
              <p className="lead">I enjoy turning ideas into interactive, user-friendly web experiences.</p>
              <p>I’m Gunjan, an aspiring Frontend Developer and Integrated MCA graduate who is strengthening her skills in JavaScript and React while continuously improving problem-solving and development abilities.</p>
              <p>I’m curious, creative, and always learning something new. I’m looking for opportunities where I can work on real-world projects, learn from experienced professionals, and grow into a strong software professional.</p>
            </div>
            <div className="traits reveal">
              {["Curious", "Creative", "Continuous learner", "Problem solver", "Communication focused", "Singing • Guitar • Cooking"].map((x) => <span key={x}>{x}</span>)}
            </div>
          </div>
        </section>

        <section id="skills" className="section-pad section-muted">
          <div className="section-heading reveal"><span className="section-number">02</span><h2>Skills</h2><p>Tools I use to turn ideas into working interfaces.</p></div>
          <div className="skill-grid">
            {Object.entries(skills).map(([category, items]) => (
              <article className="skill-card reveal" key={category}>
                <div className="card-index">/ {category}</div>
                <div className="pill-wrap">{items.map((item) => <span className="pill" key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="services" className="section-pad">
          <div className="section-heading reveal"><span className="section-number">03</span><h2>Services</h2><p>Practical frontend work with a focus on clarity and usability.</p></div>
          <div className="service-grid">
            {services.map(([num, title, desc]) => (
              <article className="service-card reveal" key={title}>
                <span className="service-num">{num}</span>
                <div className="service-icon"><Icon name="code" /></div>
                <h3>{title}</h3><p>{desc}</p><span className="service-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section-pad section-muted">
          <div className="section-heading reveal"><span className="section-number">04</span><h2>Featured projects</h2><p>Built to solve problems, not just to look good.</p></div>
          <div className="projects">
            {projects.map((project) => (
              <article className={project.featured ? "project featured reveal" : "project reveal"} key={project.title}>
                <div className="project-visual">
                  <div className="mock-browser">
                    <div className="mock-top"><i/><i/><i/><span>{project.title.toLowerCase()}.app</span></div>
                    <div className="mock-body">
                      <div className="mock-nav">EVENTS <span>Dashboard</span><span>Register</span><span>Profile</span></div>
                      <div className="mock-content">
                        <div className="mock-line long" /><div className="mock-line medium" />
                        <div className="mock-cards"><b/><b/><b/></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="project-content">
                  <div className="project-top"><span>{project.number}</span><span>Featured</span></div>
                  <h3>{project.title}</h3><h4>{project.subtitle}</h4><p>{project.description}</p>
                  <div className="pill-wrap">{project.tags.map((tag) => <span className="pill" key={tag}>{tag}</span>)}</div>
                  <ul>{project.features.map((feature) => <li key={feature}><Icon name="check" />{feature}</li>)}</ul>
                  <p className="result"><strong>Result:</strong> {project.result}</p>
                  <div className="project-actions">
                    <a href={project.github} target="_blank" rel="noreferrer" className="button secondary">GitHub <Icon name="github" /></a>
                    <a href={project.demo} className="button primary">Live Demo <Icon name="external" /></a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section-pad">
          <div className="section-heading reveal"><span className="section-number">05</span><h2>Experience</h2><p>Early professional exposure, backed by hands-on projects.</p></div>
          <div className="timeline reveal">
  <div className="timeline-dot" />

  <div>
    <span className="timeline-label">
      LLM Post-Trainee (Intern)
    </span>

    <h3>Ethara AI</h3>

    <p className="experience-date">
      Feb 2026 – May 2026
    </p>

    <p>
      Assisted in the post-training, evaluation, and fine-tuning of
      Large Language Models (LLMs) to improve contextual accuracy
      and behavioral alignment.
    </p>

    <div className="pill-wrap">
      <span className="pill">LLM Evaluation</span>
      <span className="pill">Prompt Engineering</span>
      <span className="pill">Data Annotation</span>
      <span className="pill">RLHF</span>
      <span className="pill">Generative AI</span>
      <span className="pill">NLP Evaluation</span>
    </div>

    <ul className="experience-points">
      <li>Assisted in LLM post-training, evaluation, and fine-tuning workflows.</li>
      <li>Worked on data curation, cleaning, and annotation for RLHF workflows.</li>
      <li>Developed and optimized prompt engineering templates and system prompts.</li>
      <li>Collaborated with AI engineering teams to benchmark model performance.</li>
    </ul>
  </div>
</div>
        </section>

        <section id="education" className="section-pad section-muted">
          <div className="section-heading reveal"><span className="section-number">06</span><h2>Education & learning</h2><p>A foundation in software development with continuous upskilling.</p></div>
          <div className="education-grid">
            <article className="education-card reveal"><span className="year">2021 — 2026</span><h3>Integrated MCA</h3><p>Acropolis Institute of Technology & Research</p><strong>Primary academic qualification</strong></article>
            <article className="education-card reveal"><span className="year">May 2025</span><h3>Java Programming Fundamentals</h3><p>Certificate completed</p></article>
            <article className="education-card reveal"><span className="year">March 2026</span><h3>GenAI Powered Data Analytics Job Simulation</h3><p>Forage</p><small>EDA & risk profiling • AI delinquency prediction • business reporting • AI-driven collections strategy</small></article>
          </div>
        </section>

        <section className="learning section-pad">
          <div className="learning-box reveal">
            <span className="eyebrow">07 / CURRENTLY</span>
            <h2>Currently learning.<br /><span>Building. Growing.</span></h2>
            <div className="learning-list">
              <span>JavaScript</span><span>React.js</span><span>Problem solving</span><span>Technical interviews</span><span>Modern frontend development</span>
            </div>
            <p>Looking for entry-level Frontend Developer or Software Development opportunities where I can contribute, learn, and grow through real-world work.</p>
          </div>
        </section>

        <section id="contact" className="section-pad contact-section">
          <div className="section-heading reveal"><span className="section-number">08</span><h2>Let's build something together.</h2><p>Looking for an opportunity to contribute, learn, and grow through real-world projects.</p></div>
          <div className="contact-grid">
            <div className="contact-details reveal">
              <a href={email}><Icon name="mail" /><span>gunjanrawat050203@gmail.com</span></a>
              <a href="tel:8962151574"><span className="contact-symbol">☎</span><span>8962151574</span></a>
              <div><span className="contact-symbol">⌖</span><span>Indore, India</span></div>
              <a href={github} target="_blank" rel="noreferrer"><Icon name="github" /><span>github.com/gunjann05</span></a>
              <a href={linkedin} onClick={(e) => linkedin === "#" && e.preventDefault()} target="_blank" rel="noreferrer"><Icon name="linkedin" /><span>LinkedIn profile</span></a>
            </div>
            <form className="contact-form reveal" onSubmit={handleSubmit} noValidate>
              <label>Name<input name="name" required placeholder="Your name" /></label>
              <label>Email<input name="email" type="email" required placeholder="you@example.com" /></label>
              <label>Message<textarea name="message" required minLength="10" placeholder="Tell me a little about your opportunity or project..." /></label>
              <button className="button primary" type="submit">Send Message <Icon name="arrow" /></button>
              {formState === "success" && <p className="form-success">Thanks! Your message is ready — connect through email or LinkedIn to send it.</p>}
              {formState === "error" && <p className="form-error">Please check the fields above and try again.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div><strong>Gunjan Rawat</strong><span>Aspiring Frontend Developer</span></div>
        <div className="footer-links"><button onClick={() => scrollTo("home")}>Home</button><button onClick={() => scrollTo("about")}>About</button><button onClick={() => scrollTo("skills")}>Skills</button><button onClick={() => scrollTo("projects")}>Projects</button><button onClick={() => scrollTo("contact")}>Contact</button></div>
        <div className="footer-social"><a href={github} target="_blank" rel="noreferrer">GitHub</a><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={email}>Email</a></div>
        <small>© 2026 Gunjan Rawat. Built with React & GSAP.</small>
      </footer>
    </div>
  );
}

export default App;