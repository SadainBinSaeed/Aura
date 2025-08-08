import React from 'react';
import Realimg from '../assets/images/Realimg.svg';
import PlayIcon from '../assets/images/PlayIcon.svg';
import lightblockbg from '../assets/images/lightblock.svg';

const Real = () => {
  return (
    <div className="relative bg-gradient-to-r from-[#2047ED] via-[#000520] to-[#2047ED] min-h-full lg:h-[750px] overflow-hidden">

      <div
        className="absolute inset-0 bg-no-repeat bg-left-top"
        style={{ backgroundImage: `url(${lightblockbg})` }}
      />
      <div
        className="absolute inset-0 bg-no-repeat bg-right-bottom"
        style={{ backgroundImage: `url(${lightblockbg})` }}
      />


      <div className="relative z-10 text-white text-center px-4 py-16 md:py-24">
        <p className="text-base md:text-lg">A quick look at the magic of @Aura.</p>
        <h2 className="text-3xl md:text-4xl lg:text-[44px] font-bold mt-2">
          Real Connections, Real Moments
        </h2>


        <div className="relative flex justify-center mt-10">
          <img src={Realimg} alt="Real Connection" className="w-full max-w-[800px] px-4 md:px-0" />
          <img src={PlayIcon} alt="Play Icon" className="absolute top-1/2 left-1/2 w-14 md:w-20 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer hover:scale-110 transition duration-300"/>
        </div>
      </div>
    </div>
  );
};

export default Real;
