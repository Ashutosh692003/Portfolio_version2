import styles from './About.module.css'

const About = () => {
  return (
    <section className={styles.container} id="about">
      <div className={styles.heading}>
        <p className={styles.kicker}>About me</p>
        <h2>Building practical products from interface to infrastructure.</h2>
      </div>

      <div className={styles.content}>
        <p className={styles.summary}>
          I’m a full-stack Java developer with 2+ years of experience creating web applications across the complete development lifecycle. I enjoy turning complex requirements into simple, reliable experiences and writing backend systems that are maintainable and easy to scale.
        </p>

        <div className={styles.cards}>
          <article className={styles.card}>
            <span className={styles.number}>01</span>
            <div>
              <h3>Frontend Development</h3>
              <p>Responsive, accessible interfaces with React, JavaScript, HTML, CSS, and component-based architecture.</p>
            </div>
          </article>
          <article className={styles.card}>
            <span className={styles.number}>02</span>
            <div>
              <h3>Backend Development</h3>
              <p>RESTful services with Java and Spring Boot, database integration, validation, and secure application design.</p>
            </div>
          </article>
          <article className={styles.card}>
            <span className={styles.number}>03</span>
            <div>
              <h3>Full-Stack Delivery</h3>
              <p>From feature planning and implementation to testing, debugging, deployment, and continuous improvement.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default About