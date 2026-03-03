import React from 'react';

const SelectedCard = ({player, removePlayer}) => {
    console.log(player);

    const handleRemove = () => {
        removePlayer(player)
    }
    return (
        <div className='border-2 mb-6 border-gray-400 flex justify-between items-center rounded-xl'>
            <div className='flex items-center pb-2 pt-2'>
                <img src={player.playerImage} className='h-9 w-9 rounded-xl ml-4'  alt="" />
                <div className='ml-2'>
                <h1 className='text-black'>{player.playerName}</h1>
                <p className='text-xs text-black'>{player.playingRole}</p>
                </div>
            </div>
            <div onClick={handleRemove}>
                <img className='mr-6' src="https://i.ibb.co.com/h1HnZzq5/Frame.png" alt="" />
            </div>
            </div> 
    );
};

export default SelectedCard;