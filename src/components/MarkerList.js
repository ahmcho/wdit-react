import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet.markercluster';

const luggageIcon = L.icon({
  iconUrl: '/luggage.png',
  iconSize: [30, 30],
  iconAnchor: [15, 15]
});

const escapeHtml = (text = '') => String(text)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const MarkerList = ({markers}) => {
  const map = useMap();

  useEffect(() => {
    const cluster = L.markerClusterGroup();

    Object.values(markers).forEach((trip) => {
      const marker = L.marker(
        [trip.geometry.coordinates[1], trip.geometry.coordinates[0]],
        { icon: luggageIcon }
      );
      marker.bindPopup(
        `<strong><a href="/trips/${encodeURIComponent(trip._id)}">${escapeHtml(trip.description)}</a></strong>` +
        `<p>Rating: ${escapeHtml(trip.rating)}/5</p>`
      );
      cluster.addLayer(marker);
    });

    map.addLayer(cluster);
    return () => {
      map.removeLayer(cluster);
    };
  }, [map, markers]);

  return null;
}

export default MarkerList;
