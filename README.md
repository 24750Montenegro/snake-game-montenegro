# Snake Game

Juego clásico de la serpiente construido con **React 19** y **Vite**. La
serpiente acelera conforme comes frutas y el estado del juego se maneja con un
`useReducer` puro y fácil de testear.

## Cómo jugar

- Mueve la serpiente con las **flechas** del teclado o las teclas **WASD**.
- Cada fruta suma un punto y la serpiente crece.
- **Aumento de dificultad:** cada 4 frutas sube el nivel de velocidad y la
  serpiente se mueve más rápido (hasta un tope mínimo). El nivel actual se
  muestra a la izquierda del puntaje (**Velocidad**).
- El juego termina si chocas contra una pared o contra tu propio cuerpo.
- Al perder, pulsa **Play Again** para reiniciar.

## Cómo levantar el proyecto

Requisitos: [Node.js](https://nodejs.org/) 18 o superior y npm.

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar el servidor de desarrollo (con hot reload)
npm run dev
```

Vite mostrará en la terminal la URL local (por defecto
`http://localhost:5173`). Ábrela en el navegador para jugar.

### Otros comandos

```bash
npm run build     # Genera el build de producción en /dist
npm run preview   # Sirve localmente el build de producción
npm run lint      # Ejecuta ESLint sobre el proyecto
```

## Estructura del proyecto

```
snake-game/
├── index.html              # Punto de entrada HTML que carga main.jsx
├── package.json            # Dependencias y scripts (dev, build, lint, preview)
├── vite.config.js          # Configuración de Vite + plugin de React
├── eslint.config.js        # Reglas de linting
└── src/
    ├── main.jsx            # Monta la app de React en el DOM
    ├── App.jsx             # Componente raíz: input de teclado y bucle del juego
    ├── App.css             # Estilos del layout principal
    ├── index.css           # Estilos globales
    ├── assets/             # Imágenes (hero, logos)
    ├── game/
    │   └── snakeReducer.js # Lógica pura del juego (estado, movimiento, colisiones)
    └── components/
        ├── Board.jsx       # Tablero y constante BOARD_SIZE
        ├── Snake.jsx       # Renderiza los segmentos de la serpiente
        ├── Food.jsx        # Renderiza la fruta
        ├── Score.jsx       # Marcador de puntos
        └── GameOver.jsx    # Pantalla de fin de juego + botón de reinicio
        # (cada componente tiene su .css correspondiente)
```

### Cómo funciona por dentro

La lógica del juego vive separada de la interfaz:

- **`src/game/snakeReducer.js`** — Es el "cerebro" del juego. Una función pura
  (`snakeReducer`) que recibe el estado actual y una acción
  (`MOVE`, `CHANGE_DIRECTION`, `RESET`) y devuelve el nuevo estado. Aquí se
  calcula el movimiento, el crecimiento, la aparición de comida y las
  colisiones. Al ser pura, no depende de React y es fácil de razonar y testear.

- **`src/App.jsx`** — Conecta esa lógica con React mediante `useReducer`:
  - Un `useEffect` escucha el teclado y despacha `CHANGE_DIRECTION`.
  - Otro `useEffect` corre un `setInterval` que despacha `MOVE` en cada tick.
    La velocidad del tick se recalcula según el `score`.

- **`src/components/`** — Componentes de presentación. Solo reciben props y
  pintan el estado (tablero, serpiente, comida, marcador, game over).

#### Cola de direcciones (evita morir con teclas rápidas)

El reducer mantiene una **cola de giros** (`directionQueue`). Cuando presionas
una tecla, el nuevo giro se valida contra el **último giro encolado** (no contra
la dirección que ya se movió) y se ignora si es opuesto o repetido. Cada tick
(`MOVE`) consume un giro de la cola.

Esto evita el bug clásico: si vas a la derecha y presionas *arriba* e
*izquierda* muy rápido entre un tick y otro, sin la cola la serpiente se
reversaría sobre sí misma y moriría. Con la cola, cada giro se valida en orden y
ese movimiento inválido nunca ocurre.
