import "./Navbar.css";

function Navbar() {

    return (
        <nav className="navbar">

            <h2 className="logo">
                Prakruthi <span>G H</span>
            </h2>

            <div className="nav-links">

                <a href="#home">Home</a>

                <a href="#about">About</a>

                <a href="#skills">Skills</a>

                <a href="#projects">Projects</a>

                <a href="#contact">Contact</a>
                <a href="#coding">Coding Profiles</a>

                <a href="#education">Education</a>
            </div>

      <a
  href="/resume/Prakruthi_G_H___Resume.pdf"
  className="resume-button"
  download="Prakruthi_G_H_Resume.pdf"
>
  Download Resume
</a>
{/* <a
  href="/resume/Prakruthi_G_H___Resume.pdf"
  className="resume-button"
  target="_blank"
  rel="noreferrer"
>
  View Resume
</a> */}

        </nav>
    );

}

export default Navbar;