// assets
import {
    emailIcon,
    githubIcon,
    linkedinIcon,
    copy,
    emailIconDark,
    githubIconDark,
    linkedinIconDark,
    copyDark,
} from '../assets';

function Contact() {
    return(
        <section className="container contact-section" id="contact">
            <div className="contact reveal">
                <p className="section-title1">Let's talk</p>
                <h2 className="section-title2">Contact Me</h2>
                <p className="contact-desc">Got a project in mind, or just want to say hi? I'd love to hear from you!</p>

                <div className="contact-cards">
                    <a className="contact-card" href="mailto:septrianaruth@gmail.com">
                        <img src={emailIconDark} alt="" />
                        <div className="contact-card-text">
                            <h3>Email</h3>
                            <p>septrianaruth@gmail.com</p>
                        </div>
                        <img className="copy-icon" src={copyDark} alt="Copy" />
                    </a>
                    <a className="contact-card" href="https://www.linkedin.com/in/ruth-septriana/" target="_blank">
                        <img src={linkedinIconDark} alt="" />
                        <div className="contact-card-text">
                            <h3>LinkedIn</h3>
                            <p>ruth-septriana</p>
                        </div>
                    </a>
                    <a className="contact-card" href="https://github.com/ruthhhs" target="_blank">
                        <img src={githubIconDark} alt="" />
                        <div className="contact-card-text">
                            <h3>GitHub</h3>
                            <p>ruthhhs</p>
                        </div>
                    </a>
                </div>

                {/* <div className="btn-container contact-btn-container">
                    <button className="btn" id="copyEmailBtn" data-email="septrianaruth@gmail.com">Copy Email</button>
                </div> */}
            </div>
        </section>
    );
}

export default Contact;