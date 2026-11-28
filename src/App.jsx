
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <section className="intro" id="home">
        <div className="intro-content">
          <p className="intro-greeting">HELLO, I'M</p>

          <h1>
            Prakruthi G H
          </h1>

          <h2>Java Full Stack Developer</h2>

          <p className="intro-description">
            I enjoy building applications, exploring how things work behind the scenes, and turning what I learn into practical solutions.

            My work revolves around Java, Spring Boot, databases, and web technologies. I'm always curious to learn something new and put my knowledge into practice.
          </p>

          <div className="intro-buttons">
            <a href="#projects" className="primary-button">
              View My Projects
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me
            </a>
          </div>
        </div>

        {/* <div className="intro-image">
          <div className="image-placeholder">
            <img
  src="/images/profile.jpeg"
  alt="Prakruthi G H"
  className="profile-photo"
/>
          </div>
        </div> */}

<div className="intro-image">
  <img
    src="/images/profile-cutout.png"
    alt="Prakruthi G H"
    className="profile-photo"
  />
</div>

      </section>
      
{/* About Section */}
<section className="about" id="about">
  <div className="section-heading">
    <p className="section-label">GET TO KNOW ME</p>
    <h2>About Me</h2>
    <div className="heading-line"></div>
  </div>

  <div className="about-content">
    <div className="about-text">
      <h3>Curious by nature. Developer by choice.</h3>

      <p>
   I'm an engineering graduate who found an interest in building software applications.
      </p>

      <p>
         I enjoy working with Java and backend technologies, understanding application workflows, connecting databases, and creating functional web experiences.
      </p>

      <p>
        I believe in learning by doing, improving through practice, and growing with every project I build.
      </p>

      <a href="#projects" className="primary-button">
        Explore My Work
      </a>
    </div>
{/* 
    <div className="about-details">
      <div className="detail-card">
        <span className="detail-number">01</span>
        <h4>Backend Development</h4>
        <p>Java, Spring Boot, REST APIs</p>
      </div>
       
<div className="detail-card">
  <span className="detail-number">02</span>
  <h4>Frontend Development</h4>
  <p>HTML, CSS, JavaScript, React basics</p>
</div>

      <div className="detail-card">
        <span className="detail-number">03</span>
        <h4>Database Management</h4>
        <p>SQL, MySQL, Spring Data JPA</p>
      </div>

      <div className="detail-card">
        <span className="detail-number">04</span>
        <h4>Continuous Learning</h4>
        <p>Building projects and improving my skills</p>
      </div> */}
    {/* </div> */}
  </div>
</section>

<section className="skills" id="skills">
  <div className="section-heading">
    <p className="section-label">WHAT I WORK WITH</p>
    <h2>My Skills</h2>
    <p className="skills-intro">
      Technologies and concepts I'm learning and using to build web applications.
    </p>
  </div>

  <div className="skills-grid">
    <div className="skill-card">
      <div className="skill-icon">🎨</div>
      <h3>Programming</h3>
      <div className="skill-tags">
        <span>Java</span>
        <span>JavaScript</span>
        <span>SQL</span>
        <span>Python</span>
      </div>
    </div>

    <div className="skill-card">
      <div className="skill-icon">💻</div>
      <h3>Frontend Development</h3>
      <div className="skill-tags">
        <span>HTML5</span>
        <span>CSS3</span>
        <span>JavaScript</span>
        <span>React.js (Basic)</span>
      </div>
    </div>

    <div className="skill-card">
      <div className="skill-icon">⚙️</div>
      <h3>Backend Development</h3>
      <div className="skill-tags">
        <span>Java</span>
        <span>JDBC</span>
        <span>Servlets</span>
        <span>JSP</span>
        <span>Spring Boot</span>
        <span>Hibernate</span>
        <span>REST APIs</span>
      </div>
    </div>

    <div className="skill-card">
      <div className="skill-icon">🗄️</div>
      <h3>Database Management</h3>
      <div className="skill-tags">
        <span>SQL</span>
        <span>MySQL</span>
        <span>Spring Data JPA</span>
        <span>Oracle SQL</span>
      </div>
    </div>

    <div className="skill-card">
      <div className="skill-icon">🧠</div>
      <h3>Core Concepts</h3>
      <div className="skill-tags">
        <span>OOP</span>
        <span>Collections</span>
        <span>Exception Handling</span>
        <span>Multithreading</span>
        <span>MVC</span>
        <span>CRUD</span>
        <span>DSA</span>
      </div>
    </div>

    <div className="skill-card">
      <div className="skill-icon">🛠️</div>
      <h3>Tools & IDEs</h3>
      <div className="skill-tags">
        <span>Eclipse</span>
        <span>Spring Tool Suite (STS)</span>
        <span>VS Code</span>
        <span>Maven</span>
        <span>Apache Tomcat</span>
        <span>Postman</span>
        <span>Git</span>
        <span>GitHub</span>
        <span>MySQL Workbench</span>
      </div>
    </div>
  </div>
