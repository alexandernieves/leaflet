// src/components/MapView.jsx
import React, { useEffect } from "react";
import * as L from "leaflet";
import { MapContainer, TileLayer, useMapEvents, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster";
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";

/* ---------------------------
   Opciones de Tile Providers
   (incluye MapTiler con key de demo)
   --------------------------- */
const TILE_PROVIDERS = {
  "MapTiler Basic": {
    url: "https://api.maptiler.com/maps/basic-v2/256/{z}/{x}/{y}.png?key=get_your_own_OpIi9ZULNHzrESv6T2vL",
    attribution: '&copy; <a href="https://www.maptiler.com/">MapTiler</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
  },
  "MapTiler Streets": {
    url: "https://api.maptiler.com/maps/streets-v2/256/{z}/{x}/{y}.png?key=get_your_own_OpIi9ZULNHzrESv6T2vL",
    attribution: '&copy; <a href="https://www.maptiler.com/">MapTiler</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
  },
  "MapTiler Outdoors": {
    url: "https://api.maptiler.com/maps/outdoor-v2/256/{z}/{x}/{y}.png?key=get_your_own_OpIi9ZULNHzrESv6T2vL",
    attribution: '&copy; <a href="https://www.maptiler.com/">MapTiler</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
  },
  "MapTiler Satellite": {
    url: "https://api.maptiler.com/maps/satellite/256/{z}/{x}/{y}.jpg?key=get_your_own_OpIi9ZULNHzrESv6T2vL",
    attribution: '&copy; <a href="https://www.maptiler.com/">MapTiler</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
  },
  "CartoDB Positron": {
    url: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
    attribution:
      '&copy; <a href="https://carto.com/attributions">CARTO</a> &copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
  },
  "CartoDB Dark": {
    url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    attribution:
      '&copy; <a href="https://carto.com/attributions">CARTO</a> &copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
  },
  "Stamen Toner Lite": {
    url: "https://stamen-tiles.a.ssl.fastly.net/toner-lite/{z}/{x}/{y}.png",
    attribution:
      'Map tiles by <a href="http://stamen.com">Stamen Design</a>, ' +
      '<a href="http://creativecommons.org/licenses/by/3.0">CC BY 3.0</a> — ' +
      '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>',
  },
  "Stamen Watercolor": {
    url: "https://stamen-tiles.a.ssl.fastly.net/watercolor/{z}/{x}/{y}.jpg",
    attribution:
      'Map tiles by <a href="http://stamen.com">Stamen Design</a>, ' +
      '<a href="http://creativecommons.org/licenses/by/3.0">CC BY 3.0</a> — ' +
      '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>',
  },
  "Esri WorldImagery": {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: "Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics",
  },
  "OpenStreetMap (default)": {
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>',
  },
};

/* ---------------------------
   Fix icon default (we'll use customPNG below)
   --------------------------- */
// Comentamos el mergeOptions para icon por seguridad. Usaremos customIcon.
try {
  // evita error si leaflet no está definido en SSR
  // import por Vite ya carga la CSS
} catch (e) {}

/* ---------------------------
   Click handler
   --------------------------- */
function ClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      if (onMapClick) onMapClick(e.latlng);
    },
  });
  return null;
}

/* ---------------------------
   Cluster layer con icono custom (ubicaciones.png en public)
   --------------------------- */
function ClusterLayer({ points }) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    // crear grupo cluster
    const clusterGroup = L.markerClusterGroup({
      chunkedLoading: true,
      maxClusterRadius: 60,
      spiderfyOnMaxZoom: true,
      showCoverageOnHover: false,
    });

    // icono con PNG en public/
    const customIcon = L.icon({
      iconUrl: "/ubicaciones.png",
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      popupAnchor: [0, -35],
      shadowUrl: null,
    });

    // añadir markers
    points.forEach((pt) => {
      const lat = Number(pt.lat);
      const lng = Number(pt.lng);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;

      const marker = L.marker([lat, lng], { icon: customIcon });
      const html = `<div style="min-width:160px">
        <strong style="display:block;margin-bottom:6px;">${pt.name}</strong>
        <small style="color:#6b7280">${pt.category}</small>
      </div>`;
      marker.bindPopup(html);
      clusterGroup.addLayer(marker);
    });

    map.addLayer(clusterGroup);

    // ajustar vista si hay puntos
    if (points.length) {
      try {
        const bounds = clusterGroup.getBounds();
        const valid =
          bounds &&
          (typeof bounds.isValid === "function" ? bounds.isValid() : !!bounds.isValid);
        if (valid) {
          map.fitBounds(bounds, { padding: [60, 60], maxZoom: 14 });
        }
      } catch (e) {
        // ignore
      }
    }

    return () => {
      try {
        map.removeLayer(clusterGroup);
      } catch (e) {}
    };
  }, [map, points]);

  return null;
}

/* ---------------------------
   MAPVIEW principal con estilo MapTiler Streets fijo
   --------------------------- */
export default function MapView({ points = [], onRequestAdd = () => {} }) {
  // Usar MapTiler Streets como estilo fijo
  const provider = TILE_PROVIDERS["MapTiler Streets"];

  useEffect(() => {
    console.log("MapView mounted, points:", points.length);
  }, [points]);

  return (
    <div style={{ position: "relative", height: "100%" }}>

      {/* MapContainer */}
      <MapContainer
        center={[40.4168, -3.7038]}
        zoom={6}
        style={{ height: "100%", width: "100%" }}
        preferCanvas={true}
      >
        <TileLayer
          url={provider.url}
          attribution={provider.attribution}
        />

        <ClickHandler onMapClick={onRequestAdd} />
        <ClusterLayer points={points} />
      </MapContainer>
    </div>
  );
}
