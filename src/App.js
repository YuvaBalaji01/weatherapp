import { useState } from "react";
import axios from "axios";

function App() {
  const [cityName, setCityName] = useState("");
  const [data, setData] = useState({});

  const searchCity = (e) => {
    if (e.key === "Enter") {
      axios
        .get(
          `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=36aab99dcfdf8d079f6e1f2919052947`
        )
        .then((response) => {
          setData(response.data);
        })
        .catch((error) => {
          alert("City not found");
          console.error(error);
        });

      setCityName("");
    }
  };

  return (
  <div className="app-container">
    <div className="header">
      <input
        type="text"
        placeholder="Search City..."
        value={cityName} 
        onChange={(e) => setCityName(e.target.value)}
        onKeyDown={searchCity}
      />
    </div>

    
    {data.name ? 
    
     (
      <>
        <div className="main">
          <div className="location">
            <h1>{data.name}</h1>
            {data.weather?.[0]?.main && <p className="condition-text">{data.weather[0].main}</p>}
          </div>

          <div className="temp">
            <h1>{(data.main.temp - 273.15).toFixed(1)}°C</h1>
          </div>
          
          <div className="pressure-info">
            <p>Pressure: {data.main.pressure} hPa</p>
          </div>
        </div>

        <div className="footer">
          <div className="footer-item">
            <span>Humidity</span>
            <span>{data.main.humidity}%</span>
          </div>
          <div className="footer-item">
            <span>Wind</span>
            <span>{data.wind.speed} m/s</span>
          </div>
          <div className="footer-item">
            <span>Feels Like</span>
            <span>{(data.main.feels_like - 273.15).toFixed(1)}°C</span>
          </div>
        </div>
      </>
    )
    :
    (
    <>
        <div className="main">
          <div className="location">
            <h1>City</h1>
            <p className="condition-text">Search City</p>
          </div>

          <div className="temp">
            <h1>--°C</h1>
          </div>
          
          <div className="pressure-info">
            <p>Pressure: -- hPa</p>
          </div>
        </div>

        <div className="footer">
          <div className="footer-item">
            <span>Humidity</span>
            <span>--%</span>
          </div>
          <div className="footer-item">
            <span>Wind</span>
            <span>-- m/s</span>
          </div>
          <div className="footer-item">
            <span>Feels Like</span>
            <span>--°C</span>
          </div>
        </div>
      </>
    )
   
    }
  </div>
);
}

export default App;
