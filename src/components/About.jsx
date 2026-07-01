// assets
import { useEffect, useState } from 'react';
import { profileImage } from '../assets.js';

const roles = ['Ruth Septriana Sipangkar', 'Informatics Student', 'Website Developer', 'Game Developer', 'UI/UX Designer', 'Illustrator'];

function About() {
    const [activeRole, setActiveRole] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveRole((prev) => (prev + 1) % roles.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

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
                            <p>Hi there, I'm</p>
                            <h3 key={roles[activeRole]} className="about-role">
                                {roles[activeRole]}
                            </h3>
                        </div>
                    </div>

                    <div className="about-desc reveal">
                        <p>
                            You can call me{' '}
                            <span
                                className="name"
                                style={{ color: 'var(--primary-dark)', fontSize: '1.5rem' }}
                            >
                                <span className="cursive" style={{ transform: 'translateY(-0.5px)' }}>
                                    R
                                </span>
                                uth
                            </span>
                            .
                        </p>

                        <p>
                            I'm an <strong>Informatics student</strong> with a strong interest in{' '}
                            <strong>Web Development</strong> and <strong>Game Development</strong>.
                            By combining my background in art with my growing knowledge of{' '}
                            <strong>UI/UX Design</strong>, I strive to create digital products that are both functional and visually engaging.
                        </p>

                        <p>
                            Before stepping into programming, I worked as a{' '}
                            <strong>Digital Artist</strong>, creating character designs, splash art, background illustrations, and game assets.
                            This creative experience has shaped the way I approach design and problem-solving.
                        </p>

                        <p>
                            To me, <strong>art and technology</strong> are not separate fields; they complement each other to make digital experiences more interesting and enjoyable.
                        </p>
                    </div>

                </div>

                <div className="about-tools reveal">
                    <img
                        src="https://skillicons.dev/icons?i=python,c,cpp,java,js,html,css,mysql,unity,godot,opencv,figma&theme=light&perline=6"
                        alt="Tech Stack"
                    />
                </div>
            </div>
        </section>
    );
}

export default About;