import { useState } from 'react'

// JsonPlaceholder fetches a random post from JSONPlaceholder API
// Useful for understanding REST APIs with fake data
function JsonPlaceholder() {
  const [post, setPost] = useState(null)         // stores { title, body, id, userId }
  const [loading, setLoading] = useState(false)   // true while fetching
  const [error, setError] = useState('')          // stores any error message

  // getPost picks a random post ID between 1–100 and fetches it
  async function getPost() {
    setLoading(true)
    setError('')
    try {
      const randomId = Math.floor(Math.random() * 100) + 1
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${randomId}`
      )
      if (!res.ok) throw new Error('Failed to fetch post')
      const data = await res.json()
      setPost(data)
    } catch (err) {
      setError('Could not load a post. Check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card card--post">
      <div className="card-icon">📝</div>
      <h2 className="card-title">Random Post</h2>
      <p className="card-desc">Fetch a fake blog post from JSONPlaceholder</p>

      <button className="btn btn--primary" onClick={getPost} disabled={loading}>
        {loading ? 'Loading...' : post ? '🔄 Next Post' : '📄 Get Post'}
      </button>

      {error && <p className="error-msg">{error}</p>}

      {post && !loading && (
        <div className="result post-box">
          <div className="post-meta">
            Post #{post.id} · User #{post.userId}
          </div>
          <h3 className="post-title">{post.title}</h3>
          <p className="post-body">{post.body}</p>
        </div>
      )}
    </div>
  )
}

export default JsonPlaceholder
