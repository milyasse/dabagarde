// Configuration publique (aucun secret). Surchargable via .env (voir .env.example).
const env = import.meta.env;

export const CONFIG = {
  dataUrl: (env.VITE_DATA_URL as string | undefined) || `${import.meta.env.BASE_URL}data`,
  // Fond de carte : imagerie satellite Esri World Imagery + routes et noms de lieux Esri, sans clé.
  satelliteUrl: (env.VITE_SATELLITE_URL as string | undefined) || 'https://services.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  satelliteLabelUrls: [
    'https://services.arcgisonline.com/arcgis/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}',
    'https://services.arcgisonline.com/arcgis/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
  ],
  satelliteAttribution:
    'Imagerie &copy; <a href="https://www.esri.com/">Esri</a>, Maxar, Earthstar Geographics · libellés &copy; Esri · données &copy; <a href="https://www.openstreetmap.org/copyright">contributeurs OpenStreetMap</a>',
  // OSRM (serveurs FOSSGIS, OpenStreetMap Allemagne) : voiture et piéton
  osrmCarUrl: (env.VITE_OSRM_CAR_URL as string | undefined) || 'https://routing.openstreetmap.de/routed-car',
  osrmFootUrl: (env.VITE_OSRM_FOOT_URL as string | undefined) || 'https://routing.openstreetmap.de/routed-foot',
  // Secours voiture : serveur de démonstration du projet OSRM
  osrmCarFallbackUrl: (env.VITE_OSRM_FALLBACK_CAR_URL as string | undefined) || 'https://router.project-osrm.org',
  nominatimUrl: (env.VITE_NOMINATIM_URL as string | undefined) || 'https://nominatim.openstreetmap.org',
  defaultCenter: { lat: 33.985, lng: -6.85 }, // entre Rabat, Salé et Témara
  maxRoutesBatch: 12,
};
