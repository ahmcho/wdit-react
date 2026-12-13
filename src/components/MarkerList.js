import React from 'react';
import { Marker, Popup } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import L from 'leaflet';
import { Link as RouterLink } from 'react-router-dom';

import Typography from '@material-ui/core/Typography';
import Link from '@material-ui/core/Link';

import RatingBar from './RatingBar';

const luggageIcon = L.icon({
  iconUrl: '/luggage.png',
  iconSize: [30, 30],
  iconAnchor: [15, 15]
});

const MarkerList = ({markers}) => {
  const trips = Object.values(markers);

  return(
    <MarkerClusterGroup>
      {trips.map(trip => (
        <Marker
          key={trip._id}
          position={[trip.geometry.coordinates[1], trip.geometry.coordinates[0]]}
          icon={luggageIcon}
        >
          <Popup>
            <Typography variant="subtitle1">
              <Link
                underline="none"
                component={RouterLink}
                to={`/trips/${trip._id}`}>
                {trip.description}
              </Link>
            </Typography>
            <Typography variant="subtitle2" gutterBottom>
              <RatingBar data={trip.rating} />
            </Typography>
          </Popup>
        </Marker>
      ))}
    </MarkerClusterGroup>
  )
}

export default MarkerList;
