import { useEffect, useState } from 'react'
import './App.css'
import IPInfo from './components/IPInfo';
import Map from './components/Map';
import SearchBar from './components/SearchBar';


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

function App() {

  const [address, setAddress] = useState<IpData | null>(null);
  const [loading, setLoading] =useState<boolean>(true)

  useEffect(() => {
    try{
        const apiKey = import.meta.env.VITE_IPIFY_KEY
          fetch(`https://geo.ipify.org/api/v2/country,city?${apiKey}`)
            .then ((response) => response.json())
            .then ((data) => setAddress(data))
        setLoading(false)
    } catch (error) {
      console.error(`API error`);
      setLoading(false)

}

  },[])
console.log(address)
  return (
  <div className='app'>
      <h1>IP Address Tracker</h1>
      <input type="text"  placeholder='Search for any IP address or domain'/>
      <button>Search</button>
      {/* 1. On vérifie si "address" existe AVANT d'essayer de l'afficher */}
      {address ? (
        
        <section className='app-info'>
        <IPInfo address={address} />
        </section>
      ) : (
        /* 2. Sinon, on affiche un chargement */
        <p>Chargement...</p>
      )}
      {address ? (
    <section className='app-map'>
      <Map address={address}/>
    </section>
      ):(
        <p>...</p>
      )
      }

  </div>
  )
}

export default App
