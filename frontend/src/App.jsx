import { useState } from 'react'
import axios from "axios";
import "./App.css";


function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const searchWeather = async () => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:8000/api/weather/?city=${city}`
      );
      setWeather(res.data);
    } catch (err) {
      console.log(err);
      setWeather(null);
    }
  };

  const imageRes = async () => {
    try {
      const res = await axios.get(
        `https://api.unsplash.com/photos/random?query=${city}&client_id=cxvPDmap4X8EXW6Qay3ggOXzypscTpzxDjJ4YT2FOaE`
      );
      const imageUrl = res.data.urls.regular;
      document.body.style.backgroundImage = `url(${imageUrl})`;
      document.body.style.backgroundSize = "cover";
      document.body.style.backgroundPosition = "center";
      document.body.style.backgroundRepeat = "no-repeat";
    } catch (err) {
      console.log(err);
      document.body.style.backgroundImage = 'none';
    }
  };

  return (
    <>
      <div className="container">
        <h1>🌦️ Weather App</h1>

        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={()=>{searchWeather(); imageRes()}}>Search</button>

        {weather && (
          <div className="weather-box">
            <h2>{weather.city}</h2>
            <p>{weather.temperature}°C</p>
            <p>{weather.description}</p>
            <p>Humidity: {weather.humidity}%</p>
            <p>Wind: {weather.wind} m/s</p>

            <img
              className="weather-icon"
              src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
              alt="icon"
            />
          </div>
        )}
      </div>
    </>
  )
}

export default App
