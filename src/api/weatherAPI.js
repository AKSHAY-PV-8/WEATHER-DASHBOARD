import { useQuery } from "@tanstack/react-query"
import axios from "axios"


export const useWeather = (city) => {
    return useQuery({
        queryKey: ["weather", city],
        queryFn: async () => {
            const geoRes = await axios(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
            const geoData =  geoRes.data;

            if(!geoData.results || geoData.results.length === 0){
                throw new Error("citty not found")
            }
            
           const  {latitude, longitude} = geoData.results[0]
           
           const weatherRes = await axios(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`)
            const chartRes = await axios(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min&timezone=auto`)

           const weather = weatherRes.data.current_weather
           const chartData = chartRes.data

           return {weather,chartData}
        }
    })
} 
