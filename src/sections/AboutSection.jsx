
import { profile } from '../data/portfolio';

function AboutSection() {
  return (
    <section className="content-section section-container" id="about">
      <div className="section-heading">
        <span className="section-number">01</span>

        <div>
          <p className="section-eyebrow">GET TO KNOW ME</p>
          <h2>About me</h2>

          <p className="about-description">
            {profile.about}
          </p>

          <div className="about-details">
            <div>
              <span className="detail-label">Name</span>
              <span className="detail-value">{profile.name}</span>
            </div>

            <div>
              <span className="detail-label">Location</span>
              <span className="detail-value">{profile.location}</span>
            </div>

            <div>
              <span className="detail-label">Profession</span>
              <span className="detail-value">{profile.role}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
