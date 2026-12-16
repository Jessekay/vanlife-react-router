import { Link, Outlet } from "react-router-dom"

export default function HostLayout() {
  return (
    <>
      <header className="text-2xl ">
              <nav className="flex justify-between p-10">          
                <ul className="flex gap-6 font-semibold text-gray-500">
                  <li><Link to='/host' className="
                      focus:underline
                    text-black 
                    not-focus:text-gray-500">Dashboard</Link></li>

                  <li><Link to='/host/income' className="
                      focus:underline
                    text-black 
                    not-focus:text-gray-500">Income</Link></li>

                  <li><Link to='/vans' className="
                      focus:underline
                    text-black
                    not-focus:text-gray-500
                  ">Vans</Link></li>

                  <li><Link to='/host/reviews' className="
                      focus:underline
                    text-black 
                    not-focus:text-gray-500">Reviews</Link></li>
                </ul>
              </nav>
      </header>
      <Outlet />
    </>
  )
}