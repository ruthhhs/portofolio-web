import { useEffect, useState } from 'react';
import { initScript } from './script.js';

// components
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './components/Home.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Wave from './components/Wave.jsx';

function App() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const cleanup = initScript();
        return cleanup;
    }, []);

    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [isMenuOpen]);

    const toggleMenu = () => setIsMenuOpen((prev) => !prev);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <>
            <Header isMenuOpen={isMenuOpen} toggleMenu={toggleMenu} closeMenu={closeMenu} />
            <main>
                <Home />
                <About />
                <Projects />
                <Wave />
                <Contact />
            </main>
            <Footer />

            <div className={`nav-overlay ${isMenuOpen ? 'active' : ''}`} id="navOverlay" onClick={closeMenu}></div>
            <button className="back-to-top" id="backToTop" aria-label="Back to top">&uarr;</button>
            <div className="toast" id="toast">Email copied to clipboard!</div>
        </>
    );
}

export default App;