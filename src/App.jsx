import "./App.css";


function App() {
  return (
    <>
      <nav className="nav">
  <h2>Harsha Pande</h2>

  <div className="navLinks">
    <a href="#about">About</a>
    <a href="#skills">Skills</a>
    <a href="#experience">Experience</a>
    <a href="#project">Projects</a>
    <a href="#contact">Contact</a>
  </div>
</nav>

      <section className="hero">
        <div className="profileGlow">
          <div className="profileLetter">H</div>
        </div>

        <h1>
  Harsha <span>Pande</span>
</h1>

<h2>
  Building modern web applications and transforming ideas into impactful digital experiences.
</h2>

<p className="tagline">
  Turning ideas into impactful digital products
  through modern web technologies.
</p>

<p>
  Hello, I'm Harsha Pande. I'm an MCA student and MERN Stack Developer
  building real-world web applications like Pawsathi.
</p>
        <div className="heroBtns">
          <a href="#project">View Project</a>
          <a href="#contact" className="outline">Contact Me</a>
        </div>
      </section>

      <section id="about" className="about">
        <p className="smallTitle">PROFILE & BIO</p>

        <h3>Identity & Core Vision</h3>

        <p className="aboutText">
          I am an MCA student with a strong interest in web development and software engineering. I enjoy building scalable, user-friendly, and impactful digital products using modern technologies. My goal is to continuously enhance my technical skills, contribute to meaningful projects, and grow as a full stack developer while creating solutions that make a difference.
        </p>

        <div className="stats">
          <div>
            <h4>MCA</h4>
            <p>Student</p>
          </div>

          <div>
            <h4>1</h4>
            <p>Major Project</p>
          </div>

          <div>
            <h4>MERN</h4>
            <p>Stack</p>
          </div>
        </div>
    
        <section id="skills" className="skills">
  <p className="smallTitle">TECHNICAL COMPETENCY</p>

  <h3>Skills & Expertise</h3>

  <p className="aboutText">
    Technologies and tools I use to build modern, responsive and scalable
    web applications.
  </p>

  <div className="skillGrid">
    <div className="skillCard">
      <h4>Frontend</h4>

      <ul>
        <li>HTML5</li>
        <li>CSS3</li>
        <li>JavaScript</li>
        <li>React.js</li>
        <li>Tailwind CSS</li>
      </ul>
    </div>

    <div className="skillCard">
      <h4>Backend</h4>

      <ul>
        <li>Node.js</li>
        <li>Express.js</li>
        <li>REST APIs</li>
        <li>Authentication</li>
      </ul>
    </div>

    <div className="skillCard">
      <h4>Database</h4>

      <ul>
        <li>MongoDB Atlas</li>
        <li>MongoDB Compass</li>
        <li>SQL</li>
      </ul>
    </div>

    <div className="skillCard">
      <h4>Tools</h4>

      <ul>
        <li>Git</li>
        <li>GitHub</li>
        <li>VS Code</li>
        <li>Postman</li>
      </ul>
    </div>
  </div>
</section>

<section id="education" className="education">
  <p className="smallTitle">EDUCATION</p>

  <h3>Academic Journey</h3>

  <div className="timelineCard">
    <h4>Master of Computer Applications (MCA)</h4>
    <p>PR Pote Patil College of Engineering & Management, Amravati</p>
    <span>2024 – 2026</span>
  </div>

  <div className="timelineCard">
    <h4>Bachelor of Computer Applications (BCA)</h4>
    <p>Smt. Maherbanu College of Science & Commerce, Akola</p>
    <span>2020 – 2023</span>
  </div>
</section>

<section id="experience" className="experience">
  <p className="smallTitle">INTERNSHIP EXPERIENCE</p>

  <h3>Professional Journey</h3>

  <p className="aboutText">
    Hands-on experience working in a professional environment while improving
    technical and analytical skills.
  </p>

  <div className="experienceCard">
    <span>2026</span>

    <h4>Datanova Technologies</h4>

    <h5>Data Annotation & QA Intern</h5>

    <ul>
      <li>Performed data annotation and quality assurance tasks.</li>
      <li>Validated and reviewed datasets for accuracy.</li>
      <li>Worked with project guidelines and reporting processes.</li>
      <li>Improved attention to detail and professional workflow skills.</li>
    </ul>
  </div>

  <div className="experienceCard">
  <span>Jan 2026 - Present</span>

  <h4>Software Trainee Intern</h4>

  <h5>Imagine Script Pvt. Ltd.</h5>

  <ul>
    <li>Worked on web development projects and software solutions.</li>
    <li>Gained hands-on experience in frontend and full stack development.</li>
    <li>Collaborated on project documentation, testing, and implementation.</li>
    <li>Improved problem-solving and professional software development skills.</li>
  </ul>
</div>
</section>

<section className="certifications">
  <p className="smallTitle">CERTIFICATIONS</p>

  <h3>Achievements & Certifications</h3>

  <div className="certGrid">
    <div className="certCard">
      <h4>NPTEL</h4>
      <p>Soft Skill Development (Elite)</p>
    </div>

    <div className="certCard">
      <h4>IIT Spoken Tutorial</h4>
      <p>Python Certification</p>
    </div>

    <div className="certCard">
      <h4>IIT Spoken Tutorial</h4>
      <p>Bootstrap Certification</p>
    </div>
  </div>
</section>

<section id="project" className="projects">
  <p className="smallTitle">FEATURED PROJECTS</p>

  <h3>Featured Projects & Case Studies</h3>

  <p className="aboutText">
    Projects built using modern technologies to solve real-world problems and
    create meaningful user experiences.
  </p>

  {/* Project 1 */}

  <div className="projectCard">
    <div className="projectHeader">
      <span>01</span>
      <h4>Pawsathi – Pet E-commerce Platform</h4>
    </div>

    <p>
      A full-stack MERN pet care and e-commerce platform with user, seller,
      and admin dashboards. Includes adoption, lost & found, AI guide,
      shopping, cart, orders, wishlist and reviews.
    </p>

    <div className="techStack">
      <span>React.js</span>
      <span>Node.js</span>
      <span>Express.js</span>
      <span>MongoDB Atlas</span>
      <span>Tailwind CSS</span>
      <span>REST APIs</span>
    </div>

    <div className="featureList">
  <div>✓ User Dashboard</div>
  <div>✓ Seller Dashboard</div>
  <div>✓ Admin Dashboard</div>
  <div>✓ Adoption Center</div>
  <div>✓ Lost & Found</div>
  <div>✓ AI Pet Guide</div>
  <div>✓ Wishlist</div>
  <div>✓ Reviews</div>
</div>

<div className="projectStats">
  <div>20+ Components</div>
  <div>10+ Pages</div>
  <div>3 Dashboards</div>
  <div>MERN Stack</div>
</div>

<div className="gallery">
  <div>
    <a href="/pawsathi/home.png" target="_blank">
  <img src="/pawsathi/home.png" alt="Homepage" />
</a>
    <p>Homepage</p>
    
  </div>

  <div>
    <a href="/pawsathi/admin.png" target="_blank">
    <img src="/pawsathi/admin.png" alt="Admin Dashboard" />
    </a>
    <p>Admin Dashboard</p>
  </div>

  <div>
    <a href="/pawsathi/seller.png" target="_blank">
      <img src="/pawsathi/seller.png" alt="Seller Dashboard" />
    </a>
    <p>Seller Dashboard</p>
  </div>

  <div>
    <a href="/pawsathi/adoption.png" target="_blank">
      <img src="/pawsathi/adoption.png" alt="Adoption Module" />
    </a>
    <p>Adoption Module</p>
  </div>
</div>

<div className="projectBtns">
     <button>Source Code (Private)</button>
        <button>Live Project Available</button>
    </div>
  </div>

  {/* Project 2 */}

  <div className="comingProject">
    <span>02</span>

    <h4>CollegeGPT</h4>

    <p>
      AI Academic Assistant
    </p>

    <div className="comingTag">Coming Soon</div>
  </div>

  {/* Project 3 */}

  <div className="comingProject">
    <span>03</span>

    <h4>SkillBridge</h4>

    <p>
     Student Skill Exchange Platform
    </p>

    <div className="comingTag">Coming Soon</div>
  </div>
</section>

<section id="contact" className="contact">
  <p className="smallTitle">GET IN TOUCH</p>

  <h3>Let's Connect</h3>

  <p className="aboutText">
    I'm currently looking for opportunities in Frontend Development,
    MERN Stack Development, and Software Engineering roles.
  </p>

  <div className="contactGrid">

  <div className="contactCard">
    <h4>Email</h4>
    <p>pandeyharsha321@gmail.com</p>
  </div>

  <div className="contactCard">
    <h4>Location</h4>
    <p>Amravati, Maharashtra</p>
  </div>

  <div className="contactCard">
    <h4>LinkedIn</h4>
    <p>linkedin.com/in/harsha-pande</p>
  </div>

  <div className="contactCard">
    <h4>GitHub</h4>
    <a
      href="https://github.com/Harsha2101"
      target="_blank"
      rel="noopener noreferrer"
    >
      github.com/Harsha2101
    </a>
  </div>

  <div className="contactCard">
    <h4>Portfolio</h4>
    <a
      href="https://harsha-portfolio-flax.vercel.app/"
      target="_blank"
      rel="noopener noreferrer"
    >
      View Live Portfolio
    </a>
  </div>

</div>
</section>

<footer className="footer">
  <h3>Harsha Pande</h3>

  <p>MCA Student | MERN Stack Developer</p>

  <span>
    Building modern web applications and transforming ideas into impactful digital experiences.
  </span>

  <span>
    Portfolio: harsha-portfolio-flax.vercel.app
  </span>

  <small>© 2026 Harsha Pande. All Rights Reserved.</small>
</footer>
      </section>
    </>
  );
}

export default App;