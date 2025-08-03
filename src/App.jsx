import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Moon } from 'lucide-react'

import { BrowserRouter, Routes , Route } from 'react-router-dom'
import { ThemeToggle } from './components/ThemeToggle'

function App() {
 
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter> 
      <ThemeToggle/>
      <Routes>
        <Route index="/" element = { <Home/> } />
        <Route path="/NotFound" element = { <NotFound/> } />
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App


