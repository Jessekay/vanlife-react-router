import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
function App() {
  return (
    <h1>Hello world!</h1>
  );
}
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      
    </Routes>
  </BrowserRouter>
);
export default App;
