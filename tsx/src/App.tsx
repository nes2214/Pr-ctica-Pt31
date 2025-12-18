import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Header } from "./components/Header.tsx";
import Home from "./components/home.tsx";
import PDBView from "./components/PDBView.tsx";
import { Capçelera } from "./components/Capçelera.tsx";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      {/* Header fijo */}
      <Header />

      {/* Contenido dinámico según ruta */}
      <main className="pt-20 pb-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pdbview" element={<PDBView />} />
        </Routes>
      </main>

      {/* Footer fijo */}
      <Capçelera />
    </BrowserRouter>
  );
}

export default App;
