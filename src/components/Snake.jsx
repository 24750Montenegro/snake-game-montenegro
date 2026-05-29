import './Snake.css'

function Snake({ segments = [] }) {
  return (
    <>
      {segments.map(({ x, y }, index) => (
        <div
          key={index}
          className="snake-segment"
          style={{ gridColumnStart: x + 1, gridRowStart: y + 1 }}
        />
      ))}
    </>
  )
}

export default Snake
