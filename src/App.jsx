import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Contacto from "./pages/Contacto";
import Servicios from "./pages/Servicios"; 
import ImageUploader from "./ImageUploader";
import Api from "./pages/Api"; // 👈 Importa el nuevo componente


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<ImageUploader />} />   
        <Route path="/servicios" element={<Servicios />} /> 
        <Route path="/contacto" element={<Contacto />} />  
        <Route path="/api" element={<Api />} />    
      </Routes>
    </BrowserRouter>
  );
}

export default App;
