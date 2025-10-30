import { useWeatherContext } from "../context/weatherContext"
import WeatherCard from "./WeatherCard";

const WeatherList = () => {
    const {state} = useWeatherContext();
    const {cities} = state

    console.log("inlist", cities)
                            
  return (
    <div className=" text-center relative  h-full">
        <WeatherCard key={cities} city={cities}/>
    </div>
  )
}
                    

export default WeatherList
