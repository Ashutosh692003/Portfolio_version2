import styles from './Contact.module.css';

const Contact = () => {
  return (
    <footer className={styles.container} id="contact">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2>Let&apos;s build something meaningful.</h2>
          <p className={styles.description}>Have a role, project, or opportunity in mind? I&apos;d be happy to connect.</p>
        </div>

        <div className={styles.contactPanel}>
          <div className={styles.panelHeader}>
            <p>Preferred channels</p>
            <span>Available for opportunities</span>
          </div>

          <a
            href="mailto:ashutosh692003@gmail.com"
            className={styles.emailLink}
            aria-label="Email Ashutosh Mishra"
          >
            <span className={styles.emailLabel}>Email</span>
            <span className={styles.emailAddress}>ashutosh692003@gmail.com</span>
            <span className={styles.arrow} aria-hidden="true">↗</span>
          </a>

          <a
            href="https://www.linkedin.com/in/ashutosh-mishra-b19b00239"
            className={styles.linkedinLink}
            target="_blank"
            rel="noreferrer"
          >
            <span className={styles.linkedinLabel}>LinkedIn</span>
            <span className={styles.arrow} aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>© {new Date().getFullYear()} Ashutosh Mishra</p>
        <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  )
}

export default Contact;