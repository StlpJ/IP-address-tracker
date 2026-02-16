import { MapContainer, useMapEvents } from 'react-leaflet'
import { TileLayer } from 'react-leaflet'
import { useMap } from 'react-leaflet'
import { Marker } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import './Map.css'
import { useState } from 'react'

interface IpData {
  ip: string;
  location: {
    country: string;
    region: string;
    city: string;
    lat: number;      // Attention : c'est un nombre (pour la carte)
    lng: number;      // Attention : c'est un nombre
    postalCode: string;
    timezone: string;
  };
  isp: string;
}

function Map({address} : {address:IpData}){
  
  const position = [address.location.lat, address.location.lng]
  
  function LocationMarker() {
  const [position, setPosition] = useState(null)
  const map = useMapEvents({
    click() {
      map.locate()
    },
    locationfound(e) {
      setPosition(e.latlng)
      map.flyTo(e.latlng, map.getZoom())
    },
  })

  return position === null ? null : (
    <Marker position={position}>
    </Marker>
  )
}
  return(
    <>
<MapContainer center={position} zoom={13} scrollWheelZoom={false} className="map">
  <TileLayer
    attribution='&copy; 
    <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
  />
  <Marker position={position}>
  </Marker>
  <LocationMarker/>
</MapContainer>
     </>
  )
}

export default Map;