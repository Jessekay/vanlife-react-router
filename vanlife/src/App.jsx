import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Van from './Pages/Van';
import About from './Pages/About'
import Home from './Pages/Home';
import Footer from './components/Footer';
import VanDetails from './Pages/VanDetails';
import Layout from './components/Layout';
import Dashboard from './Pages/Host/Dashboard';
import Income from './Pages/Host/Income';
import Reviews from './Pages/Host/Reviews';
import HostLayout from './components/HostLayout';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <div className="flex-1 flex flex-col">
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path='about' element={<About />} />

              <Route path='/vans'>
                <Route index element={<Van />} />
                <Route path=':id' element={<VanDetails />} />
              </Route>
              

              <Route path='/host' element={<HostLayout />}>
                <Route index element={<Dashboard />}/>
                <Route path='income' element={<Income />}/>
                <Route path='reviews' element={<Reviews />}/>
              </Route>

            </Route>
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App;
