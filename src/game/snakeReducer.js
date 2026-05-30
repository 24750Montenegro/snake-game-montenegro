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
    // Cola de giros pendientes; cada tick consume uno
    directionQueue: [],
    food: randomFood(START_SNAKE),
    score: 0,
    gameOver: false,
  }
}

// Maximo de giros encolados para no acumular entradas viejas
const MAX_QUEUE = 2

export function snakeReducer(state, action) {
  switch (action.type) {
    case 'CHANGE_DIRECTION': {
      const next = action.direction
      // Valida contra el ultimo giro encolado, no contra el ya movido,
      // asi dos teclas rapidas no pueden reversar la serpiente
      const last =
        state.directionQueue[state.directionQueue.length - 1] ?? state.direction
      // Ignora reversa y repeticion
      if (next === OPPOSITE[last] || next === last) {
        return state
      }
      if (state.directionQueue.length >= MAX_QUEUE) {
        return state
      }
      return { ...state, directionQueue: [...state.directionQueue, next] }
    }

    case 'MOVE': {
      if (state.gameOver) return state

      // Toma el siguiente giro de la cola, si hay
      const direction = state.directionQueue[0] ?? state.direction
      const directionQueue = state.directionQueue.slice(1)

      const delta = DIRECTIONS[direction]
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
        direction,
        directionQueue,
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
