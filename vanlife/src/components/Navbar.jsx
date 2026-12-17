import { NavLink } from "react-router-dom"
export default function Navbar() { 
  return (
    <main>
      <header className="text-2xl ">
              <nav className="flex justify-between p-10">
                <NavLink to='/' className="font-bold text-2xl focus:underline">#VANLIFE</NavLink>
      
                <ul className="flex gap-6 font-semibold text-gray-500">
                  <li><NavLink to='/host' className= 
                   {({isActive}) => isActive ? "focus:underline text-black not-focus:text-gray-500" : null }>
                   Hosts
                   </NavLink></li>
                  <li><NavLink to='/about' className={({isActive}) => isActive ? "focus:underline text-black not-focus:text-gray-500" : null}>About</NavLink></li>
                  <li><NavLink to='/vans' className={({isActive}) => isActive ? "focus:underline text-black not-focus:text-gray-500" : null}>Vans</NavLink></li>
                </ul>
              </nav>
      </header>
    </main>
  )
}