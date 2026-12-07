import './styles/App.css'
import Navbar from './components/Navbar.tsx'

function App() {
  const navItems = ["Home", "About", "Projects","Contact"];

  return (
    <>
      <Navbar 
        brandName='Nyasia Spearman'
        imageSrcPath=''
        navItems={navItems}
        />
      <section id="center">
        <div className="hero">
        </div>
        <div>
          <h1>My Portfolio</h1>
          <p>
          </p>
        </div>
        <button></button>
      </section>
      <div className="ticks"></div>
      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Nyasia Spearman</h2>
          <p>Hi I am a Computer Science graduate</p>
          <ul>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <ul>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}
export default App
