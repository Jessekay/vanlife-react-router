
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
function App() {
  return (
    <h1>Hello world!</h1>
  );
}
createRoot(document.getElementById('root')).render(
<BrowserRouter>
    <App />
  </BrowserRouter>
);
export default App;
