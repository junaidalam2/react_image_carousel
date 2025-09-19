import { useState } from 'react'
import './css/App.css'
import './css/ButtonPanel.css'
import LeftButton from './components/LeftButton'
import RightButton from './components/RightButton'
import ImageCarousel from './components/ImageCarousel'


function App() {
  const images_arr = [
    "🍕",
    "🎬",
    "⭐",
    "🌙",
    "🚀"
  ]
  const [position, setPosition] = useState(0);

  const handlePrev = () => {
    setPosition((prev) => (prev - 1 + images_arr.length) % images_arr.length)
  }
  const handleNext = () => {
    setPosition((prev) => (prev + 1) % images_arr.length)
  }

  return (
    <>
      <ImageCarousel
        image={images_arr[position]}
      />
      <div className="button-panel">
        <LeftButton onClick={handlePrev} />
        <RightButton onClick={handleNext} />
      </div>
    </>
  )
}

export default App
