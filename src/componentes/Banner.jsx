// src/componentes/Banner.jsx
import { motion } from "framer-motion";
import alternosImg from "../assets/alternos.png";

function Banner() {
  return (
    <motion.section
      className="relative w-full h-[80vh] flex items-center justify-center bg-gray-900 text-white"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      {/* Imagen de fondo */}
      <img
        src={alternosImg}
        alt="Alternos videojuego"
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />

      <div className="relative z-10 text-center px-6">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg">
          Bienvenido a <span className="text-secondary">Alternos</span>
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6">
          Sumérgete en un mundo medieval de aventura pixelada. Explora, combate y conquista al Boss.
        </p>
        <button className="bg-secondary hover:bg-primary text-white font-semibold px-6 py-3 rounded-md shadow-lg transition duration-300">
          Descargar Ahora
        </button>
      </div>
    </motion.section>
  );
}

export default Banner;
