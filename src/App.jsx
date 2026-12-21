import { useState } from 'react'
import './App.css'
import LiquidDrag from './components/LiquidDrag';

function App() {
const items = [
  // { title: 'iBook G3™', image: 'src/assets/	1	.jpg	', background: '#f4d0b1', color: '#301c15', imageScale: 1.16 },
  { title: 'MY WIFEYYY I LOVE HER SO MUCHHH', image: 'src/assets/	2	.jpg	', background: '#C01B5F', color: '#301c15', imageScale: 1.16 },
  { title: 'LOOOOKKK SO BEATIFUL', image: 'src/assets/	3	.jpg	', background: '#F4DEEA', color: '#301c15', imageScale: 1.16 },
  // { title: 'iBook G3™', image: 'src/assets/	4	.jpg	', background: '#f4d0b1', color: '#301c15', imageScale: 1.16 },
  // { title: 'iBook G3™', image: 'src/assets/	5	.jpg	', background: '#f4d0b1', color: '#301c15', imageScale: 1.16 },
  // { title: 'iBook G3™', image: 'src/assets/	6	.jpg	', background: '#f4d0b1', color: '#301c15', imageScale: 1.16 },
  // { title: 'iBook G3™', image: 'src/assets/	7	.jpg	', background: '#f4d0b1', color: '#301c15', imageScale: 1.16 },
  // { title: 'iBook G3™', image: 'src/assets/	8	.jpg	', background: '#f4d0b1', color: '#301c15', imageScale: 1.16 },
  // { title: 'iBook G3™', image: 'src/assets/	9	.jpg	', background: '#f4d0b1', color: '#301c15', imageScale: 1.16 },
  // { title: 'iBook G3™', image: 'src/assets/10.jpg	', background: '#f4d0b1', color: '#301c15', imageScale: 1.16 },
  { title: 'SHE LOOKS LIKE A iPHNE WOULD SUIT HER', image: 'src/assets/	11	.jpg	', background: '#D2364E', color: '#301c15', imageScale: 1.16 },
  { title: 'MY HOOOTTT BABBUUU', image: 'src/assets/	12	.jpg	', background: '#301c15', color: '#f4d0b1', imageScale: 1.16 },
  { title: 'SUCH CUTE BUNNY ', image: 'src/assets/	13	.jpg	', background: '#C7DFDB', color: '#301c15', imageScale: 1.16 },
  { title: 'TAKE ME AWAY IN A FIELDD OF DANDALINES', image: 'src/assets/	14	.jpg	', background: '#9AE6E2', color: '#301c15', imageScale: 1.16 },
  { title: 'SHE IS MINE!!! EVERYN STAY AWAY (COLOR OF YOUR MEHANDI)', image: 'src/assets/	17	.jpg	', background: '#A54546', color: '#301c15', imageScale: 1.16 },
  { title: 'MY SNUGLE BUDDY WIFE', image: 'src/assets/	18	.jpg	', background: '#EA748A', color: '#301c15', imageScale: 1.16 },
  { title: 'SIGNED BY ME', image: 'src/assets/	19	.jpg	', background: '#8E6F6B', color: '#301c15', imageScale: 1.16 },
  // { title: 'iBook G3™', image: 'src/assets/	20	.jpg	', background: '#f4d0b1', color: '#301c15', imageScale: 1.16 },
  { title: '😘', image: 'src/assets/	21	.jpg	', background: '#5F1747', color: '#301c15', imageScale: 1.16 },
  { title: 'AAAAAAAAAAAAAAAAAAAAAAAA SOOOOO HOOOOTTTTTTTTTTTTTTTTTTT', image: 'src/assets/	22.jpg	', background: '#D4DBD4', color: '#301c15', imageScale: 1.16 },
  { title: 'I LOVE YOU SO MUCH ROOHIIII', image: 'src/assets/	23.jpg	', background: '#F7C1CF', color: '#301c15', imageScale: 1.16 },
];

  return (
    <>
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

    </>
  )
}

export default App
