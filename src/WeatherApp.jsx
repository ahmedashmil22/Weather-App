import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react"
import'./WeatherApp.css'

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState(
        // {
        //     city: "",
        //     feelsLike: null,
        //     humidity: null,
        //     temp: null,
        //     tempMax: null,
        //     tempMin: null,
        //     weather: "",
        // }
        null
    );

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }

    return (
        <div style={{textAlign: "center"}}>
            <h2 className="app-title">Weather App by Ashmil Ahmed</h2>
            <SearchBox updateInfo={updateInfo} />
            {weatherInfo && <InfoBox info={weatherInfo} />}
        </div>
    )
}