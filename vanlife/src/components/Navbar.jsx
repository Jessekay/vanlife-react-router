import { Link } from "react-router-dom"
export default function Navbar() { 
  return (
    <main>
      <header className="text-2xl ">
              <nav className="flex justify-between p-10">
                <Link to='/' className="font-bold text-2xl focus:underline">#VANLIFE</Link>
      
                <ul className="flex gap-6 font-semibold text-gray-500">
                  <li><Link to='/hosts' className="
                     focus:underline
                   text-black 
                   not-focus:text-gray-500">Hosts</Link></li>
                  <li><Link to='/about' className="
                     focus:underline
                   text-black 
                   not-focus:text-gray-500">About</Link></li>
                  <li><Link to='/vans' className="
                     focus:underline
                   text-black
                   not-focus:text-gray-500
                  ">Vans</Link></li>
                </ul>
              </nav>
      </header>
    </main>
  )
}