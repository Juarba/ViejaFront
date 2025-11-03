import React, { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import axios from "axios";
import motoIcon from "../../assets/delivery-bike.png"
// Icono personalizado para los deliveries
const deliveryIcon = L.icon({
  iconUrl: motoIcon,
  iconSize: [36, 36],
  iconAnchor: [18, 36],
  popupAnchor: [0, -28],
});

const AdminMap = () => {
  const [locations, setLocations] = useState([]);
  const [error, setError] = useState("");

  const fetchLocations = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/Delivery/locations`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("jwtToken")}` },
      });
      setLocations(Array.isArray(res.data) ? res.data : []);
      setError("");
    } catch (err) {
      console.error("Error al obtener ubicaciones", err);
      setError("No se pudieron cargar las ubicaciones.");
    }
  };

  useEffect(() => {
    fetchLocations();
    const interval = setInterval(fetchLocations, 5000); // actualiza cada 5 segundos
    return () => clearInterval(interval);
  }, []);

  // Centro inicial: si hay ubicaciones, toma la primera; si no, un fallback neutro.
  const initialCenter = useMemo(() => {
    if (locations.length > 0) return [locations[0].lat, locations[0].lon];
    return [-31.417, -64.183]; // Córdoba (fallback). Cambiá por tu zona si querés.
  }, [locations]);

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-zinc-800/60 bg-zinc-900/30">
      {/* Altura controlada por Tailwind: sin estilos inline */}
      <MapContainer
        className="h-[600px] w-full md:h-[700px]"
        center={initialCenter}
        zoom={13}
        scrollWheelZoom
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {locations.map((loc) => (
          <Marker key={loc.idDelivery} position={[loc.lat, loc.lon]} icon={deliveryIcon}>
            <Popup>
              <div className="text-sm">
                <p className="font-semibold">{loc.userName}</p>
                <p>Lat: {loc.lat}</p>
                <p>Lon: {loc.lon}</p>
                <p>
                  Actualizado: {new Date(loc.ultimaActualizacion).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {error && (
        <div className="mx-3 my-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}
    </div>
  );
};

export default AdminMap;
