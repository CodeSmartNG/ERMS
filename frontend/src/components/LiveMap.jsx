import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default Leaflet marker icons missing in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export default function LiveMap({ results }) {
  // Default center of Nigeria
  const center = [9.0820, 8.6753];

  return (
    <div className="card overflow-hidden" style={{ height: '500px' }}>
      <MapContainer center={center} zoom={6} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        {results.map((r) => {
          const gps = r.evidence?.gps;
          if (!gps || !gps.lat || !gps.lng) return null;

          // Color markers by status
          const color = r.status === 'VERIFIED' ? 'green' : r.status === 'FLAGGED' ? 'orange' : 'blue';

          return (
            <Marker key={r._id} position={[gps.lat, gps.lng]}>
              <Popup>
                <strong>PU: {r.puCode}</strong><br />
                Status: {r.status}<br />
                Votes Cast: {r.totalVotesCast}<br />
                <a href={`/admin/results/${r._id}`} className="text-brand-600 underline">View Details</a>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
