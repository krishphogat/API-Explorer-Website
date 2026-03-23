import { useState } from 'react'

// DogFinder fetches a random dog image from Dog CEO API
// It also extracts the breed name from the image URL
function DogFinder() {
  const [dogImage, setDogImage] = useState(null)   // stores the image URL
  const [breed, setBreed] = useState('')            // stores the breed name
  const [loading, setLoading] = useState(false)     // true while fetching
  const [error, setError] = useState('')            // stores any error message
  const [copied, setCopied] = useState(false)       // tracks clipboard copy state

  // extractBreed parses the breed from URLs like:
  // https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg → "Afghan Hound"
  function extractBreed(url) {
    const parts = url.split('/breeds/')[1]?.split('/')[0] || ''
    return parts
      .split('-')
      .reverse()
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ')
  }

  // getDog is called when "Get Dog" or "Next Dog" button is clicked
  async function getDog() {
    setLoading(true)
    setError('')
    setCopied(false)
    try {
      const res = await fetch('https://dog.ceo/api/breeds/image/random')
      if (!res.ok) throw new Error('Failed to fetch dog image')
      const data = await res.json()
      setDogImage(data.message)
      setBreed(extractBreed(data.message))
    } catch (err) {
      setError('Oops! Could not fetch a dog. Try again.')
    } finally {
      setLoading(false)
    }
  }

  // copyURL copies the image URL to clipboard
  async function copyURL() {
    try {
      await navigator.clipboard.writeText(dogImage)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setError('Could not copy to clipboard.')
    }
  }

  return (
    <div className="card card--dog">
      <div className="card-icon">🐶</div>
      <h2 className="card-title">Dog Finder</h2>
      <p className="card-desc">Get a random dog photo + breed name</p>

      <button className="btn btn--primary" onClick={getDog} disabled={loading}>
        {loading ? 'Fetching...' : dogImage ? '🔄 Next Dog' : '🐾 Get Dog'}
      </button>

      {error && <p className="error-msg">{error}</p>}

      {dogImage && !loading && (
        <div className="result">
          <img src={dogImage} alt={breed} className="dog-img" />
          <div className="breed-badge">🏷 {breed}</div>
          <button className="btn btn--ghost" onClick={copyURL}>
            {copied ? '✅ Copied!' : '📋 Copy Image URL'}
          </button>
        </div>
      )}
    </div>
  )
}

export default DogFinder
