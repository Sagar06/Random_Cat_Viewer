import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [cat, setCat] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchCat = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('https://api.thecatapi.com/v1/images/search')
      if (!response.ok) throw new Error('Failed to fetch cat')
      const data = await response.json()
      setCat(data[0])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCat()
  }, [])

  return (
    <div className="container">
      <header>
        <h1>😻 Cat Viewer</h1>
        <p>Your daily dose of feline cuteness</p>
      </header>

      <main>
        <div className="cat-card">
          {loading ? (
            <div className="loader">Searching for a kitty...</div>
          ) : error ? (
            <div className="error-message">
              <p>Oops! {error}</p>
              <button onClick={fetchCat}>Try Again</button>
            </div>
          ) : (
            <div className="image-wrapper">
              <img src={cat?.url} alt="A cute cat" className="cat-image" />
            </div>
          )}
        </div>

        <div className="controls">
          <button className="primary-btn" onClick={fetchCat} disabled={loading}>
            {loading ? 'Fetching...' : 'Show Me Another!'}
          </button>
        </div>
      </main>

      <footer>
        <p>Powered by <a href="https://thecatapi.com/" target="_blank" rel="noreferrer">The Cat API</a></p>
      </footer>
    </div>
  )
}

export default App
