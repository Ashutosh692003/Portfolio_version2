/* eslint-disable react/prop-types */
import './ProjectCard.module.css'
import { getImageUrl } from '../../utils'
import styles from './ProjectCard.module.css'

const ProjectCard = ({ project }) => {
  return (
    <article className={styles.container}>
      <div className={styles.imageWrap}>
        <img src={getImageUrl(project.imageSrc)} alt={`${project.title} preview`} className={styles.image} />
        <span className={styles.index}>{project.index}</span>
        {project.status && <span className={styles.status}>{project.status}</span>}
      </div>
      <div className={styles.body}>
        {project.category && <p className={styles.category}>{project.category}</p>}
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>
        <ul className={styles.skills} aria-label="Technologies used">
          {project.skills.map((skill) => (
            <li key={skill} className={styles.skill}>{skill}</li>
          ))}
        </ul>
        {(project.demo || project.source) && (
          <div className={styles.links}>
            {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className={styles.primaryLink}>View project</a>}
            {project.source && <a href={project.source} target="_blank" rel="noreferrer" className={styles.sourceLink}>Source code <span>↗</span></a>}
          </div>
        )}
      </div>
    </article>
  )
}

export default ProjectCard