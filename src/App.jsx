import { useState } from 'react'

function App() {
  const [message, setMessage] = useState('')

  return (
    <main className="page">
      <section className="intro" aria-labelledby="page-title">
        <p className="course-label">Практическая работа 1</p>
        <h1 id="page-title">My First React Website</h1>
        <h2>DevOps Practice</h2>
        <p className="description">Это мой первый сайт на React.</p>
        <button type="button" onClick={() => setMessage('Рад, что ты заглянул!')}>
          Нажми меня
        </button>
        <p className="message" aria-live="polite">{message}</p>
      </section>
    </main>
  )
}

export default App
