import { Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <>
      <h1>Layout route goes here!</h1>
      <Outlet />
    </>
  )
}