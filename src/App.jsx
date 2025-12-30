import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import RolePage from './pages/RolePage'

function App() {
  const [count, setCount] = useState(0)

    
  return (
    <>
      <RolePage/>
    </>
  )
}

export default App
