import "./Home.css";
import SectionNavigation from "./SectionNavigation";

function Home() {
    return (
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

            <div className="intro-image">
                <img
                    src="/images/profile-cutout.png"
                    alt="Prakruthi G H"
                    className="profile-photo"
                />
            </div>
            <SectionNavigation next="about" />
        </section>
    );
}

export default Home;
