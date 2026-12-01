import "./About.css";
import SectionNavigation from "./SectionNavigation";

function About() {
    return (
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
                
            </div>
            <SectionNavigation previous="home" next="skills" />  
        </section>
        
    );
}

export default About;
