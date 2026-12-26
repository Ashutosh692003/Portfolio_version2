import skills from '../../data/skills.json'
import { getImageUrl } from '../../utils'
import styles from './Skill.module.css'

const Skill = () => {
  return (
    <section className={styles.container} id="skill">
      <div className={styles.heading}>
        <p className={styles.kicker}>Technical skills</p>
        <h2>Tools I use to build complete products.</h2>
      </div>
      <div className={styles.skills}>
        {skills.map((skill) => (
          <div key={skill.title} className={styles.skill}>
            <div className={styles.skillImageContainer}>
              <img src={getImageUrl(skill.imageSrc)} alt="" />
            </div>
            <p>{skill.title}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skill