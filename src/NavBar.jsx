function NavBar() {
  return (
    <nav className="bg-[#000F9F] text-[#FAF9F5]">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-5">
        <span className="font-heading text-xl font-bold md:text-2xl">
          Tante Annas Brezeln
        </span>
        <ul className="flex gap-6 text-base">
          <li>
            <a href="#" className="border-b-2 border-[#FAF9F5] pb-1 font-bold">
              Startseite
            </a>
          </li>
          <li>
            <a href="#">Speisekarte</a>
          </li>
          <li>
            <a href="#">Kontakt</a>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default NavBar
