// assets
import {
    profileImage,
} from '../assets.js';

function About() {
    return (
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
                            <p>Hello, I'm 
                                <span className="name" style={{color: "var(--primary-dark)", fontSize: "1.5rem"}}>
                                    <span className="cursive" style={{transform: "translateY(-0.5px)"}}>R</span>
                                    uth
                                </span>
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
    );
}

export default About;