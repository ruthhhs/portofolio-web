// assets
import {
    project1Image,
    project2Image,
    project3Image,
} from '../assets.js';

function Projects() {
    return (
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
    );
}

export default Projects;