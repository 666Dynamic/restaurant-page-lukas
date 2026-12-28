import { NavLink } from 'react-router-dom'

function Navbar() {
  const linkClass = ({ isActive }) =>
    isActive ? 'border-b-2 border-[#FAF9F5] pb-1 font-bold' : 'hover:underline'

  return (
    <nav className="bg-[#000F9F] text-[#FAF9F5]">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-5">
        <span className="font-heading text-xl font-bold md:text-2xl">
          Tante Annas Brezeln
        </span>
        <ul className="flex gap-6 text-base">
          <li>
            <NavLink to="/" end className={linkClass}>
              Startseite
            </NavLink>
          </li>
          <li>
            <NavLink to="/speisekarte" className={linkClass}>
              Speisekarte
            </NavLink>
          </li>
          <li>
            <NavLink to="/kontakt" className={linkClass}>
              Kontakt
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
