import { projects } from "../data/portfolio";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "../components/ui/card";

function ProjectsSection() {
  return (
    <section className="content-section section-container" id="projects">
      <div className="section-heading">
        <span className="section-number">04</span>

        <div>
          <p className="section-eyebrow">WHAT I'VE BUILT</p>
          <h2>Featured projects</h2>
          <p className="section-placeholder-text">
            A selection of applications and software projects I've worked on.
          </p>
        </div>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <Card key={project.title} className="project-card">
            <CardHeader>
              <p className="project-category">{project.category}</p>
              <CardTitle>{project.title}</CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>

            <CardContent>
              <div className="project-tech-tags">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </CardContent>

            {(project.github || project.live) && (
              <CardFooter>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                )}

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo ↗
                  </a>
                )}
              </CardFooter>
            )}
          </Card>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;