import React, { useState } from 'react'
import { navbarLinks } from '../data/data'
import { CiSearch } from "react-icons/ci";
import { MdMenu } from "react-icons/md";
import { PiShoppingCartLight } from "react-icons/pi";
import MenuResponsivo from "./MenuResponsivo";
import { SiRiotgames } from "react-icons/si";
import { motion } from "framer-motion";

const Navbar = () => {
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}   // Estado inicial (fuera de la pantalla arriba)
        animate={{ y: 0, opacity: 1 }}      // Estado final (visible en su lugar)
        transition={{ duration: 0.8, ease: "easeOut" }} // Duración y curva
      >
        <div className='container flex justify-between font-bold items-center py-8'>
          {/* Logo y título */}
          <div className='text-2xl flex items-center gap-2 uppercase'>
            <SiRiotgames />
            <p>El sitio oficial de</p>
            <p className='text-secondary'>Alternos</p>
          </div>

          {/* Links */}
          <div className="hidden md:block">
            <ul className="flex items-center gap-7 text-gray-600">
              {navbarLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    className="inline-block py-1 px-3 hover:text-primary"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Botones */}
          <div className="flex items-center gap-4">
            <button className="text-2xl hover:bg-primary hover:text-white rounded-full p-2 duration-300">
              <CiSearch />
            </button>
            <button className="text-2xl hover:bg-primary hover:text-white rounded-full p-2 duration-300">
              <PiShoppingCartLight />
            </button>
            <button className="hover:bg-primary font-semibold rounded-md text-white bg-secondary px-4 py-2 duration-300 border-primary hidden md:block">
              Ingresar
            </button>
          </div>

          {/* Menú móvil */}
          <div className="md:hidden">
            <MdMenu
              onClick={() => setAbierto(!abierto)}
              className="text-4xl"
            />
          </div>
        </div>
      </motion.nav>

      <MenuResponsivo open={abierto} navbarLinks={navbarLinks} />
    </>
  )
}

export default Navbar
