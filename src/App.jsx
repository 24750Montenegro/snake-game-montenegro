import { useEffect, useReducer } from 'react'
import Board from './components/Board'
import Snake from './components/Snake'
import Food from './components/Food'
import {
  snakeReducer,
  createInitialState,
  keyToDirection,
} from './game/snakeReducer'
import './App.css'

const TICK_MS = 150

function App() {
  const [state, dispatch] = useReducer(snakeReducer, undefined, createInitialState)

  // Tecla cambia direccion
  useEffect(() => {
    function handleKeyDown(e) {
      const direction = keyToDirection(e.key)
      if (direction) {
        e.preventDefault()
        dispatch({ type: 'CHANGE_DIRECTION', direction })
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Bucle del juego, mueve cada tick
  useEffect(() => {
    if (state.gameOver) return
    const id = setInterval(() => dispatch({ type: 'MOVE' }), TICK_MS)
    return () => clearInterval(id)
  }, [state.gameOver])

  return (
    <main className="app">
      <div className="hud">
        <span>Score: {state.score}</span>
        {state.gameOver && (
          <button onClick={() => dispatch({ type: 'RESET' })}>Restart</button>
        )}
      </div>
      <Board>
        <Snake segments={state.snake} />
        <Food position={state.food} />
      </Board>
    </main>
  )
}

export default App
