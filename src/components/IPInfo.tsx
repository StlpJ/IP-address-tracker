import './IPInfo.css'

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

function IPInfo({address} : {address:IpData}) {
return(
<>
    <section className="ipinfo-results">

      <article className='ipinfo-info-item'>
        <h2 className='ipinfo-label'>IP ADDRESS</h2>
         <p className='ipinfo-value'>{address.ip}</p>
      </article>

      <article className='ipinfo-info-item'>
        <h2 className='ipinfo-label'>LOCATION</h2>
          <p className='ipinfo-value'>
            {address.location.city}, {}
            {address.location.region},<br />
            {address.location.country}, {}
            {address.location.postalCode}</p>
      </article>

      <article className='ipinfo-info-item'>
        <h2 className='ipinfo-label'>TIMEZONE</h2>
         <p className='ipinfo-value'>{address.location.timezone}</p>
      </article>

      <article className='ipinfo-info-item'>
        <h2 className='ipinfo-label'>ISP</h2>
          <p className='ipinfo-value'>{address.isp}</p>
      </article>

    </section>
</>
)
}

export default IPInfo;