import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react"
import'./WeatherApp.css'

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState(
        {
            city: "Patna",
            feelsLike: 17.17,
            humidity: 94,
            temp: 16.96,
            tempMax: 16.96,
            tempMin: 16.96,
            weather: "fog",
        }
    );

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }

    return (
        <div style={{textAlign: "center"}}>
            <h2 className="app-title">Weather App by Ashmil Ahmed</h2>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo} />
        </div>
    )
}