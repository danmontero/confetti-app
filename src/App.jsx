import { useState } from 'react'
import confetti from 'canvas-confetti'

function App() {
  const [fired, setFired] = useState(false)

  const launchConfetti = () => {
    setFired(true)

    // Burst central
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
    })

    // Burst izquierda
    setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.65 },
      })
    }, 150)

    // Burst derecha
    setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.65 },
      })
    }, 300)

    setTimeout(() => setFired(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex flex-col items-center justify-center gap-8">
      <div className="text-center space-y-3">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
          Celebra!
        </h1>
        <p className="text-gray-500 text-lg">Haz click en el boton para lanzar confeti</p>
      </div>

      <button
        onClick={launchConfetti}
        disabled={fired}
        className={`
          px-10 py-4 rounded-2xl text-white text-xl font-bold
          shadow-lg transition-all duration-200 cursor-pointer select-none
          ${fired
            ? 'bg-purple-300 scale-95 shadow-sm'
            : 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:scale-105 hover:shadow-xl active:scale-95'
          }
        `}
      >
        {fired ? 'Volando!' : 'Lanzar Confeti'}
      </button>
    </div>
  )
}

export default App
