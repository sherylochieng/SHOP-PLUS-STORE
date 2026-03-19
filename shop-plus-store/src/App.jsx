
import './App.css'
import { Routes,Route } from 'react-router-dom'
import Auth from './Pages/Auth'
import Home from './Pages/Home'
import About from './Pages/About'
import Blog from './Pages/Blog'
import CheckOut from './Pages/Checkout'


function App() {

  return (
    <div className='app'>

      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/About' element={<About/>} />
        <Route path='/Blog' element={<Blog/>} />
        <Route path='/auth'  element={<Auth/>}/>
        <Route path='/checkout' element={<CheckOut/>}/>
      </Routes>
      
    </div>
  )
}

export default App
