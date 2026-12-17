import { useEffect, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { OSM_TILES, OSM_ATTRIBUTION, pinIcon } from "./leafletSetup";
import { CITY_COORDS } from "../../config/locale";

function FitPoints({ points, fallback }) {
  const map = useMap();
  useEffect(() => {
    if (points.length > 1) map.fitBounds(L.latLngBounds(points.map((p) => [p.lat, p.lng])), { padding: [30, 30] });
    else if (points.length === 1) map.setView([points[0].lat, points[0].lng], 15);
    else map.setView(fallback, 11);
  }, [map, points, fallback]);
  return null;
}

// عرض فقط: نقطة أو أكثر (العناوين المحفوظة، موقع الطلب)
// points: [{ id, lat, lng, label, active }]
export default function MapView({ points = [], city, height = "h-48" }) {
  // مفتاح ثابت للنقاط عشان الخريطة ما تتحركش مع كل إعادة رسم للصفحة
  const pointsKey = JSON.stringify(points.map((p) => [p.id, p.lat, p.lng, p.label, p.active]));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const valid = useMemo(() => points.filter((p) => p.lat != null && p.lng != null), [pointsKey]);
  const fallback = useMemo(() => CITY_COORDS[city] || CITY_COORDS["القاهرة"], [city]);
  const icons = useMemo(() => ({ active: pinIcon("#F97316"), normal: pinIcon("#006591") }), []);

  return (
    <div className={`${height} rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700`} dir="ltr">
      <MapContainer center={fallback} zoom={11} scrollWheelZoom={false} className="h-full w-full z-0">
        <TileLayer url={OSM_TILES} attribution={OSM_ATTRIBUTION} />
        <FitPoints points={valid} fallback={fallback} />
        {valid.map((p) => (
          <Marker key={p.id || `${p.lat},${p.lng}`} position={[p.lat, p.lng]} icon={p.active ? icons.active : icons.normal} title={p.label || "الموقع"} alt={p.label || "الموقع"}>
            {p.label && <Popup>{p.label}</Popup>}
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
