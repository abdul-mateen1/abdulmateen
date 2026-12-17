
import { skills } from "../data/portfolio";

function SkillsSection() {
  return (
    <section className="content-section section-container" id="skills">
      <div className="section-heading">
        <span className="section-number">02</span>

        <div>
          <p className="section-eyebrow">WHAT I WORK WITH</p>
          <h2>Technical skills</h2>

          <p className="section-placeholder-text">
            Technologies and tools I use to develop applications,
            build backend systems, and work with databases.
          </p>
        </div>
      </div>

      <div className="skills-grid">
        {skills.map((skillGroup) => (
          <article className="skill-card" key={skillGroup.category}>
            <h3>{skillGroup.category}</h3>

            <div className="skill-tags">
              {skillGroup.items.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default SkillsSection;
