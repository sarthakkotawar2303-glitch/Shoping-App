import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Router, Routes } from 'react-router-dom'
import Header from './Components/Header'
import Home from './Components/Pages/home'
import Cart from './Components/Pages/cart'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Header />
      <Routes>
        <Route path={'/Home'} element={<Home />} />
        <Route path={'/Cart'} element={<Cart />} />
      </Routes>
    </div>
  )
}

export default App
