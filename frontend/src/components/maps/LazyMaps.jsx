import { lazy, Suspense } from "react";

// الخرائط بتتحمل عند الحاجة فقط (Leaflet مش جوه الحزمة الرئيسية)
const LocationPickerImpl = lazy(() => import("./LocationPicker"));
const MapViewImpl = lazy(() => import("./MapView"));

const MapSkeleton = ({ height = "h-48" }) => (
  <div className={`${height} rounded-2xl bg-slate-100 dark:bg-slate-800 animate-pulse flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-400`}>
    جاري تحميل الخريطة...
  </div>
);

export function LocationPicker(props) {
  return (
    <Suspense fallback={<MapSkeleton height={props.height || "h-64"} />}>
      <LocationPickerImpl {...props} />
    </Suspense>
  );
}

export function MapView(props) {
  return (
    <Suspense fallback={<MapSkeleton height={props.height} />}>
      <MapViewImpl {...props} />
    </Suspense>
  );
}
