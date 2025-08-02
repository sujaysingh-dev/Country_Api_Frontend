import './App.css'
import CountryData from './page2/countryData'


export default function App(){
  return(
    <div className="w-full flex flex-col">

      <div className="h-[8vh] flex items-center justify-center text-3xl">COUNTRY DETIALS</div>

      <CountryData/>

    </div>
  )
}