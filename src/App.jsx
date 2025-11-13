
import { useState } from 'react'
import './App.css'
import Image from './Image'
import bg1 from './assets/bg1.jpg'
import bg2 from './assets/bg2.jpg'
import bg3 from './assets/bg3.jpg'
import bg4 from './assets/bg4.jpg'
import bg5 from './assets/bg5.jpg'
import m1 from './assets/m1.mp3'
import m2 from './assets/m2.mp3'
import m3 from './assets/m3.mp3'
import m4 from './assets/m4.mp3'
import m5 from './assets/m5.mp3'


function App() {

  const [isIndex, setIsIndex] = useState(0);

  const imageSongs = [
    
      {"image": bg1, "song": m1, "title":"Golden Hour"},
      {"image": bg2, "song":m2, "title": "Perfect"},
      {"image": bg3, "song":m3, "title" : "Until I Found You"},
      {"image": bg4, "song":m4, "title": "I Think They Call This Love"},
      {"image": bg5, "song":m5, "title": "Belong Together"},
       
  ]

  const nextCard = () => {
    setIsIndex((prev) => (prev + 1) % imageSongs.length)
  }

   const prevCard = () => {
    setIsIndex((prev) => (prev - 1 + imageSongs.length) % imageSongs.length)
  }
  

  return (
    <>
      <div className='app'>
      
        <div>
       <Image key={isIndex} image={imageSongs[isIndex].image} title={imageSongs[isIndex].title} music={imageSongs[isIndex].song} onNext = {nextCard} onPrev = {prevCard}/>
        </div>
      
      </div>
      
    </>
  )
}

export default App
