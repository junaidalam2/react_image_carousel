import { useState } from 'react'
import './css/App.css'
import LeftButton from './components/LeftButton'
import RightButton from './components/RightButton'
import ImageCarousel from './components/ImageCarousel'

function App() {
  const [position, setPosition] = useState(0);

  const updatePosition = (newPos) => {
    setPosition(newPos)
  }


  return (
    <>
      <ImageCarousel
        position={position}
        onUpdatePosition={updatePosition}
      />
      <LeftButton onClick={() => setPosition((prev) => prev - 1)} />
      <RightButton onClick={() => setPosition((prev) => prev + 1)} />
    </>
  )
}

export default App
