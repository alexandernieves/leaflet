// src/App.jsx
import React, { useEffect, useState } from "react";
import MapView from "./components/MapView";
import AddPointModal from "./components/AddPointModal";

const STORAGE_KEY = "leaflet-demo:points:v1";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [addLatLng, setAddLatLng] = useState(null); // coords donde queremos añadir
  const [points, setPoints] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.warn("localStorage parse error", e);
      return [];
    }
  });

  // persistir en localStorage cada vez que cambien los puntos
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(points));
    } catch (e) {
      console.warn("localStorage set error", e);
    }
  }, [points]);

  function openAddModal(coords) {
    setAddLatLng(coords);
    setModalOpen(true);
  }

  function handleAddPoint(data) {
    // data: { name, category, coords }
    const { coords, name, category } = data;
    if (!coords) {
      // fallback: usa addLatLng si por alguna razón no vino
      if (!addLatLng) return alert("No hay coordenadas definidas.");
    }
    const lat = coords?.lat ?? addLatLng?.lat;
    const lng = coords?.lng ?? addLatLng?.lng;
    const id = Date.now();
    const newPoint = { id, name, category, lat: Number(lat), lng: Number(lng) };
    setPoints(prev => [...prev, newPoint]);
    setModalOpen(false);
    setAddLatLng(null);
  }

  function handleReset() {
    setPoints([]);
    try { localStorage.removeItem(STORAGE_KEY); } catch(e){}
  }

  return (
    <div className="app">
      <div className="header">
        <div>
          <div className="title">Mapa interactivo — registrar puntos (Leaflet)</div>
        </div>

        <div style={{display:"flex", gap:8}}>
          <button className="control-btn secondary card" onClick={handleReset}>Reset (borrar puntos)</button>
        </div>
      </div>

      <div className="card map-box">
        <MapView points={points} onRequestAdd={(latlng) => openAddModal(latlng)} />
      </div>

      {modalOpen && (
        <AddPointModal
          coords={addLatLng}
          onClose={() => setModalOpen(false)}
          onAdd={(data) => handleAddPoint(data)}
        />
      )}
    </div>
  );
}
