import React from 'react';
import navImg from '../../assets/logo.png'
import dollarImg from '../../assets/dollar 1.png'
const NavBar = ({availableBalance}) => {
    return (
       <div className="pt-6 mb-4 navbar max-w-6xl text-black mx-auto">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">
      <img className="w-60px h-60px" src={navImg} alt="" />
    </a>
  </div>
  <div>
    <a className='mr-3 font-bold' href="">Home</a>
    <a className='mr-3 font-bold' href="">Fixture</a>
    <a className='mr-3 font-bold' href="">Teams</a>
    <a className='mr-3 font-bold' href="">Schedules</a>
  </div>
  <div className="flex items-center">
    <button className='btn text-black bg-gray-100 border-2 border-gray-400'>
    <span className='mr-2'>{availableBalance}</span>
    <span className='mr-2'>Coin</span> <img src={dollarImg} alt="" />
    </button>
   
  </div>
</div>
    );
};

export default NavBar;