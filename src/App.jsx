
import GooeyNav from './components/ui/GooeyNav';
import "./App.css";
import AboutSection from "./sections/AboutSection";
import SkillsSection from './sections/SkillsSection';
import ExperienceSection from "./sections/ExperienceSection";
import ProjectsSection from "./sections/ProjectsSection";
import CertificatesSection from "./sections/CertificatesSection";
import ContactSection from "./sections/ContactSection";
import catSVG from './assets/images/cat.svg';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import contactAnimation from './assets/images/contact.lottie';

const navigationItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Certificates", href: "#certificates" },
    { label: "Contact", href: "#contact" },
];

function Navbar() {
    return (
        <header className="site-header">
            <a className="brand" href="#home" aria-label="Mateen home">
                <span className="brand-mark">A.M</span>
                <span className="brand-name">Abdul Mateen</span>
            </a>

            <div className="navigation">
                <GooeyNav
                    items={navigationItems}
                    initialActiveIndex={0}
                    theme="light"
                    size="md"
                    // color={'#858585'}
                    frame={false}
                    particleCount={10}
                    spread={42}
                    animationTime={450}
                    timeVariance={200}
                    gooeyness={0.5}
                    wobble={0.35}
                    hoverEffect={true}
                />
            </div>

            <a className="header-contact" href="#contact">
                Let's talk <span aria-hidden="true">↗</span>
            </a>
        </header>
    );
}

function Hero() {
    return (
        <section className="hero section-container" id="home">
            <div className="hero-content">
                <div className="availability">
                    <span className="availability-dot" />
                    Software Developer
                </div>

                <p className="hero-eyebrow">HELLO, I'M ABDUL MATEEN</p>

                <h1>
                    Building digital
                    <br />
                    experiences with
                    <br />
                    <span>purpose & precision.</span>
                </h1>

                <p className="hero-description">
                    I'm a Software Engineering graduate and developer interested in
                    building reliable applications, thoughtful user experiences, and
                    practical software solutions.
                </p>

                <div className="hero-actions">
                    <a className="button button-primary" href="#projects">
                        Explore my work <span aria-hidden="true">↗</span>
                    </a>
                    <a className="button button-secondary" href="#contact">
                        Get in touch
                    </a>
                </div>

                <div className="hero-meta">
                    <span>Based in Karachi, Pakistan</span>
                    <span className="hero-meta-divider" />
                    <span>Software Engineering</span>
                </div>
            </div>
            <div className="hidden sm:flex flex-1 justify-center md:justify-end ">
                <img
                    src={catSVG}
                    alt="Animated cat illustration"
                    className="w-64 sm:w-80 md:w-96 h-auto"
                />
            </div>

            <div className="hero-side-note" aria-hidden="true">
                <span>PORTFOLIO</span>
                <span>2026 — 2027</span>
            </div>
        </section>
    );
}

function SectionPlaceholder({ id, number, title, description }) {
    return (
        <section className="content-section section-container" id={id}>
            <div className="section-heading">
                <span className="section-number">{number}</span>
                <div>
                    <p className="section-eyebrow">GET TO KNOW ME</p>
                    <h2>{title}</h2>
                    <p className="section-placeholder-text">{description}</p>
                </div>
            </div>
        </section>
    );
}

function Footer() {
    return (
        <footer className="site-footer">
            <div className="section-container footer-inner">
                <span>© {new Date().getFullYear()} Abdul Mateen</span>
                <a href="#home">Back to top ↑</a>
            </div>
        </footer>
    );
}

function App() {
    return (
        <>
            <Navbar />

            <main>
                <Hero />

                <AboutSection />

                <SkillsSection />

                <ExperienceSection />

                <ProjectsSection />

                <CertificatesSection />

                {/* <ContactSection /> */}
                <div className="contact-wrapper">
                    <ContactSection />

                    <div className="contact-animation">
                        <DotLottieReact
                            src={contactAnimation}
                            autoplay
                            loop
                        />
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

export default App;
