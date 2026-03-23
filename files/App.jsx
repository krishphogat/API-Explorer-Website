import DogFinder from './DogFinder'
import JokeGenerator from './JokeGenerator'
import RandomUser from './RandomUser'
import JsonPlaceholder from './JsonPlaceholder'
import './App.css'



// App is the root component — it lays out all 4 API cards on one page
function App() {
  return (
    <div className="app">
      <header className="hero">
        <div className="hero-badge">✦ Live API Demo</div>
        <h1 className="hero-title">
          Public API
          <span className="hero-accent"> Playground</span>
        </h1>
        <p className="hero-subtitle">
          Explore real APIs — fetch dogs, jokes, users & posts with one click
        </p>
      </header>

      <main className="grid">
        <DogFinder />
        <JokeGenerator />
        <RandomUser />
        <JsonPlaceholder />
      </main>

      <footer className="footer">
        <p>Built with React · Public APIs · No backend needed</p>
      </footer>
    </div>
  )
}

export default App
