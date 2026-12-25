import { useState } from 'react'
import './App.css'
import Frame from './Frame.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Frame />
  )
}

export default App
