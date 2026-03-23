import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Add from './Add'
import Fetch from './Fetch'
import Edit from './Edit'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <BrowserRouter>
     <Routes>
      <Route path='/' element={<Add/>}/>
      <Route path='/fetch' element={<Fetch/>}/>
      <Route path='/edit' element={<Edit/>}/>
     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
