import "./Projects.css";
import SectionNavigation from "./SectionNavigation";

function Projects() {
    return (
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
            <SectionNavigation previous="skills" next="coding" />
        </section>
    );
}

export default Projects;
