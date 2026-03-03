import React, { useState } from 'react';
import userImg from '../../assets/Group.png';
import flagImg from '../../assets/report 1.png';
import { toast } from 'react-toastify';

const PlayerCard = ({ player, setAvailableBalance, availableBalance, purchasedPlayers, setPurchasedPlayers }) => {
  const [isSelected, setIsSelected] = useState(false);

  const handleSelected = (playerData) => {
  const price = Number(playerData.price.replace(/[^0-9.-]+/g, ""));
  const balance = Number(availableBalance);

  if (balance < price) {
    toast("Not enough coins");
    return;
  }
  if(purchasedPlayers.length===6){
    toast("6 players already selected!")
    return
  }
  setIsSelected(true);
  setAvailableBalance(balance - price);
    setPurchasedPlayers([...purchasedPlayers, playerData]);

}

  return (
    <div key={player.playerName} className="card bg-white shadow-md p-4 rounded-xl">
      <figure className="h-56 overflow-hidden">
        <img
          className="w-full h-full object-cover"
          src={player.playerImage}
          alt={player.playerName}
        />
      </figure>

      <div className="mt-4">
        <div className='flex'>
          <img src={userImg} alt="" />
          <h2 className="card-title ml-2">{player.playerName}</h2>
        </div>

        <div className='flex justify-between mt-4 border-b-2 pb-2 border-gray-400'>
          <div className='flex items-center'>
            <img className='w-5 h-5' src={flagImg} alt="" />
            <span className='ml-2'>{player.playerCountry}</span>
          </div>
          <button className='btn bg-white text-black'>{player.playingRole}</button>
        </div>

        <div className='flex justify-between font-bold'>
          <span>Rating</span>
          <span>{player.rating}</span>
        </div>

        <div className='flex justify-between mt-4'>
          <span className='font-bold'>{player.battingStyle}</span>
          <span>{player.bowlingStyle}</span>
        </div>

        <div className="card-actions mt-4 justify-between items-center">
          <p className='font-bold'>{player.price}</p>
          <button
            disabled={
              isSelected ||
              availableBalance < Number(player.price.replace(/[^0-9.-]+/g, ""))
}
            onClick={() => handleSelected(player)}
            className="btn bg-white text-black"
          >
            {isSelected ? "Selected" : "Choose Player"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;