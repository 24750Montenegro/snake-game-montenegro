import './Board.css'

export const BOARD_SIZE = 20

function Board({ children }) {
  return <div className="board">{children}</div>
}

export default Board
