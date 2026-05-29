import { BOARD_SIZE } from '../components/Board'

export const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
}

// Teclas a direccion (flechas y WASD)
const KEY_TO_DIRECTION = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  w: 'up',
  s: 'down',
  a: 'left',
  d: 'right',
}

// Pares opuestos para evitar giros invertidos
const OPPOSITE = { up: 'down', down: 'up', left: 'right', right: 'left' }

export function keyToDirection(key) {
  return KEY_TO_DIRECTION[key] ?? null
}

function randomFood(snake) {
  // Celda libre fuera de la serpiente
  let cell
  do {
    cell = {
      x: Math.floor(Math.random() * BOARD_SIZE),
      y: Math.floor(Math.random() * BOARD_SIZE),
    }
  } while (snake.some((seg) => seg.x === cell.x && seg.y === cell.y))
  return cell
}

const START_SNAKE = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 },
]

export function createInitialState() {
  return {
    snake: START_SNAKE,
    direction: 'right',
    food: randomFood(START_SNAKE),
    score: 0,
    gameOver: false,
  }
}

export function snakeReducer(state, action) {
  switch (action.type) {
    case 'CHANGE_DIRECTION': {
      const next = action.direction
      // Ignora reversa y repeticion
      if (next === OPPOSITE[state.direction] || next === state.direction) {
        return state
      }
      return { ...state, direction: next }
    }

    case 'MOVE': {
      if (state.gameOver) return state

      const delta = DIRECTIONS[state.direction]
      const head = state.snake[0]
      const newHead = { x: head.x + delta.x, y: head.y + delta.y }

      // Choque con pared
      const hitWall =
        newHead.x < 0 ||
        newHead.x >= BOARD_SIZE ||
        newHead.y < 0 ||
        newHead.y >= BOARD_SIZE

      // Choque consigo misma
      const hitSelf = state.snake.some(
        (seg) => seg.x === newHead.x && seg.y === newHead.y
      )

      if (hitWall || hitSelf) {
        return { ...state, gameOver: true }
      }

      const ate = newHead.x === state.food.x && newHead.y === state.food.y

      // Cabeza nueva al frente, quita cola salvo que coma
      const grownSnake = [newHead, ...state.snake]
      const newSnake = ate ? grownSnake : grownSnake.slice(0, -1)

      return {
        ...state,
        snake: newSnake,
        food: ate ? randomFood(newSnake) : state.food,
        score: ate ? state.score + 1 : state.score,
      }
    }

    case 'RESET':
      return createInitialState()

    default:
      return state
  }
}
