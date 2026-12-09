import React, { useState } from "react";
import "./App.css";

const GITHUB_URL = "https://github.com/maneshvedpathak307-sys";
const LINKEDIN_URL = "https://www.linkedin.com/in/maneshvedpathak";

const EMAIL = "maneshvedpathak2004@gmail.com";
const PHONE = "+919850492485";

/* =========================================
   CERTIFICATE URL
========================================= */

const getCertificateUrl = (fileName) => {
  const configuredBase = (process.env.PUBLIC_URL || "").replace(/\/+$/, "");

  const currentBase =
    window.location.pathname.startsWith("/Portfolio")
      ? "/Portfolio"
      : "";

  const basePath = configuredBase || currentBase;

  return `${basePath}/certificates/${encodeURIComponent(fileName)}`;
};

/* =========================================
   PROJECTS - TOTAL 08
========================================= */

const projects = [
  {
    number: "01",
    title: "HealthCare",
    category: "HEALTHCARE APPLICATION",
    description:
      "A role-based hospital management application designed to manage patients, doctors, departments and appointments.",
    features: [
      "Admin, Doctor & Patient",
      "JWT Authentication",
      "Appointment Management",
    ],
    stack: ["Java", "Spring Boot", "React", "MySQL"],
    style: "hospital",
    liveDemo: "https://mv-hospital.vercel.app",
    repository:
      "https://github.com/maneshvedpathak307-sys/HealthCare",
  },
  {
    number: "02",
    title: "EmployeeHub",
    category: "BUSINESS APPLICATION",
    description:
      "A full-stack employee management platform for managing workforce information and administrative operations.",
    features: [
      "Employee Management",
      "Attendance & Leave",
      "Payroll & Reports",
    ],
    stack: ["Java", "Spring Boot", "React", "MySQL"],
    style: "employee",
    liveDemo: "https://mv-employee.vercel.app",
    repository:
      "https://github.com/maneshvedpathak307-sys/EmployeeHub",
  },
  {
    number: "03",
    title: "Resume Builder",
    category: "PRODUCTIVITY APPLICATION",
    description:
      "A resume creation application with customizable templates, resume preview and PDF download.",
    features: [
      "Resume Creation",
      "Multiple Templates",
      "PDF Download",
    ],
    stack: ["Java", "Spring Boot", "React", "MySQL"],
    style: "resume",
    liveDemo: "https://mv-resumebuilder.vercel.app",
    repository:
      "https://github.com/maneshvedpathak307-sys/Resume-Builder",
  },
  {
    number: "04",
    title: "FreshNest",
    category: "CHICKEN DELIVERY APPLICATION",
    description:
      "An online chicken ordering and delivery application with customer and admin workflows.",
    features: [
      "Product Browsing & Cart",
      "Order Management",
      "Admin Reports",
    ],
    stack: ["Java", "Spring Boot", "React", "MySQL"],
    style: "delivery",
    liveDemo: "https://mv-chicken.vercel.app",
    repository:
      "https://github.com/maneshvedpathak307-sys/FreshNest",
  },
  {
    number: "05",
    title: "ScholarConnect",
    category: "EDUCATION APPLICATION",
    description:
      "A full-stack PG Scholarship Management Portal that helps students discover scholarships, check eligibility, submit applications and track application status.",
    features: [
      "Admin & Student Portals",
      "Scholarship Application Management",
      "Document Verification & PDF Reports",
    ],
    stack: [
      "Java 21",
      "Spring Boot",
      "React.js",
      "MySQL",
      "Spring Security",
      "JWT",
    ],
    style: "scholar",
    liveDemo: "https://mv-scholarconnect.vercel.app",
    repository:
      "https://github.com/maneshvedpathak307-sys/ScholarConnect",
  },

  /* =========================================
     NEW PROJECT 06 - AUTHSPACE
  ========================================= */

  {
    number: "06",
    title: "AuthSpace",
    category: "AUTHENTICATION APPLICATION",
    description:
      "A secure email authentication system that provides user registration, email OTP verification, login and password recovery functionality.",
    features: [
      "Email OTP Verification",
      "Secure JWT Authentication",
      "Forgot & Reset Password",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "React.js",
      "MySQL",
      "Spring Security",
      "JWT",
    ],
    style: "auth",
    liveDemo: "https://mv-email.vercel.app",
    repository:
      "https://github.com/maneshvedpathak307-sys/AuthSpace-Email_Authentication_System",
  },

  /* =========================================
     NEW PROJECT 07 - VELORA
  ========================================= */

  {
    number: "07",
    title: "Velora",
    category: "CAR RENTAL APPLICATION",
    description:
      "A full-stack car rental management platform where customers can explore vehicles, check availability and manage rental bookings.",
    features: [
      "Car Browsing & Details",
      "Online Rental Booking",
      "Admin & Booking Management",
    ],
    stack: [
      "Java 21",
      "Spring Boot",
      "React.js",
      "PostgreSQL",
      "Spring Security",
      "JWT",
    ],
    style: "car",
    liveDemo: "https://mv-carrental.vercel.app/",
    repository:
      "https://github.com/maneshvedpathak307-sys/Velora",
  },

  /* =========================================
     NEW PROJECT 08 - GROCIFY
  ========================================= */

  {
    number: "08",
    title: "Grocify",
    category: "GROCERY E-COMMERCE APPLICATION",
    description:
      "A modern online grocery shopping application that allows customers to explore grocery products, manage their cart and place orders conveniently.",
    features: [
      "Grocery Product Browsing",
      "Shopping Cart & Orders",
      "Admin Product Management",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "React.js",
      "MySQL",
      "REST APIs",
    ],
    style: "grocery",
    liveDemo: "https://mv-grocify.vercel.app/products",
    repository:
      "https://github.com/maneshvedpathak307-sys/Grocify",
  },
];

