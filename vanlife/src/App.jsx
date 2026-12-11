import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
function App() {
  return (
   <BrowserRouter>
     <Routes>
       <Route path='/home' element={<Home />}/>
       <Route path='/about' element={<About />}/>
      </Routes>
   </BrowserRouter>
  )
 
}

function Home() {
  return (
    <h1>Home page</h1>
  )
}

function About() {
  return (
    <h1>About page</h1>
  )
}

createRoot(document.getElementById('root')).render(
  <App />
);
export default App;
