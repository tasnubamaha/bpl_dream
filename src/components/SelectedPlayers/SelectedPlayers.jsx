import React from 'react';
import SelectedCard from '../SelectedCard/SelectedCard';

const SelectedPlayers = ({purchasedPlayers, removePlayer, setToggle}) => {
    return (
        <div className='max-w-6xl mx-auto mt-8'>
            {
                purchasedPlayers.map(player=><SelectedCard key={player.playerName} removePlayer={removePlayer} player={player}></SelectedCard>)
            }

            {purchasedPlayers.length > 0 && (
                <div className='mt-6'>
                <button onClick={() => setToggle(true)} className='bg-[#E7FE29]! text-black py-3 px-4 border-gray-400 rounded-xl'>Add More Player</button>
            </div>
            )}
        </div>
        
    );
};

export default SelectedPlayers;