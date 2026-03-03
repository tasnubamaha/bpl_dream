import { Suspense, useState } from 'react'
import './App.css'
 import { ToastContainer} from 'react-toastify';
import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers'
import NavBar from './components/NavBar/NavBar'
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers'
import Banner from './components/Banner/Banner';
import Footer from './components/Footer/Footer';


const fetchPlayers = async () => {
  const res = await fetch("/players.json")
  return res.json()
}

const playersPromise = fetchPlayers()

function App() {
  const [toggle, setToggle] = useState(true)
  const [availableBalance, setAvailableBalance] = useState(6000000000)
  const [purchasedPlayers, setPurchasedPlayers] = useState([])

 const removePlayer = (p) => {
  const filteredData = purchasedPlayers.filter(
    ply => ply.playerName !== p.playerName
  );

  setPurchasedPlayers(filteredData);

  const price = Number(p.price.replace(/[^0-9.-]+/g, ""));
  setAvailableBalance(availableBalance + price);
};

  return (
    <div className='bg-gray-100 min-h-screen'>
     
    <NavBar availableBalance={availableBalance}></NavBar>
     <Banner></Banner>
    <div className='max-w-6xl mx-auto flex justify-between items-center'>
   <h5 className='font-bold text-2xl text-black'>
  {toggle
    ? "Available Players"
    : `Selected Players (${purchasedPlayers.length}/6)`
  }
    </h5>
    <div className='font-bold'>
      <button onClick={() => setToggle(true)} className={`py-3 px-4 border-2 border-gray-400 rounded-l-2xl border-r-0
    ${toggle ? "bg-[#E7FE29]!" : "bg-white"} text-black`}>Available</button>
      <button onClick={() => setToggle(false)} className={`py-3 px-4 border-2 border-gray-400 rounded-r-2xl border-l-0
    ${!toggle ? "bg-[#E7FE29]!" : "bg-white"} text-black`}>Selected <span>{(purchasedPlayers.length)}</span></button>
    </div>
    </div>

   {
  toggle ? (
    <Suspense fallback={<span className='loading loading-spinner loading-xl'></span>}>
      <AvailablePlayers purchasedPlayers={purchasedPlayers} setPurchasedPlayers={setPurchasedPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} playersPromise={playersPromise} />
    </Suspense>
  ) : (
    <SelectedPlayers removePlayer={removePlayer} purchasedPlayers={purchasedPlayers} setToggle={setToggle}/>
  )
}
   <ToastContainer/>

     <Footer></Footer>
   
        </div>
  )
}

export default App
