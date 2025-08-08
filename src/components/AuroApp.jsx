import React from 'react';
import Icons from '../assets/images/Icons.svg';
import GooglePlay from '../assets/images/googlePlay.svg';
import { FaApple } from 'react-icons/fa6';
import BlockBg from '../assets/images/blocksbg.svg';

const AuroApp = () => {
  return (
    <div className="bg-gradient-to-l from-blue-100 via-white to-blue-100 w-full">

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <img src={Icons} alt="Icons 1" className="w-full h-auto object-contain" />
        <img src={Icons} alt="Icons 2" className="w-full h-auto object-contain" />
      </div>


      <div
        style={{ backgroundImage: `url("${BlockBg}")` }}
        className="bg-right-bottom bg-no-repeat bg-contain mt-12"
      >
        <div className="text-center max-w-screen-md mx-auto px-4 sm:px-6 py-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">@Aura</h2>
          <p className="text-base sm:text-lg mt-6 sm:mt-8 leading-relaxed text-gray-700">
            The @AURA App makes it easy to connect with like-minded people based on shared interests.
            Using Bluetooth-based proximity detection, it enables real life—spontaneously.
          </p>


          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-10 w-full">

            <button className="bg-black flex items-center px-5 py-3 rounded-lg border border-gray-700 w-full sm:w-auto hover:scale-105 transition-transform">
              <img src={GooglePlay} alt="Google Play" className="w-8 h-8 mr-3" />
              <div className="text-left">
                <p className="text-xs text-gray-300">GET IT ON</p>
                <h2 className="text-base font-semibold text-white">Google Play</h2>
              </div>
            </button>


            <button className="bg-black flex items-center px-5 py-3 rounded-lg border border-gray-700 w-full sm:w-auto hover:scale-105 transition-transform">
              <FaApple className="text-3xl text-white mr-3" />
              <div className="text-left">
                <p className="text-xs text-gray-300">Download on the</p>
                <h2 className="text-base font-semibold text-white">App Store</h2>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuroApp;
