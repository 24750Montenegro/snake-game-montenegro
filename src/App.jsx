import Board from './components/Board'
import Snake from './components/Snake'
import './App.css'

const sampleSnake = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 },
]

function App() {
  return (
    <main className="app">
      <Board>
        <Snake segments={sampleSnake} />
      </Board>
    </main>
  )
}

export default App
