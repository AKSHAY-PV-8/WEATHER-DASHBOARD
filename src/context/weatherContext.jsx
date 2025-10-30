import { createContext, useContext, useReducer } from "react";

const WeatherContext = createContext()

const initialValue = {
    cities:"",
    unit: "C",
    favorites: [],
}           
                                                                                                                                         
function reducer(state, action) {
    switch(action.type){
        case "ADD_CITY":
            return {...state, cities: action.payload};

        case "TOGGLE_UNIT":
            return {...state, unit: state.unit === "C" ? "F" : "C"};
        case "ADD_FAV":{
            const exist = state.favorites.some(c => c.name === action.payload)
            return{
                ...state, favorites : exist ? state.favorites.filter(c=> c.name !== action.payload):
                [...state.favorites, {name: action.payload, visiblity: "hide"}]
            }         
        }
        case "REMOVE":
            return {...state, favorites: state.favorites.filter(item => item.name !== action.payload)}
        case "SHOW":
            return {...state, favorites: state.favorites.map(c =>  c.name === action.payload ?{...c, visiblity: c.visiblity === "show" ?  "hide" : "show" }: c)}
        default :
        return state;
    }
                          
}
export const WeatherContexProvider = ({children}) =>{

    const [state, dispatch] = useReducer(reducer, initialValue)
    return(
        <WeatherContext.Provider value={{state, dispatch}}>
            {children}
        </WeatherContext.Provider>
    )
}

export const useWeatherContext = () => useContext(WeatherContext)
                                                                                         