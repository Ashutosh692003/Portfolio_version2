import styles from './Project.module.css'
import projects from '../../data/projects.json'
import ProjectCard from './ProjectCard'

const Project = () => {
  return (
    <section className={styles.container} id="project">
      <div className={styles.heading}>
        <p className={styles.kicker}>Featured production work</p>
        <h2 className={styles.title}>Built for real users. Running in production.</h2>
      </div>
      <div className={styles.projects}>
        {projects.map((project) => (
          <ProjectCard project={project} key={project.title} />
        ))}
      </div>
    </section>
  )
}

export default Project