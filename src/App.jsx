import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CareProvider } from "./context/CareContext";
import Home from "./pages/Home";
import Care from "./pages/Care";
import ControlRoom from "./pages/ControlRoom";
import OpsMap from "./pages/OpsMap";

export default function App() {
  return (
    <CareProvider>
      <BrowserRouter>
        <div className="h-screen bg-paper">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/care/:personaId" element={<Care />} />
            <Route path="/relay" element={<ControlRoom />} />
            <Route path="/map" element={<OpsMap />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </div>
      </BrowserRouter>
    </CareProvider>
  );
}
