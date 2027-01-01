import { NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <>
      <nav>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/submit">Give Feedback</NavLink>
        <NavLink to="/feedback">All Feedback</NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  )
}