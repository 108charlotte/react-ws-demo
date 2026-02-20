import { useState, useRef, useEffect } from 'react'
import './App.css'

function App() {
  const [isPressed, setIsPressed] = useState(false)

  const canvasReference = useRef(null)

  const beginDraw = (e) => {
    const context = canvasReference.current.getContext("2d")
    context.beginPath()
    context.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY)
    setIsPressed(true)
  }

  const endDraw = () => {
    setIsPressed(false)
  }
  const updateDraw = (e) => {
    if(!isPressed) return
    const context = canvasReference.current.getContext("2d")
    context.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY)
    context.stroke()
  }

  useEffect(() => {
    const canvas = canvasReference.current
    const context = canvas.getContext("2d")
    context.lineCap = "round"
    context.strokeStyle = "black"
    context.lineWidth = 5
  }, [])

  return (
    <>
      <canvas
      ref={canvasReference}
      onMouseDown={beginDraw}
      onMouseMove={updateDraw}
      onMouseUp={endDraw}
      width="800px"
      height="800px"/>
    </>
  )
}

export default App
