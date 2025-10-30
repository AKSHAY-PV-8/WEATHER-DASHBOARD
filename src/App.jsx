import CityManager from "./components/CityManager"
import WeatherList from "./components/WeatherList"

function App() {

  return (
    <>
      <div className="bg-black text-white w-full flex flex-col min-h-dvh">
        <h1 className="font-extrabold text-3xl text-blue-300 text-center relative top-10 underline">WEATHER DASHBOARD</h1>
        <CityManager />
        <WeatherList />
      </div>
    </>
  )
}

export default App
