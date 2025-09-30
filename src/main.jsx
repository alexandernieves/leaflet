import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

// leaflet CSS
import "leaflet/dist/leaflet.css";
// markercluster CSS
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";
import 'leaflet.markercluster/dist/leaflet.markercluster.js';
import 'leaflet.awesome-markers/dist/leaflet.awesome-markers.css';
import 'leaflet.awesome-markers';


createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
