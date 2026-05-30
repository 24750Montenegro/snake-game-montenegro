import { useEffect, useReducer } from 'react'
import Board from './components/Board'
import Snake from './components/Snake'
import Food from './components/Food'
import Score from './components/Score'
import Speed from './components/Speed'
import GameOver from './components/GameOver'
import {
  snakeReducer,
  createInitialState,
  keyToDirection,
} from './game/snakeReducer'
import './App.css'

const BASE_TICK_MS = 150
const SPEED_STEP_MS = 12
const MIN_TICK_MS = 60

// Nivel de velocidad que sube cada 4 frutas (empieza en 1)
function getSpeedLevel(score) {
  return Math.floor(score / 4) + 1
}

// Acelera cada 4 frutas, con tope minimo
function getTickMs(score) {
  const level = getSpeedLevel(score) - 1
  return Math.max(MIN_TICK_MS, BASE_TICK_MS - level * SPEED_STEP_MS)
}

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

  // Bucle del juego, mueve cada tick segun velocidad actual
  useEffect(() => {
    if (state.gameOver) return
    const id = setInterval(() => dispatch({ type: 'MOVE' }), getTickMs(state.score))
    return () => clearInterval(id)
  }, [state.gameOver, state.score])

  return (
    <main className="app">
      <div className="hud">
        <Speed level={getSpeedLevel(state.score)} />
        <Score score={state.score} />
      </div>
      <Board>
        <Snake segments={state.snake} />
        <Food position={state.food} />
        {state.gameOver && (
          <GameOver onPlayAgain={() => dispatch({ type: 'RESET' })} />
        )}
      </Board>
    </main>
  )
}

export default App
