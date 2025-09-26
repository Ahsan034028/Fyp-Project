import React from 'react'

const Navbar = () => {
  return (
    <nav className="flex items-center justify-around px-10 py-4 bg-[#0a52d6]">
      <a
        href="#"
        className="bg-[#2e6bf0] text-white font-semibold px-4 py-1 rounded-md"
      >
        WELCOME
      </a>
      <a href="#" className="text-white font-semibold">
        PATIENT LOGIN
      </a>
      <a href="#" className="text-white font-semibold">
        DOCTOR PORTAL
      </a>
      <a href="#" className="text-white font-semibold">
        HOSPITAL PORTAL
      </a>
    </nav>
  );
}

export default Navbar
