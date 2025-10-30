import { useState } from "react"
import { useWeather } from "../api/weatherAPI"
import { useWeatherContext } from "../context/weatherContext"
import FavDetails from "./FavDetails"

const WeatherCard = ({ city }) => {
    const { state, dispatch } = useWeatherContext()
    const { data, isLoading, isError } = useWeather(city)
    const { favorites } = state
    const [showDetails, setShowDetails] = useState(false);

    
    const isFav = favorites.some(item => item.name === city)


    const temp = state.unit === "C" ?
        data?.weather.temperature : (data.weather.temperature * 9) / 5 + 32;

    if (isLoading) 
    
        return state.cities?.length > 0 && <p>Loading.....</p>    
    
    if (isError) 
    
       return state?.cities?.length && <p>Error to fetch data.....</p>     
    

    

    return (
        <div className="uppercase relative -left-15 ">
            <div className="">
                <div className="font-extrabold py-2">{city}</div>
                
                <p className="inline">🌡️ {temp}°{state.unit}</p>
                {state?.cities?.length>0 &&(     <button 
        className="bg-blue-500 text-black border-white h-8 rounded-[10px] font-medium ml-3 text-[12px] px-2 inline-block"
        onClick={() => dispatch({type: "TOGGLE_UNIT"})}> °C/°F</button>)}
                
                <p>💨 Wind: {data.weather.windspeed} km/h</p>
                <button 
                className="border-4 rounded-[10px] p-2 my-7 font-medium text-blue-500 border-blue-950"
                 onClick={() => dispatch({ type: "ADD_FAV", payload: city })}>
                    {isFav ? "★ Favorite" : "☆ Mark Favorite"}
                </button>
                <button 
                className="border-4 rounded-[10px] p-2 m-3 font-medium text-blue-500 border-blue-950"
                 onClick={() => {setShowDetails(!showDetails)}}>
                     {showDetails ? "Hide" : "show"}
                </button>
                {showDetails && 
                    <div className="ml-10">
                        <FavDetails key={city} FavCity={city}/>
                    </div>}
            </div>
               
            
            <div className="text-center">
                {favorites?.length > 0 && (<div className="font-extrabold text-3xl  ml-20 p-6 bottom-10 ">FAVORITES</div>)}
                <ul className=" relative left-10">
                    {state.favorites.map(items => (
                        <div className="">
                            <li className="font-extrabold p-4 text-2xl">★ {items.name}</li>
                            <button
                            className="border border-blue-300 w-40 h-8 rounded-[10px] text-center uppercase font-medium m-4"
                             onClick={() => dispatch({ type: "SHOW" , payload: items.name})}>SHOW DETAILS</button>
                            <button
                            className="border border-blue-300 w-40 h-8 rounded-[10px] text-center uppercase font-medium"
                             onClick={() => dispatch({ type: "REMOVE", payload: items.name })}>REMOVE FROM FAV</button>
                            {items.visiblity === "show" ?
                                <FavDetails key={items.name} FavCity={items.name}/> : 
                                ""}            
                        </div>
                    ))}
                </ul>
            </div>

        </div>
    )
}

export default WeatherCard
