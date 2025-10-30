import { useState } from "react"
import { useWeatherContext } from "../context/weatherContext";

export default function CityManager() {
    const { dispatch} =  useWeatherContext()
    const [newCity, setNewCity] = useState("");
    
  return (
    <div className="text-center relative mt-20 h-full flex justify-center">
        <input 
        className="border border-blue-300 w-60 h-8 rounded-[10px] text-center uppercase font-medium "
        type="text" value={newCity} placeholder="Enter city ..."
        onChange={(e) => setNewCity(e.target.value)}/>

        <button 
        className="bg-blue-500 text-black border-white h-8 rounded-[10px] font-medium text-[12px] px-2 mx-2"
        onClick={() => dispatch({type:"ADD_CITY", payload: newCity})}>SEARCH CITY</button>
                                                                       
    </div>
  )
}
