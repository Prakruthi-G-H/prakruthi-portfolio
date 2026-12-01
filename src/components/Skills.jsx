import "./Skills.css";
import SectionNavigation from "./SectionNavigation";

function Skills() {
    return (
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
            <SectionNavigation previous="about" next="projects" />
        </section>
    );
}

export default Skills;
