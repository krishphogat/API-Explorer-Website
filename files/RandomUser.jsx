import { useState } from 'react'

// RandomUser fetches a random user profile from RandomUser.me API
// Displays: name, photo, email, country, age, phone
function RandomUser() {
  const [user, setUser] = useState(null)         // stores the user object
  const [loading, setLoading] = useState(false)   // true while fetching
  const [error, setError] = useState('')          // stores any error message

  // getUser fetches one random user from the API
  async function getUser() {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('https://randomuser.me/api/')
      if (!res.ok) throw new Error('Failed to fetch user')
      const data = await res.json()
      const u = data.results[0]

      // Pull out the fields we need into a clean object
      setUser({
        name: `${u.name.first} ${u.name.last}`,
        photo: u.picture.large,
        email: u.email,
        country: u.location.country,
        age: u.dob.age,
        phone: u.phone,
        gender: u.gender.charAt(0).toUpperCase() + u.gender.slice(1),
      })
    } catch (err) {
      setError('Could not load a user profile. Try again!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card card--user">
      <div className="card-icon">👤</div>
      <h2 className="card-title">Random User</h2>
      <p className="card-desc">Fetch a random person's profile from the web</p>

      <button className="btn btn--primary" onClick={getUser} disabled={loading}>
        {loading ? 'Loading...' : user ? '🔄 Get Another' : '👥 Get User'}
      </button>

      {error && <p className="error-msg">{error}</p>}

      {user && !loading && (
        <div className="result user-profile">
          <img src={user.photo} alt={user.name} className="user-photo" />
          <h3 className="user-name">{user.name}</h3>

          <div className="user-details">
            <div className="detail-row">
              <span className="detail-label">📧 Email</span>
              <span className="detail-value">{user.email}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">🌍 Country</span>
              <span className="detail-value">{user.country}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">🎂 Age</span>
              <span className="detail-value">{user.age} years</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">📞 Phone</span>
              <span className="detail-value">{user.phone}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">🧬 Gender</span>
              <span className="detail-value">{user.gender}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default RandomUser
