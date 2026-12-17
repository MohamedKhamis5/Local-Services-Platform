// إعداد Leaflet المشترك (قرار 4: OpenStreetMap بدون مفتاح API)
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export const OSM_TILES = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
export const OSM_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

// دبوس HTML بدل صور Leaflet الافتراضية (اللي بتضيع مع Vite)
export const pinIcon = (color = "#F97316") =>
  L.divIcon({
    className: "",
    html: `<span style="display:block;width:30px;height:30px;border-radius:50% 50% 50% 0;background:${color};transform:rotate(-45deg);border:3px solid #fff;box-shadow:0 4px 10px rgba(0,0,0,.3)"></span>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -28],
  });
