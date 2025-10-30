import {LineChart, Line, XAxis, YAxis, Legend, ResponsiveContainer, Tooltip} from "recharts"
const WeatherChart = ({weather}) => {
    // if(!weather || !weather.daily) return <p>No data available........</p>

    const chartData = weather.daily.time.map((date, i) => ({
      date,
      max: weather.daily.temperature_2m_max[i],
      min: weather.daily.temperature_2m_min[i]
    }))

    console.log(chartData)

  return (
    <div>  
      <div className=" ">7-Day Temperature Forecaste</div>

      <ResponsiveContainer width="100%" height={300} ba>
        <LineChart data={chartData}>
          <XAxis dataKey="date"/>
          <YAxis/>
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="max"  stroke="#ff7300" name="Max °C" />
          <Line type="monotone" dataKey="min" stroke="#387908" name="Min °C" />          
        </LineChart>
      </ResponsiveContainer>
    
    </div>
  )
}

export default WeatherChart
   
                                                   


                                                                                                                                                                                        