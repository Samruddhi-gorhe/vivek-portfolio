const skillGroups = [
  {
    title: "Programming",
    skills: [
      "Core Java",
      "Java 8",
      "Java Collections",
      "Multithreading",
      "Exception Handling",
      "OOP"
    ]
  },
  {
    title: "Frameworks & APIs",
    skills: [
      "Spring Boot",
      "JPA / Hibernate",
      "JDBC",
      "REST APIs",
      "Microservices"
    ]
  },
  {
    title: "Databases",
    skills: [
      "PostgreSQL",
      "MySQL",
      "SQL"
    ]
  },
  {
    title: "Testing & Tools",
    skills: [
      "JUnit",
      "Mockito",
      "GitHub",
      "SVN",
      "Eclipse",
      "STS",
      "VS Code"
    ]
  }
];

function Skills() {
  return (
    <section id="skills" className="section">

      <div className="section-heading">

        <p className="eyebrow">
          SKILLS
        </p>

        <h2>
          Technical expertise.
        </h2>

      </div>


      <div className="skills-grid">

        {skillGroups.map((group) => (
          <div
            className="skill-card"
            key={group.title}
          >

            <h3>
              {group.title}
            </h3>

            <div className="skill-tags">

              {group.skills.map((skill) => (
                <span key={skill}>
                  {skill}
                </span>
              ))}

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;