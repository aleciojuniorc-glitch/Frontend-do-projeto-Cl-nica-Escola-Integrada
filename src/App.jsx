import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Especialidades from "./pages/Especialidades";
import Exames from "./pages/Exames";
import Agendamento from "./pages/Agendamento";
import Cadastro from "./pages/Cadastro";
import Sobre from "./pages/Sobre";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/especialidades" element={<Especialidades />} />
            <Route path="/exames" element={<Exames />} />
            <Route path="/agendamento" element={<Agendamento />} />
            <Route path="/cadastro" element={<Cadastro />} />
            <Route path="/sobre" element={<Sobre />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
