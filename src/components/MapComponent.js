import React, { useState, memo, useEffect } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';

import Locate from './Locate';
import MarkerList from './MarkerList';

import getCurrentLocation from '../utils/getCurrentLocation';

import {center,mapContainerStyle}  from '../config/settings';

const RecenterOnLocation = ({ position }) => {
  const map = useMap();

  useEffect(() => {
    if(position) map.setView(position, map.getZoom());
  }, [position, map]);

  return null;
}

const MapComponent = ({ trips }) => {
  const [ position, setPosition ] = useState(null);

  useEffect(() => {
    getCurrentLocation().then((data) => {
      if(data) setPosition(data);
    });
  }, []);

  return (
    <MapContainer
      center={center}
      zoom={4.5}
      style={mapContainerStyle}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <RecenterOnLocation position={position} />
      <Locate />
      <MarkerList markers={trips} />
    </MapContainer>
  );
}

export default memo(MapComponent)
