import { NavLink, Outlet } from "react-router-dom"

export default function HostLayout() {

  return (
    <>
      <header className="text-2xl ">
              <nav className="flex justify-between p-10">          
                <ul className="flex gap-6 font-semibold text-gray-500">
                  <li><NavLink end to='/host' className={({isActive}) => isActive ? "focus:underline text-black not-focus:text-gray-500" : null}>Dashboard</NavLink></li>

                  <li><NavLink to='/host/income' className={({isActive}) => isActive ? "focus:underline text-black not-focus:text-gray-500" : null}>Income</NavLink></li>

                  <li><NavLink to='/vans' className={({isActive}) => isActive ? "focus:underline text-black not-focus:text-gray-500" : null}>Vans</NavLink></li>

                  <li><NavLink to='/host/reviews' className={({isActive}) => isActive ? "focus:underline text-black not-focus:text-gray-500" : null}>Reviews</NavLink></li>
                </ul>
              </nav>
      </header>
      <Outlet />
    </>
  )
}