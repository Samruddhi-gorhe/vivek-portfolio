function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-content">

        <p className="eyebrow">
          JAVA DEVELOPER
        </p>

        <h1>
          Building reliable
          <span> Java solutions.</span>
        </h1>

        <p className="hero-text">
          Java Developer with 4+ years of experience in
          application development, specializing in Core Java,
          Spring Boot, REST APIs, Microservices and PostgreSQL.
        </p>

        <div className="hero-buttons">

          <a
            href="#projects"
            className="btn primary"
          >
            View Projects
          </a>

          <a
            href="https://www.linkedin.com/in/vivek-murtadak"
            target="_blank"
            rel="noreferrer"
            className="btn secondary"
          >
            LinkedIn
          </a>

        </div>

      </div>


      <div className="hero-profile">

        <div className="profile-circle">
          VM
        </div>

        <h3>
          Vivek Murtadak
        </h3>

        <p>
          Java Developer
        </p>

        <span className="experience-badge">
          4+ Years Experience
        </span>

      </div>

    </section>
  );
}

export default Hero;