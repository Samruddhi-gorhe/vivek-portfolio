const projects = [
  {
    number: "01",
    title: "JAML-Jiki",
    duration: "Currently Working",
    role: "Java Developer",
    technologies: "Java • Spring Boot • REST APIs • PostgreSQL • JPA",
    description:
      "Worked on application development, system study, design, code merging, SQL validation and integration testing activities.",
    points: [
      "Analyzed system requirements and application/document flows during the System Study phase.",
      "Developed and modified application components using Java and Spring Boot.",
      "Prepared Low-Level Design and Technical Design documents for application changes.",
      "Performed code comparison, code merging and SQL-based data validation.",
      "Performed Integration Testing and resolved defects during application delivery."
    ]
  },

  {
    number: "02",
    title: "OIC-CC",
    duration: "21 Months",
    role: "Application Developer",
    technologies: "Java • Spring Boot • SQL",
    description:
      "Backend application development focused on business logic, REST APIs, database operations and application stability.",
    points: [
      "Developed and maintained backend applications using Java and Spring Boot.",
      "Implemented business logic using Core Java and OOP concepts.",
      "Developed and enhanced Spring Boot components and REST APIs.",
      "Performed SQL operations, data validation and troubleshooting.",
      "Worked on debugging, defect analysis and issue resolution."
    ]
  },

  {
    number: "03",
    title: "Language Learning Application",
    duration: "9 Months",
    role: "Java Developer",
    technologies: "Java • Spring Boot • REST APIs • PostgreSQL",
    description:
      "A language learning application designed to help users learn foreign languages through a single platform.",
    points: [
      "Worked on application development using Java and Spring Boot.",
      "Participated in requirement discussions and API design.",
      "Contributed to solution documentation and application development.",
      "The application supports Japanese, English, Marathi, Hindi and French."
    ]
  },

  {
    number: "04",
    title: "Employee Request Management System",
    duration: "9 Months",
    role: "Java Backend Developer",
    technologies: "Java • Spring Boot • JUnit • PostgreSQL",
    description:
      "Backend system designed to manage employee information, requests, approvals and workflows.",
    points: [
      "Designed and developed backend APIs for employee information and request management.",
      "Implemented request submission, approval and workflow functionality.",
      "Enhanced filtering capabilities and optimized backend performance.",
      "Performed unit testing and contributed to code quality improvements."
    ]
  }
];

function Projects() {
  return (
    <section id="projects" className="section projects-section">

      <div className="section-heading">

        <p className="eyebrow">
          PROJECTS
        </p>

        <h2>
          Selected work & projects.
        </h2>

        <p className="section-text">
          A selection of applications and backend solutions
          developed using Java, Spring Boot, REST APIs and
          relational databases.
        </p>

      </div>


      <div className="projects-grid">

        {projects.map((project) => (

          <article
            className="project-card"
            key={project.number}
          >

            <div className="project-header">

              <span className="project-number">
                {project.number}
              </span>

              <span className="project-duration">
                {project.duration}
              </span>

            </div>


            <h3>
              {project.title}
            </h3>


            <p className="project-role">
              {project.role}
            </p>


            <p className="project-description">
              {project.description}
            </p>


            <div className="project-tech">

              {project.technologies
                .split(" • ")
                .map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}

            </div>


            <ul className="project-points">

              {project.points.map((point, index) => (
                <li key={index}>
                  {point}
                </li>
              ))}

            </ul>

          </article>

        ))}

      </div>

    </section>
  );
}

export default Projects;