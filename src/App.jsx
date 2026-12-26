import styles from './App.module.css'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import About from './Components/About/About'
import Skill from './Components/Skills_Folder/Skill'
import Project from './Components/Project/Project'
import Contact from './Components/Contact/Contact'

function App() {
  return (
    <div className={styles.App} id="top">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skill />
        <Project />
      </main>
      <Contact />
    </div>
  )
}

export default App
