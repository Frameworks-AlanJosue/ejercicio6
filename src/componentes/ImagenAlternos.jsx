import alternosImg from "../assets/alternos.png";

function ImagenAlternos() {
  return (
    <div className="relative w-full bg-black py-12 flex justify-center items-center">

      <img
        src={alternosImg}
        alt="Alternos videojuego"
        className="w-full max-w-7xl object-cover rounded-xl shadow-2xl"
      />

      <div className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-gray-900 bg-opacity-80 text-white p-6 rounded-lg shadow-lg max-w-2xl">
        <h2 className="text-2xl font-bold mb-4">Descripción</h2>
        <p className="text-lg leading-relaxed">

         Diseñar y desarrollar una plataforma web para comercializar mi videojuego llamado
         <span className="text-secondary font-semibold">Alternos</span>,ofreciendo
         funcionalidades de comunidad, compra, soporte, y promoción audiovisual. 
         La página será el punto central de interacción entre jugadores, desarrolladores y 
         potenciales compradores.

        </p>
      </div>
    </div>
  );
}

export default ImagenAlternos;
