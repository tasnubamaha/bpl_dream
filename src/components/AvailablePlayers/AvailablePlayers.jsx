import React, {useEffect, useState } from 'react';

import PlayerCard from '../PlayerCard/PlayerCard';


const AvailablePlayers = ({playersPromise, setAvailableBalance, availableBalance, purchasedPlayers, setPurchasedPlayers}) => {
    const [playerData, setPlayerData] = useState([]);

  useEffect(() => {
    playersPromise.then(data => {
      setPlayerData(data);
    });
  }, [playersPromise]);
    return (
        <div className='mt-8 max-w-6xl mx-auto text-black grid sm:grid-cols-1 md:grid-cols-3 gap-4 '>
            {
                playerData.map(player =>  
               <PlayerCard key={player.playerName} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} purchasedPlayers={purchasedPlayers} setPurchasedPlayers={setPurchasedPlayers} player={player}></PlayerCard> )
            }
           
        </div>
    );
};

export default AvailablePlayers;