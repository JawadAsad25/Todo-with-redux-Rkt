import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Todos from './Component/Todos'
import Addtodo from './Component/AddTodo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Addtodo/>
     <Todos/>
    
    </>
  )
}

export default App
