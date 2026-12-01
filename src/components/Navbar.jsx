import { useState } from "react";
import "./Navbar.css";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <nav className="navbar">

            <h2 className="logo">
                Prakruthi <span>G H</span>
            </h2>

            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
            >
                {menuOpen ? "✕" : "☰"}
            </button>

            <div className={`nav-menu ${menuOpen ? "active" : ""}`}>

                <div className="nav-links">
                    <a href="#home" onClick={closeMenu}>Home</a>
                    <a href="#about" onClick={closeMenu}>About</a>
                    <a href="#skills" onClick={closeMenu}>Skills</a>
                    <a href="#projects" onClick={closeMenu}>Projects</a>
                    <a href="#coding" onClick={closeMenu}>Coding Profiles</a>
                    <a href="#education" onClick={closeMenu}>Education</a>
                    <a href="#contact" onClick={closeMenu}>Contact</a>
                </div>

                <a
                    href="/resume/Prakruth_G_H___Resume.pdf"
                    className="resume-button"
                    download="Prakruthi_G_H_Resume.pdf"
                    onClick={closeMenu}
                >
                    Download Resume
                </a>

            </div>
        </nav>
    );
}

export default Navbar;
