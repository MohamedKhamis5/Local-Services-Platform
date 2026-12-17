import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, useMap, useMapEvents } from "react-leaflet";
import { LuLocateFixed, LuMousePointerClick } from "react-icons/lu";
import { OSM_TILES, OSM_ATTRIBUTION, pinIcon } from "./leafletSetup";
import { CITY_COORDS, inEgypt } from "../../config/locale";

const round = (n) => Math.round(n * 1e6) / 1e6;

// نقل الخريطة لما المحافظة أو النقطة تتغير من برة
function Recenter({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom, { animate: true });
  }, [map, center, zoom]);
  return null;
}

function ClickToPlace({ onPick }) {
  useMapEvents({ click: (e) => onPick(e.latlng) });
  return null;
}

// اختيار الموقع: ضغطة على الخريطة، أو سحب الدبوس، أو "موقعي الحالي"
// value: { lat, lng } | null — onChange(value | null)
export default function LocationPicker({ value, city, onChange, height = "h-64" }) {
  const [geoError, setGeoError] = useState("");
  const [locating, setLocating] = useState(false);
  const lat = value?.lat ?? null;
  const lng = value?.lng ?? null;
  const hasPoint = lat !== null && lng !== null;
  const cityCenter = CITY_COORDS[city] || CITY_COORDS["القاهرة"];
  const center = useMemo(() => (lat !== null && lng !== null ? [lat, lng] : cityCenter), [lat, lng, cityCenter]);
  const icon = useMemo(() => pinIcon(), []);

  const pick = ({ lat, lng }) => {
    if (!inEgypt(lat, lng)) {
      setGeoError("اختار موقع داخل مصر");
      return;
    }
    setGeoError("");
    onChange({ lat: round(lat), lng: round(lng) });
  };

  const locate = () => {
    if (!navigator.geolocation) return setGeoError("المتصفح لا يدعم تحديد الموقع");
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        pick({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      () => {
        setLocating(false);
        setGeoError("تعذر تحديد موقعك — اسمح للمتصفح بالوصول للموقع أو اختار من الخريطة");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <div className="space-y-2">
      <div className={`relative ${height} rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700`} dir="ltr">
        <MapContainer center={center} zoom={hasPoint ? 16 : 12} scrollWheelZoom={false} className="h-full w-full z-0">
          <TileLayer url={OSM_TILES} attribution={OSM_ATTRIBUTION} />
          <Recenter center={center} zoom={hasPoint ? 16 : 12} />
          <ClickToPlace onPick={pick} />
          {hasPoint && (
            <Marker
              position={[value.lat, value.lng]}
              icon={icon}
              draggable
              title="موقع الزيارة — اسحب الدبوس لتعديله"
              alt="موقع الزيارة"
              eventHandlers={{ dragend: (e) => pick(e.target.getLatLng()) }}
            />
          )}
        </MapContainer>
        {!hasPoint && (
          <span className="pointer-events-none absolute top-3 right-3 z-[400] inline-flex items-center gap-1.5 rounded-lg bg-white/95 dark:bg-slate-900/95 px-3 py-1.5 text-[11px] font-bold text-slate-700 dark:text-slate-300 shadow" dir="rtl">
            <LuMousePointerClick className="text-[#F97316]" /> اضغط على الخريطة لتحديد الموقع بدقة
          </span>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={locate}
          disabled={locating}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006591] dark:text-sky-400 hover:underline cursor-pointer disabled:opacity-60"
        >
          <LuLocateFixed /> {locating ? "جاري تحديد موقعك..." : "استخدم موقعي الحالي"}
        </button>
        {hasPoint && (
          <button type="button" onClick={() => onChange(null)} className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer">
            إزالة الموقع من الخريطة
          </button>
        )}
      </div>
      {geoError && <p className="text-[11px] font-semibold text-rose-700 dark:text-rose-400">{geoError}</p>}
    </div>
  );
}
