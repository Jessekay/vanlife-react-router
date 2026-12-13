import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Van from './Pages/Van';
import About from './Pages/About'
import Home from './Pages/Home';
import Navbar from './components/Navbar';

function App() {
  return (
    <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />}>Home</Route>
          <Route path='/about' element={<About />}>About</Route>
          <Route path='/van' element={<Van />}>Van</Route>
        </Routes>
      </BrowserRouter>
  )
}

export default App;
