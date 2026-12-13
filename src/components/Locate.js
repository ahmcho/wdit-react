import { useMap } from 'react-leaflet';

const Locate = () => {
    const map = useMap();

    return(
      <div style={{ position: 'absolute', top: 0, right: 0, zIndex: 1000 }}>
        <button
            className="locate"
            onClick={() => {
              navigator.geolocation.getCurrentPosition((position) => {
                  map.setView([position.coords.latitude, position.coords.longitude], 14);
              }, () => null)
            }}
            title="Get current location"
          >
          <img width="40px" src="locate.png" alt="compass-locate me"/>
        </button>
      </div>
    )
}

export default Locate;
