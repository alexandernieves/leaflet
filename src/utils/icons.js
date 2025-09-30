import L from "leaflet";
import 'leaflet.awesome-markers';

export const getIconForCategory = (category) => {
  switch(category) {
    case "Tienda":
      return L.AwesomeMarkers.icon({
        icon: 'shopping-cart',
        markerColor: 'blue',
        prefix: 'fa',
      });
    case "Cafetería":
      return L.AwesomeMarkers.icon({
        icon: 'coffee',
        markerColor: 'brown',
        prefix: 'fa',
      });
    case "Oficina":
      return L.AwesomeMarkers.icon({
        icon: 'building',
        markerColor: 'green',
        prefix: 'fa',
      });
    case "Punto de interés":
      return L.AwesomeMarkers.icon({
        icon: 'map-marker-alt',
        markerColor: 'red',
        prefix: 'fa',
      });
    default:
      return L.AwesomeMarkers.icon({
        icon: 'map-marker-alt',
        markerColor: 'gray',
        prefix: 'fa',
      });
  }
};
