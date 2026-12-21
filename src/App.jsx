import { useState } from 'react'

import './App.css'
import LiquidDrag from './components/LiquidDrag'

import img2 from './assets/2.jpg'
import img3 from './assets/3.jpg'
import img11 from './assets/11.jpg'
import img12 from './assets/12.jpg'
import img13 from './assets/13.jpg'
import img14 from './assets/14.jpg'
import img17 from './assets/17.jpg'
import img18 from './assets/18.jpg'
import img19 from './assets/19.jpg'
import img21 from './assets/21.jpg'
import img22 from './assets/22.jpg'
import img23 from './assets/23.jpg'

function App() {
  const items = [
    { title: 'MY WIFEYYY I LOVE HER SO MUCHHH', image: img2, background: '#C01B5F', color: '#301c15', imageScale: 1.16 },
    { title: 'LOOOOKKK SO BEATIFUL', image: img3, background: '#F4DEEA', color: '#301c15', imageScale: 1.16 },
    { title: 'SHE LOOKS LIKE A iPHNE WOULD SUIT HER', image: img11, background: '#D2364E', color: '#301c15', imageScale: 1.16 },
    { title: 'MY HOOOTTT BABBUUU', image: img12, background: '#301c15', color: '#f4d0b1', imageScale: 1.16 },
    { title: 'SUCH CUTE BUNNY', image: img13, background: '#C7DFDB', color: '#301c15', imageScale: 1.16 },
    { title: 'TAKE ME AWAY IN A FIELDD OF DANDALINES', image: img14, background: '#9AE6E2', color: '#301c15', imageScale: 1.16 },
    { title: 'SHE IS MINE!!! EVERYN STAY AWAY (COLOR OF YOUR MEHANDI)', image: img17, background: '#A54546', color: '#301c15', imageScale: 1.16 },
    { title: 'MY SNUGLE BUDDY WIFE', image: img18, background: '#EA748A', color: '#301c15', imageScale: 1.16 },
    { title: 'SIGNED BY ME', image: img19, background: '#8E6F6B', color: '#301c15', imageScale: 1.16 },
    { title: '😘', image: img21, background: '#5F1747', color: '#301c15', imageScale: 1.16 },
    { title: 'AAAAAAAAAAAAAAAAAAAAAAAA SOOOOO HOOOOTTTTTTTTTTTTTTTTTTT', image: img22, background: '#D4DBD4', color: '#301c15', imageScale: 1.16 },
    { title: 'I LOVE YOU SO MUCH ROOHIIII', image: img23, background: '#F7C1CF', color: '#301c15', imageScale: 1.16 },
  ]

  return (
    <div style={{ height: '500px' }}>
      <LiquidDrag
        className="center-container"
        items={items}
        initialIndex={0}
        duration={0.85}
        dragSensitivity={1}
        distortion={2}
        dispersion={1.9}
        shine={2}
        titleSize={1}
        imageSize={1}
        rotateImages={false}
        fontFamily="Helvetica Neue, Arial, sans-serif"
        fontWeight={500}
        maxDpr={3}
        draggable
        keyboard
        showArrows
        loop
      />
    </div>
  )
}

export default App
