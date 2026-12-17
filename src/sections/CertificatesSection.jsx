
import { useState } from "react";

// Automatically import certificate images from the assets folder.
const certificateImages = Object.entries(
  import.meta.glob(
    "../assets/certificates/*.{png,jpg,jpeg,webp}",
    {
      eager: true,
      query: "?url",
      import: "default",
    }
  )
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, image]) => ({
    image,
    title: path.split("/").pop().replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "),
  }));

function CertificatesSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const totalCertificates = certificateImages.length;

  const previousCertificate = () => {
    setCurrentIndex((current) =>
      current === 0 ? totalCertificates - 1 : current - 1
    );
  };

  const nextCertificate = () => {
    setCurrentIndex((current) =>
      current === totalCertificates - 1 ? 0 : current + 1
    );
  };

  if (totalCertificates === 0) {
    return (
      <section className="content-section section-container" id="certificates">
        <div className="section-heading">
          <span className="section-number">05</span>
          <div>
            <p className="section-eyebrow">MY ACHIEVEMENTS</p>
            <h2>Certifications</h2>
            <p className="section-placeholder-text">
              My professional certifications and completed courses.
            </p>
          </div>
        </div>

        <p>No certificates found. Add images to src/assets/certificates.</p>
      </section>
    );
  }

  const currentCertificate = certificateImages[currentIndex];

  return (
    <section className="content-section section-container" id="certificates">
      <div className="section-heading">
        <span className="section-number">05</span>

        <div>
          <p className="section-eyebrow">MY ACHIEVEMENTS</p>
          <h2>Certifications</h2>
          <p className="section-placeholder-text">
            Courses, certifications, and milestones in my learning journey.
          </p>
        </div>
      </div>

      <div className="certificate-carousel">
        <div className="certificate-image-container">
          <img
            src={currentCertificate.image}
            alt={currentCertificate.title}
            className="certificate-image"
          />
        </div>

        <div className="certificate-controls">
          <button
            type="button"
            onClick={previousCertificate}
            aria-label="Previous certificate"
            disabled={totalCertificates <= 1}
          >
            ←
          </button>

          <span>
            {currentIndex + 1} / {totalCertificates}
          </span>

          <button
            type="button"
            onClick={nextCertificate}
            aria-label="Next certificate"
            disabled={totalCertificates <= 1}
          >
            →
          </button>
        </div>

        {/* <p className="certificate-title">
          {currentCertificate.title}
        </p> */}
      </div>
    </section>
  );
}

export default CertificatesSection;
