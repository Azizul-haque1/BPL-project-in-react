import { Suspense, useState } from 'react'
import './App.css'

import NavBar from './component/NavBar/NavBar'
import AvailablePayers from './component/AvailablePayers/AvailablePayers'
import SelectedPlayers from './component/SelectedPlayers/SelectedPlayers'

const fetchPlayers = async () => {
  const res = await fetch("/Players.json")
  return res.json()
}

function App() {
  const playersPromise = fetchPlayers()
  const [toggle, setToggle] = useState(true)
  console.log(playersPromise);

  return (
    <div className=''>
      <NavBar></NavBar>

      <div className=' w-11/12 mx-auto flex justify-between'>
        <h1 className='font-bold text-2xl'>{`${toggle ? 'Available Players' : 'Selected Players'}`}</h1>
        <div className="flex">
          <button onClick={() => setToggle(true)} className={`p-3 border-1 border-r-0 rounded-l-2xl ${toggle ? 'bg-[#E7FE29] font-bold ' : ''}`}>Available</button>
          <button onClick={() => setToggle(false)} className={`p-3 border-1 border-l-0 rounded-r-2xl ${toggle ? '' : 'bg-[#E7FE29] font-bold'}`}>Selected <span>(0)</span></button>
        </div>

      </div>

      {
        toggle ?
          <Suspense
            fallback={<span className="mx-auto flex loading loading-bars loading-xl"></span>
            }>
            <AvailablePayers playersPromise={playersPromise}></AvailablePayers>
          </Suspense>
          :
          <SelectedPlayers></SelectedPlayers>

      }







    </div>
  )
}

export default App
