import { useWeather } from "../api/weatherAPI"
import { useWeatherContext } from "../context/weatherContext"
import WeatherChart from "./WeatherChart"

const  FavDetails = ({ FavCity }) => {

    const { data, isLoading, isError } = useWeather(FavCity)
    const { state} = useWeatherContext()


    const chartData = data.chartData

    if (isLoading ) return <p>Loading.....</p>
    if (isError) return <p>Error to fetch data.....</p>
    
    console.log("chart", data.chartData)
    const temp = state.unit === "C" ?
        data.weather.temperature : (data.weather.temperature * 9) / 5 + 32;
    return (
        <div>
            <div className="">{FavCity}</div>  
            <p>🌡️ {temp}°{state.unit}</p>
            <p>💨 Wind: {data.weather.windspeed} km/h</p>
            <WeatherChart weather={chartData}/>
        </div>
    )
}

export default FavDetails
