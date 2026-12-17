
import { experiences } from "../data/portfolio";

function ExperienceSection() {
  return (
    <section
      className="content-section section-container"
      id="experience"
    >
      <div className="section-heading">
        <span className="section-number">03</span>

        <div>
          <p className="section-eyebrow">MY PROFESSIONAL JOURNEY</p>
          <h2>Experience</h2>

          <p className="section-placeholder-text">
            My professional experience, responsibilities, and
            the technologies I've worked with.
          </p>
        </div>
      </div>

      <div className="experience-list">
        {experiences.map((experience) => (
          <article
            className="experience-card"
            key={`${experience.company}-${experience.position}`}
          >
            <div className="experience-top">
              <div>
                <h3>{experience.position}</h3>
                <p className="experience-company">
                  {experience.company}
                </p>
              </div>

              <span
                className={`status-badge ${
                  experience.status === "Active"
                    ? "status-active"
                    : "status-ended"
                }`}
              >
                {experience.status === "Active" && (
                  <span className="status-dot" />
                )}
                {experience.status}
              </span>
            </div>

            <div className="experience-meta">
              <span>
                {experience.startDate} –{" "}
                {experience.endDate || "Present"}
              </span>
              <span>{experience.location}</span>
            </div>

            <ul className="experience-description">
              {experience.description.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <div className="experience-technologies">
              {experience.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ExperienceSection;
