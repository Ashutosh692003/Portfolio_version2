import { getImageUrl } from '../../utils'
import styles from './Hero.module.css'

const Hero = () => {
  return (
    <section className={styles.container} id="home">
      <div className={styles.content}>
        <p className={styles.eyebrow}>Available for opportunities</p>
        <h1 className={styles.title}>Hi, I’m <span>Ashutosh.</span></h1>
        <h2 className={styles.role}>Full-Stack Java Developer</h2>
        <p className={styles.description}>
          I build dependable, scalable web applications with React, Java, and Spring Boot—focused on clean architecture, thoughtful user experiences, and production-ready solutions.
        </p>
        <div className={styles.actions}>
          <a href="#project" className={styles.primaryBtn}>View my work</a>
          <a href="mailto:ashutosh692003@gmail.com" className={styles.secondaryBtn}>Let’s talk</a>
        </div>
        <div className={styles.stats}>
          <div><strong>2+</strong><span>Years developing</span></div>
          <div><strong>Full-Stack</strong><span>React & Spring Boot</span></div>
          <div><strong>Java</strong><span>Backend focused</span></div>
        </div>
      </div>

      <div className={styles.visual}>
        <div className={styles.orbitOne}></div>
        <div className={styles.orbitTwo}></div>
        <img src={getImageUrl('hero/logo.png')} alt="Ashutosh Mishra" className={styles.heroImg} />
      </div>
    </section>
  )
}

export default Hero