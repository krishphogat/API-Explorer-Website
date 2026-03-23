import { useState } from 'react'

// JokeGenerator fetches a random joke (setup + punchline) from Official Joke API
function JokeGenerator() {
  const [joke, setJoke] = useState(null)         // stores { setup, punchline }
  const [loading, setLoading] = useState(false)   // true while fetching
  const [error, setError] = useState('')          // stores any error message
  const [showPunchline, setShowPunchline] = useState(false) // reveal punchline on tap

  // getJoke fetches a new joke and resets reveal state
  async function getJoke() {
    setLoading(true)
    setError('')
    setShowPunchline(false)
    try {
      const res = await fetch('https://official-joke-api.appspot.com/random_joke')
      if (!res.ok) throw new Error('Failed to fetch joke')
      const data = await res.json()
      setJoke({ setup: data.setup, punchline: data.punchline })
    } catch (err) {
      setError('Could not load a joke right now. Try again!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card card--joke">
      <div className="card-icon">😂</div>
      <h2 className="card-title">Joke Generator</h2>
      <p className="card-desc">A fresh joke every click — setup & punchline</p>

      <button className="btn btn--primary" onClick={getJoke} disabled={loading}>
        {loading ? 'Loading...' : joke ? '😄 Next Joke' : '🎭 Get Joke'}
      </button>

      {error && <p className="error-msg">{error}</p>}

      {joke && !loading && (
        <div className="result joke-box">
          <p className="joke-setup">💬 {joke.setup}</p>

          {/* Punchline hidden until user taps "Reveal" */}
          {showPunchline ? (
            <p className="joke-punchline">🥁 {joke.punchline}</p>
          ) : (
            <button
              className="btn btn--ghost"
              onClick={() => setShowPunchline(true)}
            >
              👀 Reveal Punchline
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default JokeGenerator
