import "./Education.css";
import SectionNavigation from "./SectionNavigation";

function Education() {
    return (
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
            <SectionNavigation previous="coding" next="contact" />
        </section>
    );
}

export default Education;
