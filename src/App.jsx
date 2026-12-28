import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Interests from './components/Interests'
import Contact from './components/Contact'
import CustomCursor from './components/CustomCursor'
import './App.css'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#about">Skip to biography</a>
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Interests />
      </main>
      <Contact />
      <CustomCursor />
    </>
  )
}
