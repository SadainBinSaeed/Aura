import React from 'react';
import person from '../assets/images/person.svg';
import icon1 from '../assets/images/personicon1.svg';
import icon2 from '../assets/images/personicon2.svg';
import { FaGooglePlay, FaApple } from 'react-icons/fa6';
import leftangle from '../assets/images/leftangle.svg';
import rightangle from '../assets/images/rightangle.svg';

const Discover = () => {
  return (
    <div className="w-full py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 flex flex-col-reverse lg:flex-row items-center justify-between gap-10">


        <div className="relative w-full lg:w-1/2 flex ">
          <img src={person} alt="User" className="w-full max-w-sm md:max-w-md lg:max-w-lg"
          />

          <div className="absolute top-5 right-5 flex flex-col items-center">
            <img src={icon1} alt="icon1" className="w-10 h-10 mb-1" />
            <p className="text-xs text-center text-black">Gateway To Real-Life<br />Interaction</p>
            <img src={rightangle} alt="arrow" className="w-24 md:w-28 mt-1" />
          </div>


          <div className="absolute top-5 left-5 flex flex-col items-center">
            <img src={icon2} alt="icon2" className="w-10 h-10 mb-1" />
            <p className="text-xs text-center text-black">Where Technology<br />Brings People Together</p>
            <img src={leftangle} alt="arrow" className="w-24 md:w-28 mt-1" />
          </div>
        </div>


        <div className="w-full lg:w-1/2">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-black">
            Connect. Discover. Experience<br className="hidden lg:block" />
            <span className="text-[#2047ED]"> Proximity Like Never Before.</span>
          </h1>

          <p className="text-sm md:text-base text-gray-700 mb-6">
            @Aura helps you discover and interact with the people around you—instantly, and without the need for the internet.
            Whether you're attending an event, exploring a new city, or simply going about your day,
            @Aura empowers you to form spontaneous, meaningful connections in the moment.
          </p>

          <p className="font-medium mb-4 text-black">
            Download the @Aura App & Get Started Today!
          </p>

         
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg border border-black w-full sm:w-auto">
              <FaGooglePlay className="text-[27px]" />
              <div>
                <p className="text-[10px]">GET IT ON</p>
                <h2 className="text-base font-semibold">Google Play</h2>
              </div>
            </div>

            <div className="flex items-center gap-3 px-4 py-3 rounded-lg border border-black w-full sm:w-auto">
              <FaApple className="text-[30px]" />
              <div>
                <p className="text-[10px]">Download on the</p>
                <h2 className="text-base font-semibold">App Store</h2>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Discover;
