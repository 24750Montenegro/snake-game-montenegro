import Board from './components/Board'
import Snake from './components/Snake'
import Food from './components/Food'
import './App.css'

const sampleSnake = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 },
]

const sampleFood = { x: 14, y: 6 }

function App() {
  return (
    <main className="app">
      <Board>
        <Snake segments={sampleSnake} />
        <Food position={sampleFood} />
      </Board>
    </main>
  )
}

export default App