/* =========================================
   SKILLS
========================================= */

const skills = [
  {
    title: "Programming",
    items: ["Java", "JavaScript", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Frontend",
    items: ["React.js", "HTML5", "CSS3"],
  },
  {
    title: "Backend",
    items: ["Spring Boot", "Spring Security", "REST APIs", "JWT"],
  },
  {
    title: "Database",
    items: ["MySQL", "PostgreSQL"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Postman", "VS Code", "IntelliJ IDEA"],
  },
  {
    title: "Core Concepts",
    items: [
      "OOP",
      "CRUD",
      "Authentication",
      "Role-Based Access Control",
    ],
  },
];

/* =========================================
   CERTIFICATIONS
========================================= */

const certifications = [
  {
    number: "01",
    title: "Getting Started with Full Stack Java Development",
    issuer: "Full Stack Java Development",
    date: "29 September 2026",
    credential: "Certificate Code: 10807109",
    category: "JAVA DEVELOPMENT",
    logo: "java",
    fileName: "Java_Certificate.pdf",
  },
  {
    number: "02",
    title: "SQL (Advanced)",
    issuer: "HackerRank",
    date: "26 October 2026",
    credential: "Certificate ID: IDFCC408A4CC9E",
    category: "DATABASE",
    logo: "sql",
    fileName: "SQL_Certificate.pdf",
  },
  {
    number: "03",
    title: "Spring 5 Basics with Spring Boot",
    issuer: "Infosys Springboard",
    date: "30 October 2026",
    credential: "Course Completion Certificate",
    category: "BACKEND DEVELOPMENT",
    logo: "spring",
    fileName: "Spring_Certificate.pdf",
  },
  {
    number: "04",
    title: "React JS in Hindi",
    issuer: "Great Learning",
    date: "30 October 2026",
    credential: "Course Completion Certificate",
    category: "FRONTEND DEVELOPMENT",
    logo: "react",
    fileName: "React_Certificate.pdf",
    verificationUrl:
      "https://www.mygreatlearning.com/certificate/UXMWPCPR",
  },
];

/* =========================================
   TECHNOLOGY LOGOS
========================================= */

function TechnologyLogo({ type }) {
  if (type === "react") {
    return (
      <svg viewBox="0 0 100 100" role="img" aria-label="React logo">
        <g fill="none" stroke="currentColor" strokeWidth="4">
          <ellipse cx="50" cy="50" rx="43" ry="16" />
          <ellipse cx="50" cy="50" rx="43" ry="16"
            transform="rotate(60 50 50)" />
          <ellipse cx="50" cy="50" rx="43" ry="16"
            transform="rotate(120 50 50)" />
        </g>
        <circle cx="50" cy="50" r="7" fill="currentColor" />
      </svg>
    );
  }

  if (type === "spring") {
    return (
      <svg viewBox="0 0 100 100" role="img" aria-label="Spring logo">
        <path
          fill="currentColor"
          d="M84 13C55 15 28 20 17 42c-9 18 1 37 19 40 19 3 37-13 42-35 2-10 5-23 6-34ZM28 72c10-18 24-30 43-42C51 39 37 52 25 69c-3 4-5 8-7 13 4-3 7-6 10-10Z"
        />
        <path
          d="M22 82c9-20 25-34 49-49"
          fill="none"
          stroke="#0d1b2e"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "sql") {
    return (
      <svg viewBox="0 0 100 100" role="img" aria-label="SQL database logo">
        <ellipse cx="50" cy="22" rx="31" ry="12" fill="currentColor" />
        <path
          d="M19 22v49c0 7 14 13 31 13s31-6 31-13V22"
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
        />
        <path
          d="M19 45c0 7 14 13 31 13s31-6 31-13M19 68c0 7 14 13 31 13s31-6 31-13"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" role="img" aria-label="Java coffee cup logo">
      <path
        d="M24 39h45v23c0 13-10 22-23 22S24 75 24 62V39Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M69 45h8c14 0 13 20-2 20h-7M19 88h59"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M35 29c-8-9 7-11 0-21M50 29c-8-9 7-11 0-21M65 29c-8-9 7-11 0-21"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* =========================================
   PROJECT PREVIEW
========================================= */

function ProjectPreview({ project }) {
  const names = {
    hospital: "HealthCare",
    employee: "EmployeeHub",
    resume: "Resume Builder",
    delivery: "FreshNest",
    scholar: "ScholarConnect",
    auth: "AuthSpace",
    car: "Velora",
    grocery: "Grocify",
  };

  return (
    <div className={`project-visual ${project.style}`}>
      <div className="project-preview-heading">
        <strong>{names[project.style]}</strong>
        <span>UI PREVIEW</span>
      </div>

      <div className="preview-window">

        {/* DASHBOARD PROJECTS */}

        {["hospital", "employee", "scholar"].includes(project.style) && (
          <>
            <div className="preview-menu">
              {project.style === "hospital"
                ? "Overview　 Doctors　 Patients　 Appointments"
                : project.style === "employee"
                ? "Dashboard　 Employees　 Attendance　 Payroll"
                : "Dashboard　 Scholarships　 Applications　 Reports"}
            </div>

            <h4>
              {project.style === "hospital"
                ? "Hospital dashboard"
                : project.style === "employee"
                ? "Workforce overview"
                : "Scholarship dashboard"}
            </h4>

            <div className="preview-stats">
              {(project.style === "hospital"
                ? [["248", "Patients"], ["24", "Doctors"], ["36", "Visits"]]
                : project.style === "employee"
                ? [["156", "Employees"], ["142", "Present"], ["14", "On leave"]]
                : [["24", "Scholarships"], ["156", "Applications"], ["32", "Pending"]]
              ).map(([value, label]) => (
                <b key={label}>
                  {value}
                  <small>{label}</small>
                </b>
              ))}
            </div>

            <p>
              {project.style === "hospital"
                ? "Upcoming appointments　 • Patient consultation　 • Doctor appointment"
                : project.style === "employee"
                ? "Employee records　 • Attendance　 • Payroll reports"
                : "Student applications　 • Document verification　 • Status tracking"}
            </p>

            {project.style === "employee" && (
              <div className="chart-bars">
                <i /><i /><i /><i /><i /><i /><i />
              </div>
            )}
          </>
        )}

        {/* RESUME BUILDER */}

        {project.style === "resume" && (
          <div className="resume-mini">
            <b>PROFESSIONAL RESUME</b>
            <hr />
            <strong>Manesh Vedpathak</strong>
            <p>EDUCATION</p>
            <span />
            <span className="short" />
            <p>TECHNICAL SKILLS</p>
            <small>Java　 React　 SQL</small>
            <p>PROJECT EXPERIENCE</p>
            <span />
            <span className="short" />
          </div>
        )}

        {/* FRESHNEST */}

        {project.style === "delivery" && (
          <div className="delivery-mini">
            <div>
              <small>FRESH • QUALITY • FAST</small>
              <h3>
                Good food,
                <br />
                delivered fresh.
              </h3>
              <p>Explore products and place your order.</p>
            </div>

            <div className="food-icons">
              <b>🍗<small>Fresh Chicken</small></b>
              <b>🛒<small>Your Basket</small></b>
            </div>
          </div>
        )}

        {/* AUTHSPACE */}

        {project.style === "auth" && (
          <div className="auth-mini">
            <div className="auth-icon">🔐</div>
            <small>WELCOME TO AUTHSPACE</small>
            <h3>Secure Login</h3>
            <p>Email Address</p>
            <div className="auth-input">user@example.com</div>
            <p>Password</p>
            <div className="auth-input">••••••••••</div>
            <div className="auth-button">Sign In →</div>
            <small className="auth-bottom">
              Secure Authentication • Email OTP
            </small>
          </div>
        )}

        {/* VELORA */}

        {project.style === "car" && (
          <div className="car-mini">
            <small>PREMIUM CAR RENTAL</small>
            <h3>Drive Your Dreams.</h3>
            <p>Find the perfect car for your next journey.</p>

            <div className="car-preview-image">
              <span>🚘</span>
            </div>

            <div className="car-preview-footer">
              <b>Explore Vehicles</b>
              <span>Book Now ↗</span>
            </div>
          </div>
        )}

        {/* GROCIFY */}

        {project.style === "grocery" && (
          <div className="grocery-mini">
            <small>FRESH GROCERIES • EASY SHOPPING</small>
            <h3>Freshness at your doorstep.</h3>
            <p>Shop everyday essentials online.</p>

            <div className="grocery-products">
              <span>🥦<small>Vegetables</small></span>
              <span>🍎<small>Fruits</small></span>
              <span>🥛<small>Dairy</small></span>
              <span>🍞<small>Bakery</small></span>
            </div>

            <div className="grocery-preview-footer">
              <b>Explore Products</b>
              <span>🛒 Shop Now</span>
            </div>
          </div>
        )}
      </div>

      <span className="project-category">{project.category}</span>
    </div>
  );
}

/* =========================================
   PROJECT CARD
========================================= */

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <ProjectPreview project={project} />

      <div className="project-body">
        <span className="project-number">
          {project.number} / PROJECT
        </span>

        <h3>{project.title}</h3>
        <p>{project.description}</p>

        <ul>
          {project.features.map((feature) => (
            <li key={feature}>↗ {feature}</li>
          ))}
        </ul>

        <div className="project-stack">
          {project.stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="project-actions">
          <a
            className="project-action project-live-link"
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Demo ↗
          </a>

          <a
            className="project-action project-github-link"
            href={project.repository}
            target="_blank"
            rel="noopener noreferrer"
          >
            Source Code ↗
          </a>
        </div>
      </div>
    </article>
  );
}

/* =========================================
   CERTIFICATION CARD
========================================= */

function CertificationCard({ certificate }) {
  const certificateUrl = getCertificateUrl(certificate.fileName);

  return (
    <article className="certificate-card">
      <div className="certificate-top">
        <span className="certificate-number">
          CERTIFICATE / {certificate.number}
        </span>

        <span className="certificate-index">
          {certificate.number}
        </span>
      </div>

      <div className={`certificate-logo ${certificate.logo}`}>
        <TechnologyLogo type={certificate.logo} />
      </div>

      <span className="certificate-category">
        {certificate.category}
      </span>

      <h3>{certificate.title}</h3>

      <p className="certificate-issuer">
        {certificate.issuer}
      </p>

      <div className="certificate-footer">
        <div>
          <small>COMPLETED</small>
          <strong>{certificate.date}</strong>
        </div>

        <span className="certificate-verified">
          ✓ CERTIFICATE
        </span>
      </div>

      <p className="certificate-credential">
        {certificate.credential}
      </p>

      <div className="certificate-actions">
        <a
          className="certificate-action certificate-view-link"
          href={certificateUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${certificate.title} certificate`}
        >
          View Certificate ↗
        </a>
      </div>

      {certificate.verificationUrl && (
        <a
          className="certificate-verification-link"
          href={certificate.verificationUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Verify certificate ↗
        </a>
      )}
    </article>
  );
}

/* =========================================
   CONTACT SOCIAL LINKS
========================================= */

function ContactSocialLinks() {
  return (
    <div className="contact-social-links">
      <a
        className="contact-social-link"
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit my GitHub profile"
      >
        <span className="social-symbol github-symbol">
          <svg
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.62 1.23 3.26.94.1-.73.39-1.23.71-1.52-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.56 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.16 1.78 1.16 3 0 4.29-2.62 5.23-5.11 5.51.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
            />
          </svg>
        </span>

        <span>
          <strong>GitHub</strong>
          <small>View my repositories</small>
        </span>

        <b>↗</b>
      </a>

      <a
        className="contact-social-link"
        href={LINKEDIN_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="social-symbol">in</span>

        <span>
          <strong>LinkedIn</strong>
          <small>Connect with me</small>
        </span>

        <b>↗</b>
      </a>
    </div>
  );
}

/* =========================================
   MAIN APP
========================================= */

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const resumeUrl = `${process.env.PUBLIC_URL || ""}/Resume.pdf`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">

      {/* NAVBAR */}

      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          MV<span>.</span>
        </a>

        <button
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          type="button"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="main-navigation"
          className={`nav-links ${menuOpen ? "mobile-open" : ""}`}
          aria-label="Main navigation"
        >
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#education" onClick={closeMenu}>Education</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Contact ↗
          </a>
        </nav>
      </header>

      <main>

        {/* HERO */}

        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="status-dot" />
              OPEN TO ENTRY-LEVEL OPPORTUNITIES
            </div>

            <p className="eyebrow">HELLO, WORLD! I'M</p>

            <h1>
              Manesh
              <br />
              <span>Vedpathak.</span>
            </h1>

            <h2>Java Full Stack Developer</h2>

            <p className="hero-description">
              I build practical web applications using Java, Spring Boot,
              React.js and MySQL, with a focus on secure APIs and
              user-friendly experiences.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore My Work
              </a>

              <a
                className="button button-secondary"
                href={resumeUrl}
                download="Resume.pdf"
              >
                Download Resume
              </a>
            </div>

            <div className="social-links">
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>

              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>

              <a href={`mailto:${EMAIL}`}>Email ↗</a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="profile-card">
              <div className="profile-top">
                <i /><i /><i />
                <span>developer.profile</span>
              </div>

              <div className="code-art">
                <p><em>const</em> developer = {"{"}</p>

                <p className="indent">
                  name: <b>"Manesh Vedpathak"</b>,
                </p>

                <p className="indent">
                  role: <b>"Java Developer"</b>,
                </p>

                <p className="indent">
                  frontend: <strong>"React"</strong>,
                </p>

                <p className="indent">
                  backend: <strong>"Spring Boot"</strong>,
                </p>

                <p className="indent">
                  database: <b>"MySQL"</b>
                </p>

                <p>{"};"}</p>

                <p className="comment">
                  {"// Building something useful..."}
                </p>
              </div>

              <div className="tech-cloud">
                <span>Java</span>
                <span>Spring Boot</span>
                <span>React.js</span>
                <span>MySQL</span>
              </div>
            </div>
          </div>
        </section>

        {/* QUICK STATS */}

        <section className="quick-stats">
          <div>
            <strong>{String(projects.length).padStart(2, "0")}</strong>
            <span>PROJECTS</span>
          </div>

          <div>
            <strong>Java</strong>
            <span>BACKEND</span>
          </div>

          <div>
            <strong>React</strong>
            <span>FRONTEND</span>
          </div>

          <div>
            <strong>MySQL</strong>
            <span>DATABASE</span>
          </div>
        </section>

        {/* ABOUT */}

        <section className="section content-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">A LITTLE ABOUT ME</p>

            <h2>
              Turning ideas into <span>web applications.</span>
            </h2>
          </div>

          <div className="about-content">
            <p>
              I am a Computer Application graduate aspiring to build a career
              as a Java Full Stack Developer. I enjoy developing complete web
              applications, from React interfaces to Spring Boot REST APIs
              and database integration.
            </p>

            <p>
              Through my projects, I have worked with authentication, CRUD
              operations, role-based access control and responsive UI design.
              I am continuously improving my skills and looking for an
              opportunity to contribute to a development team.
            </p>

            <a className="text-link" href="#contact">
              Let's connect ↗
            </a>
          </div>
        </section>

        {/* SKILLS */}

        <section className="section content-section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">MY TOOLKIT</p>

            <h2>
              Technical <span>skills.</span>
            </h2>

            <p className="section-subtitle">
              Technologies and concepts I use to build web applications.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <article className="skill-card" key={skill.title}>
                <h3>{skill.title}</h3>

                <div className="skill-tags">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS - 08 */}

        <section className="section content-section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">SELECTED WORK</p>

            <h2>
              Projects I've <span>built.</span>
            </h2>

            <p className="section-subtitle">
              Explore my eight deployed applications. Open a live demo to
              experience each project or view its source code on GitHub.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.number}
                project={project}
              />
            ))}
          </div>
        </section>

        {/* EDUCATION AND CERTIFICATIONS */}

        <section className="section content-section" id="education">
          <div className="section-heading">
            <p className="eyebrow">MY BACKGROUND</p>

            <h2>
              Education &amp; <span>certifications.</span>
            </h2>

            <p className="section-subtitle">
              My academic qualifications and professional learning
              achievements.
            </p>
          </div>

          <div className="timeline">
            <article className="timeline-item">
              <span className="timeline-marker" />

              <div>
                <p className="timeline-date">2025</p>

                <h3>
                  Bachelor of Computer Applications (BCA)
                </h3>

                <p>
                  P.D.E.A. Waghire College of Arts, Commerce &amp; Science
                </p>

                <p className="muted">
                  Savitribai Phule Pune University
                </p>
              </div>
            </article>
          </div>

          <div className="certificates-heading">
            <div>
              <p className="eyebrow">PROFESSIONAL DEVELOPMENT</p>

              <h3>
                My <span>certificates.</span>
              </h3>

              <p>
                Certifications demonstrating my continuous learning across
                Java, SQL, Spring Boot and React.js.
              </p>
            </div>

            <span className="certificate-count">
              {String(certifications.length).padStart(2, "0")} CERTIFICATES
            </span>
          </div>

          <div className="certificates-grid">
            {certifications.map((certificate) => (
              <CertificationCard
                key={certificate.number}
                certificate={certificate}
              />
            ))}
          </div>
        </section>

        {/* CONTACT */}

        <section className="contact-section section" id="contact">
          <p className="eyebrow">HAVE AN OPPORTUNITY?</p>

          <h2>
            Let's build something <span>great together.</span>
          </h2>

          <p>
            I am interested in entry-level Java Full Stack Developer
            opportunities. Feel free to connect with me.
          </p>

          <a className="button button-primary" href={`mailto:${EMAIL}`}>
            Get In Touch ↗
          </a>

          <div className="contact-details">
            <a href={`mailto:${EMAIL}`}>
              ✉ {EMAIL}
            </a>

            <a href={`tel:${PHONE}`}>
              ☎ +91 {PHONE.slice(3, 5)} {PHONE.slice(5, 9)} {PHONE.slice(9)}
            </a>
          </div>

          <div className="contact-divider">
            <span>LET'S CONNECT</span>
          </div>

          <ContactSocialLinks />
        </section>
      </main>

      {/* FOOTER */}

      <footer className="footer">
        <p>
          Designed &amp; built by <strong>Manesh Vedpathak</strong>.
        </p>
      </footer>
    </div>
  );
}

export default App;