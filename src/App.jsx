import Navbar from './componentes/Navbar'
import ImagenAlternos from './componentes/ImagenAlternos';
import Banner from "./componentes/Banner";

const App = () => {
  return (
    <div className='overflow-x-hidden'>
      <Navbar />
      <Banner />
      <main className="bg-gray-950 text-white min-h-screen"> <ImagenAlternos />
      </main>
    </div>
    
  )
}


export default App
