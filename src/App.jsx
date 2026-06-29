import { useEffect } from 'react';
import { initScript } from './script.js';
import emailIcon from './assets/email.png';
import githubIcon from './assets/github.png';
import homeBg from './assets/home-bg.png';
import linkedinIcon from './assets/linkedin.png';
import profileImage from './assets/profile.jpg';
import project1Image from './assets/project-1.png';
import project2Image from './assets/project-2.png';
import project3Image from './assets/project-3.png';
import resumePdf from './assets/resume.pdf';
import './style.css';
import './mediaqueries.css';

function App() {
    useEffect(() => {
        const cleanup = initScript();
        return cleanup;
    }, []);

    return (
        <>
            <header>
                <div className="topper-section">
                    <div className="logo">
                        <h3>Ruthhhs</h3>
                    </div>

                    <nav className="nav-head" id="navHead">
                        <ul>
                            <li><a href="#home" className="nav-link">Home</a></li>
                            <li><a href="#about" className="nav-link">About</a></li>
                            <li><a href="#projects" className="nav-link">Projects</a></li>
                            <li><a href="#contact" className="nav-link">Contact</a></li>
                        </ul>
                    </nav>

                    <button className="hamburger" id="hamburger" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="navHead">
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </header>

            <div className="nav-overlay" id="navOverlay"></div>

            <main>
                <section className="home-section" id="home" style={{ backgroundImage: `url(${homeBg})` }}>
                    <div className="intro">
                        <h3>Hello, I'm</h3>
                        <h1 className="name">
                            <span className="cursive">R</span>uthhhs,
                        </h1>
                        <p>an Informatics student who is also an artist!</p>

                        <div className="btn-container">
                            <button
                                className="btn"
                                onClick={() => window.open(resumePdf, '_blank')}
                            > My Resume
                            </button>

                            <div className="btn-contact-wrapper">
                                <button
                                    className="btn btn-contact"
                                    onClick={() => (window.location.href = '#contact')}
                                >
                                    <span className="btn-text">Contact Me</span>

                                    <span className="contact-icons">
                                        <img className="contact-icon" src={emailIcon} alt="Email" />
                                        <img className="contact-icon" src={linkedinIcon} alt="LinkedIn" />
                                        <img className="contact-icon" src={githubIcon} alt="GitHub" />
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="container about-section" id="about">
                    <div className="about-content">
                        <p className="section-title1 reveal">Get to know</p>
                        <h2 className="section-title2 reveal">About Me</h2>
                        <div className="about-bento">

                            <div className="about-profile-card reveal">
                                <div className="about-avatar">
                                    <img src={profileImage} alt="Profile" />
                                </div>
                                <div className="about-profile-info">
                                    <h3>Ruth Septriana Sipangkar</h3>
                                    <p>Informatics Student</p>
                                    <p>Developer</p>
                                    <p>Designer</p>
                                    <p>Illustrator</p>
                                </div>
                            </div>

                            <div className="about-details-card">
                                <div className="about-desc reveal">
                                    <p>
                                    Hi! I'm <strong>Ruth</strong>,
                                    </p>
                                    <p>
                                    an Informatics student who enjoys combining technology with creativity to build meaningful digital experiences.
                                    </p>
                                    <p>
                                    As a <strong>Developer</strong>, I develop web applications, create games, and explore computer vision technologies.
                                    As a <strong>Designer</strong>, I design intuitive UI/UX, create graphic designs, and craft memorable logo identities.
                                    As an <strong>Illustrator</strong>, I specialize in character sheets, splash art, environment backgrounds, VTuber models, and game assets.
                                    </p>
                                    <p>
                                    I'm always excited to learn new technologies, take on creative challenges, and transform ideas into interactive digital products.
                                    </p>
                                </div>

                                <div className="about-tools reveal">
                                    <img
                                    src="https://skillicons.dev/icons?i=python,c,cpp,java,js,html,css,mysql,unity,godot,opencv,figma&theme=light&perline=6"
                                    alt="Tech Stack"
                                />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="container projects-section" id="projects">
                    <div className="projects-content">
                        <p className="section-title1 reveal">Browse my</p>
                        <h2 className="section-title2 reveal">Projects</h2>
                        <div className="projects-container">
                            <div className="card reveal">
                                <img src={project1Image} alt="Project 1" />
                                <h2>Lunelle</h2>
                                <h3>UI/UX Design - Figma</h3>
                                <p>Lunelle is a period tracker mobile app that can suggest daily activities and meal based on the user's menstrual cycle.</p>
                                <div className="btn-container">
                                    <button
                                        className="btn"
                                        onClick={() => window.open('https://www.figma.com/proto/NAvM9PfqWA9Ti50C5ebHs4/Lunelle?node-id=146-3855&p=f&t=mAURaPGyglVrOOm3-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=142%3A3400', '_blank')}
                                    > See here
                                    </button>
                                    <button
                                        className="btn inactive"
                                        onClick={() => window.open('https://github.com/ruthhhs', '_blank')}
                                    > Github
                                    </button>
                                </div>
                            </div>
                            <div className="card reveal">
                                <img src={project2Image} alt="Project 2" />
                                <h2>Theatre Of Death</h2>
                                <h3>UI/UX Design - Game Design - Figma - ibisPaint X</h3>
                                <p>Theatre Of Death (ToD) is a narrative-driven detective game where you play as Detective Adam.</p>
                                <div className="btn-container">
                                    <button
                                        className="btn"
                                        onClick={() => window.open('https://ruthhhs.itch.io/theatre-of-death', '_blank')}
                                    > See here
                                    </button>
                                    <button
                                        className="btn"
                                        onClick={() => window.open('https://github.com/Udong0/GAMEVIDIA', '_blank')}
                                    > Github
                                    </button>
                                </div>
                            </div>
                            <div className="card reveal">
                                <img src={project3Image} alt="Project 3" />
                                <h2>Rotary Potion</h2>
                                <h3>Game Artist - ibisPaint X</h3>
                                <p>Rotary Potion is a puzzle-platformer game where you play as Hana, a young witch, making potions by rotating crystal balls.</p>
                                <div className="btn-container">
                                    <button
                                        className="btn"
                                        onClick={() => window.open('https://filbertryf.itch.io/rotary-potion', '_blank')}
                                    > See here
                                    </button>
                                    <button
                                        className="btn inactive"
                                        onClick={() => window.open('https://github.com/ruthhhs', '_blank')}
                                    > Github
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="container contact-section" id="contact">
                    <div className="contact reveal">
                        <p className="section-title1">Let's talk</p>
                        <h2 className="section-title2">Contact Me</h2>
                        <p className="contact-desc">Got a project in mind, or just want to say hi? I'd love to hear from you!</p>

                        <div className="contact-cards">
                            <a className="contact-card" href="mailto:septrianaruth@gmail.com">
                                <img src={emailIcon} alt="" />
                                <div className="contact-card-text">
                                    <h3>Email</h3>
                                    <p>septrianaruth@gmail.com</p>
                                </div>
                            </a>
                            <a className="contact-card" href="https://www.linkedin.com/in/ruth-septriana/" target="_blank">
                                <img src={linkedinIcon} alt="" />
                                <div className="contact-card-text">
                                    <h3>LinkedIn</h3>
                                    <p>ruth-septriana</p>
                                </div>
                            </a>
                            <a className="contact-card" href="https://github.com/ruthhhs" target="_blank">
                                <img src={githubIcon} alt="" />
                                <div className="contact-card-text">
                                    <h3>GitHub</h3>
                                    <p>ruthhhs</p>
                                </div>
                            </a>
                        </div>

                        <div className="btn-container contact-btn-container">
                            <button className="btn" id="copyEmailBtn" data-email="ruth@example.com">Copy Email</button>
                        </div>
                    </div>
                </section>
            </main>

            <footer>
                <p>Built from scratch with React, Vite, and lots of ☕ by Ruthhhs.</p>
            </footer>

            <button className="back-to-top" id="backToTop" aria-label="Back to top">&uarr;</button>
            <div className="toast" id="toast">Email copied to clipboard!</div>
        </>
    );
}

export default App;