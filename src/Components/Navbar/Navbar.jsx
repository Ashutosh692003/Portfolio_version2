import styles from './Navbar.module.css'
import { useState } from 'react'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className={styles.navbar} aria-label="Primary navigation">
      <a href="#home" className={styles.brand} onClick={closeMenu}>Ashutosh<span>.</span></a>
      <button
        className={styles.menuBtn}
        type="button"
        aria-expanded={menuOpen}
        aria-label="Toggle navigation menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span><span></span>
      </button>
      <ul className={`${styles.menuItems} ${menuOpen ? styles.menuOpen : ''}`}>
        <li><a href="#about" onClick={closeMenu}>About</a></li>
        <li><a href="#skill" onClick={closeMenu}>Skills</a></li>
        <li><a href="#project" onClick={closeMenu}>Projects</a></li>
        <li><a href="#contact" className={styles.navCta} onClick={closeMenu}>Contact</a></li>
      </ul>
    </nav>
  )
}

export default Navbar