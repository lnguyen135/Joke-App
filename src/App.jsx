import React, { useState, useEffect } from 'react'
import './App.css'

const App = () => {
  const [joke, setJoke] = useState(null)
  const [loading, setLoading] = useState(false)
  const [count, setCount] = useState(0)
  const [favorites, setFavorites] = useState([])

  const fetchJoke = async () => {
    setLoading(true)
    try {
      const response = await fetch('https://official-joke-api.appspot.com/random_joke')
      const data = await response.json()
      setJoke(data)
      setCount((prev) => prev + 1)
    } catch (error) {
      console.error("Failed to fetch joke", error)
    } finally {
      setLoading(false)
    }
  }

  const saveJoke = () => {
    if (joke && !favorites.some((f) => f.id === joke.id)) {
      setFavorites([joke, ...favorites])
    }
  }

  useEffect(() => {
    fetchJoke()
  }, [])

  return (
    <div className="app">
     <h1>Joke App 🤪</h1>
      <p className="counter">Jokes seen this session: <strong>{count}</strong></p>
      
      <button className="fetch-btn" onClick={fetchJoke}>Get a Joke</button>

      {loading && <p>Loading joke...</p>}
      
      {joke && !loading && (
        <div className="joke-card">
          <p className="setup">{joke.setup}</p>
          <p className="punchline">{joke.punchline}</p>
          <button className="save-btn" onClick={saveJoke}> Save Joke</button>
        </div>
      )}

      {favorites.length > 0 && (
        <div className="favorites-container">
          <h2>Favorites List</h2>
          <ul className="favorites-list">
            {favorites.map((fav) => (
              <li key={fav.id} className="fav-item">
                <strong>{fav.setup}</strong> — {fav.punchline}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default App