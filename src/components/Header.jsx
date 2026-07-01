import { useEffect } from 'react';

function Header({ isMenuOpen, toggleMenu, closeMenu }) {
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 700) {
                closeMenu();
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [closeMenu]);

    return (
        <header>
            <div className="topper-section">
                <div className="logo">
                    <h3>Ruthhhs</h3>
                </div>

                <nav className={`nav-head ${isMenuOpen ? 'active' : ''}`} id="navHead">
                    <ul>
                        <li><a href="#home" className="nav-link" onClick={closeMenu}>Home</a></li>
                        <li><a href="#about" className="nav-link" onClick={closeMenu}>About</a></li>
                        <li><a href="#projects" className="nav-link" onClick={closeMenu}>Projects</a></li>
                        <li><a href="#contact" className="nav-link" onClick={closeMenu}>Contact</a></li>
                    </ul>
                </nav>

                <button
                    type="button"
                    className={`hamburger ${isMenuOpen ? 'active' : ''}`}
                    id="hamburger"
                    aria-label="Toggle navigation menu"
                    aria-expanded={isMenuOpen}
                    aria-controls="navHead"
                    onClick={toggleMenu}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </header>
    );
}

export default Header