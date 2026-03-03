import React from 'react';
import BannerBg from '../../assets/bg-shadow.png';
import CricketLogo from '../../assets/banner-main.png';

const Banner = () => {
  return (
    <div className="max-w-6xl mx-auto mt-8 px-4 mb-14">
      <div className="relative rounded-2xl overflow-hidden py-20 text-center text-black">

        {/* Background Image */}
        <img
          src={BannerBg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center">
          <img src={CricketLogo} alt="logo" className="w-32 mb-6" />

          <h2 className="text-3xl md:text-4xl font-bold">
            Assemble Your Ultimate Dream 11 Cricket Team
          </h2>

          <p className="mt-3 text-black">
            Beyond Boundaries Beyond Limits
          </p>

          <button className="mt-6 border-2 bg-[#E7FE29]! text-black font-semibold px-6 py-2 rounded-lg hover:bg-amber-200 transition">
            Claim Free Credit
          </button>
        </div>

      </div>
    </div>
  );
};

export default Banner;