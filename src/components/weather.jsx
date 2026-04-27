import React, { useEffect, useRef, useState } from "react";
import "./weather.css";

const Weather = () => {
   const inputRef = useRef();
    const [weatherData,setWeatherData] = useState(false);
    
  const search = async (city) => {
    if(city === ""){
      alert("Enter city name");
      return;
    }
    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`

       const response = await fetch(url);
       const data = await response.json();
       console.log(data);
       setWeatherData({
       humidity : data.main.humidity,
       windSpeed : data.wind.speed,
       temperature :Math.floor( data.main.temp),
       location : data.name,
       description : data.weather[0].description,
       icon : data.weather[0].icon,

       });

    } catch (error) {
        setWeatherData(false);
        console.error("error fetching wethear data");
    }
  }  

  useEffect(() => {
    search("London");
  },[])


  return (
    <div className="weather-container">
      <div className="weather-card">
        <h2 className="title">Weather App</h2>

        {/* <form onSubmit={handleSearch} className="search-box"> */}
        <div  className="search-box">
          <input ref={inputRef}
            type="text"
            placeholder="Enter City..."
            
          />
          {/* <button type="submit"></button> */}
          <button  ><i className="fa-solid fa-magnifying-glass" onClick={() => search(inputRef.current.value)}></i></button>
          </div>
        {/* </form> */}
        
        {weatherData?<>

        <div className="weather-info">
          <img src={`https://openweathermap.org/img/wn/${weatherData.icon}@2x.png`} alt="weather icon" ></img>
          
          <p className="temp">{weatherData.temperature}°C</p>
          <h2>{weatherData.location}</h2>
          <h3>{weatherData.description}</h3>
          <div className="details">
            <div className="h">
            <h2>{weatherData.humidity}%</h2>
            <span>Humidity<i className="fa-solid fa-water"></i></span>
            </div>
            <div className="w">
            <h2>{weatherData.windSpeed}Km/h</h2>
            <span>Wind Speed<i className="fa-solid fa-wind"></i></span>
            </div>
          </div>
        </div>
        </>:<></>}
      </div>
    </div>
  );
}

export default Weather;