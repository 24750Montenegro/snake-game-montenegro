import './Food.css'

function Food({ position }) {
  if (!position) return null

  return (
    <div
      className="food"
      style={{ gridColumnStart: position.x + 1, gridRowStart: position.y + 1 }}
    />
  )
}

export default Food
