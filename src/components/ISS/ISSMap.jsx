import { useEffect, useMemo } from 'react';
import { DivIcon } from 'leaflet';
import { MapContainer, Marker, Polyline, TileLayer, Tooltip, useMap } from 'react-leaflet';

function MapAutoPan({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.setView([position.lat, position.lng], map.getZoom(), { animate: true });
    }
  }, [map, position]);

  return null;
}

function ISSMap({ position, positions, speed }) {
  const markerIcon = useMemo(() => new DivIcon({
    className: '',
    html: '<div class="rocket-marker">🚀</div>',
    iconSize: [42, 42],
    iconAnchor: [21, 21],
  }), []);

  const path = positions.map((item) => [item.lat, item.lng]);
  const center = position ? [position.lat, position.lng] : [0, 0];

  return (
    <div className="h-[350px] overflow-hidden rounded-md border border-slate-200 dark:border-slate-800">
      <MapContainer center={center} zoom={3} scrollWheelZoom className="z-0">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {path.length > 1 && <Polyline positions={path} pathOptions={{ color: '#ef4444', weight: 3 }} />}
        {position && (
          <Marker position={[position.lat, position.lng]} icon={markerIcon}>
            <Tooltip direction="top" offset={[0, -18]} opacity={1}>
              <div className="text-xs">
                <div>Lat: {position.lat.toFixed(4)}</div>
                <div>Lng: {position.lng.toFixed(4)}</div>
                <div>Speed: {speed.toFixed(0)} km/h</div>
              </div>
            </Tooltip>
          </Marker>
        )}
        <MapAutoPan position={position} />
      </MapContainer>
    </div>
  );
}

export default ISSMap;
