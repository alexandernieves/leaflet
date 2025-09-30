// src/components/AddPointModal.jsx
import React, { useState, useEffect } from "react";

export default function AddPointModal({ coords, onClose, onAdd }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Tienda");

  useEffect(() => {
    setName("");
    setCategory("Tienda");
  }, [coords]);

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal" onMouseDown={(e)=>e.stopPropagation()}>
        <h3 style={{marginTop:0}}>Agregar punto</h3>
        <div style={{fontSize:13, color:"#374151", marginBottom:10}}>
          Coordenadas: {coords ? `${Number(coords.lat).toFixed(5)}, ${Number(coords.lng).toFixed(5)}` : "-"}
        </div>

        <label className="label">Nombre</label>
        <input className="input" value={name} onChange={e=>setName(e.target.value)} placeholder="Nombre del lugar (ej: Tienda X)" />

        <label className="label">Categoría</label>
        <select className="input" value={category} onChange={e=>setCategory(e.target.value)}>
          <option>Tienda</option>
          <option>Cafetería</option>
          <option>Oficina</option>
          <option>Punto de interés</option>
        </select>

        <div style={{display:"flex", justifyContent:"flex-end", gap:8, marginTop:12}}>
          <button className="control-btn secondary" onClick={onClose}>Cancelar</button>
          <button className="control-btn" onClick={() => {
            if (!name.trim()) return alert("Ponle un nombre al punto.");
            // PASAMOS coords explicitamente al onAdd
            onAdd({ name: name.trim(), category, coords });
          }}>Agregar</button>
        </div>
      </div>
    </div>
  );
}
