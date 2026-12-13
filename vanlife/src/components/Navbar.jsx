import { Link } from "react-router-dom"
export default function Navbar() { 
  return (
    <main>
      <header className="text-2xl ">
              <nav className="flex justify-between p-10">
                <Link to='/' className="font-bold text-2xl">#VANLIFE</Link>
      
                <ul className="flex gap-6 font-semibold text-gray-500">
                  <li><Link to='/about'>About</Link></li>
                  <li><Link to='/van'>Van</Link></li>
                </ul>
              </nav>
            </header>
    </main>
  )
}