</section>


 
{/* Projects Section */}
<section className="projects" id="projects">
  <div className="section-heading">
    <p className="section-label">MY RECENT WORK</p>
    <h2>Featured Projects</h2>
    <div className="heading-line"></div>
    <p className="projects-intro">
      A selection of projects I've built while developing
      my software development skills.
    </p>
  </div>

  <div className="projects-grid">
    <article className="project-card">
      <div className="project-top">
        <span className="project-number">01</span>
        <span className="project-type">Backend Application</span>
      </div>

      <h3>Employee Management System</h3>

      <p>
        A database-driven application for managing employee
        information, built using Java and Spring Boot.
      </p>

      <div className="project-tags">
        <span>Java</span>
        <span>Spring Boot</span>
        <span>Spring Data JPA</span>
        <span>MySQL</span>
      </div>

      <a
        href="https://github.com/Prakruthi-G-H"
        target="_blank"
        rel="noreferrer"
        className="project-link"
      >
        View on GitHub ↗
      </a>
    </article>

    <article className="project-card">
      <div className="project-top">
        <span className="project-number">02</span>
        <span className="project-type">Web Application</span>
      </div>

      <h3>E-Commerce Web App</h3>

      <p>
        A web application project focused on online shopping
        features and learning full-stack development.
      </p>

      <div className="project-tags">
        <span>Java</span>
        <span>Spring Boot</span>
        <span>SQL</span>
        <span>HTML & CSS</span>
      </div>

      <a
        href="https://github.com/Prakruthi-G-H"
        target="_blank"
        rel="noreferrer"
        className="project-link"
      >
        View on GitHub ↗
      </a>
    </article>

    <article className="project-card">
      <div className="project-top">
        <span className="project-number">03</span>
        <span className="project-type">Frontend Project</span>
      </div>

      <h3>Password Generator</h3>

      <p>
        A web tool for generating passwords with a simple
        interface, built to practise JavaScript fundamentals.
      </p>

      <div className="project-tags">
        <span>HTML5</span>
        <span>CSS3</span>
        <span>JavaScript</span>
      </div>

      <a
        href="https://github.com/Prakruthi-G-H"
        target="_blank"
        rel="noreferrer"
        className="project-link"
      >
        View on GitHub ↗
      </a>
    </article>
  </div>
</section>

{/* Coding Profiles Section */}
<section className="coding" id="coding">
  <div className="section-heading">
    <p className="section-label">FIND ME ONLINE</p>
    <h2>Coding Profiles</h2>
    <div className="heading-line"></div>
    <p className="coding-intro">
      Connect with me and explore my coding journey.
    </p>
  </div>

  <div className="coding-grid">
    <a
      href="https://github.com/Prakruthi-G-H"
      target="_blank"
      rel="noreferrer"
      className="coding-card"
    >
      <h3>GitHub</h3>
      <p>Explore my projects and source code.</p>
      <span>Visit Profile ↗</span>
    </a>

    <a
      href="https://www.hackerrank.com/prakruthigh28"
      target="_blank"
      rel="noreferrer"
      className="coding-card"
    >
      <h3>HackerRank</h3>
      <p>Explore my programming practice and challenges.</p>
      <span>Visit Profile ↗</span>
    </a>

    <a
      href="https://linkedin.com/in/prakruthi-g-h"
      target="_blank"
      rel="noreferrer"
      className="coding-card"
    >
      <h3>LinkedIn</h3>
      <p>Connect with me professionally.</p>
      <span>Visit Profile ↗</span>
    </a>
  </div>
</section>

{/* Education Section */}
<section className="education" id="education">
  <div className="section-heading">
    <p className="section-label">MY ACADEMIC JOURNEY</p>
    <h2>Education</h2>
    <div className="heading-line"></div>
  </div>

  <div className="education-list">

    <div className="education-card">
      <span className="education-year">2019 – 2023</span>
      <h3>Bachelor of Engineering – Electrical and Electronics Engineering</h3>
      <h4>NIE Institute of Technology, Mysuru</h4>
      <p>CGPA: 7.77</p>
    </div>

    <div className="education-card">
      <span className="education-year">2018 – 2019</span>
      <h3>Pre-University Course (PUC)</h3>
      <h4>Sri Adichunchanagiri PU College</h4>
      <p>Percentage: 86.83%</p>
    </div>

    <div className="education-card">
      <span className="education-year">2016 – 2017</span>
      <h3>SSLC</h3>
      <h4>Sri Adichunchanagiri High School</h4>
      <p>Percentage: 90.72%</p>
    </div>

  </div>
</section>


{/* Contact Section */}
<section className="contact" id="contact">
  <div className="section-heading">
    <p className="section-label">GET IN TOUCH</p>
    <h2>Contact Me</h2>
    <div className="heading-line"></div>
  </div>

  <p className="contact-description">
    I'm always interested in learning, collaborating, and
    exploring new opportunities. Feel free to connect with me!
  </p>

  <div className="contact-grid">
    <a href="mailto:prakruthigh286@gmail.com" className="contact-card">
      <span className="contact-icon">✉</span>
      <h3>Email</h3>
      <p>Send me an email</p>
    </a>

    <a
      href="https://linkedin.com/in/prakruthi-g-h"
      target="_blank"
      rel="noreferrer"
      className="contact-card"
    >
      <span className="contact-icon">in</span>
      <h3>LinkedIn</h3>
      <p>Let's connect professionally</p>
    </a>

    <a
      href="https://github.com/Prakruthi-G-H"
      target="_blank"
      rel="noreferrer"
      className="contact-card"
    >
      <span className="contact-icon">⌘</span>
      <h3>GitHub</h3>
      <p>Explore my projects</p>
    </a>
  </div>
</section>

{/* Footer */}
<footer className="footer">
  <p>© 2026 Prakruthi G H. All rights reserved.</p>
  <a href="#home">Back to Top ↑</a>
</footer>


    </>
  );
}

export default App;
