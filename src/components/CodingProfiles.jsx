import "./CodingProfiles.css";
import SectionNavigation from "./SectionNavigation";

function CodingProfiles() {
    return (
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
            <SectionNavigation previous="projects" next="education" />
        </section>
    );
}

export default CodingProfiles;
