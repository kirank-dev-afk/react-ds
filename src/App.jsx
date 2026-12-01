
import './App.css'
import Home from './pages/Home';
import Login from './pages/Login'
import Movies from './pages/Movies';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Signup from './pages/Signup';

function App() {


  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/home' element={<Home/>}/>
      <Route path='/movies' element={<Movies/>}/>
      <Route path='/movies/:id' element={<Movies/>}/>
      </Routes>
      </BrowserRouter>
    
      
    </>
  )
}

export default App
