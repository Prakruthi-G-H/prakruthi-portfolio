import "./SectionNavigation.css";

function SectionNavigation({ previous, next }) {
    return (
        <div className="section-navigation">

            {previous && (
                <a
                    href={`#${previous}`}
                    className="section-arrow previous-arrow"
                    aria-label="Previous section"
                >
                    <svg viewBox="0 0 32 32">
                        <path d="M22 5 L11 16 L22 27" />
                        <path d="M13 5 L2 16 L13 27" />
                    </svg>
                </a>
            )}

            {next && (
                <a
                    href={`#${next}`}
                    className="section-arrow next-arrow"
                    aria-label="Next section"
                >
                    <svg viewBox="0 0 32 32">
                        <path d="M10 5 L21 16 L10 27" />
                        <path d="M19 5 L30 16 L19 27" />
                    </svg>
                </a>
            )}

        </div>
    );
}

export default SectionNavigation;
