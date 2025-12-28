function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 shadow-md">
      <h1 className="text-2xl font-bold text-blue-600">
        Pilhaboa Travel
      </h1>

      <ul className="hidden md:flex gap-6">
        <li className="cursor-pointer hover:text-blue-600">Home</li>
        <li className="cursor-pointer hover:text-blue-600">Packages</li>
        <li className="cursor-pointer hover:text-blue-600">Contact</li>
      </ul>
    </nav>
  )
}

export default Navbar
