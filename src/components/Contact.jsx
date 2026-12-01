import "./Contact.css";

function Contact() {
    return (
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

                <a
                    href="mailto:prakruthigh286@gmail.com"
                    className="contact-card"
                >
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
    );
}

export default Contact;
