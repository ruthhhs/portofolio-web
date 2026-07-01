// assets
import {
    homeBg,
    emailIcon,
    githubIcon,
    linkedinIcon,
    resumePdf,
} from '../assets';

function Home() {
    return(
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
        </section>
    );
}

export default Home;