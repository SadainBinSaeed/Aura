import React from 'react';
import { FaBluetoothB } from 'react-icons/fa';
import CardBluetooth from '../assets/images/BluetoothCard.svg';
import CommunicationImg from '../assets/images/communication.svg';
import SecurityIcon from '../assets/images/security.svg';
import localimg1 from '../assets/images/localcardimg.svg';
import localimg2 from '../assets/images/localcardimg2.svg';

const AuraWorks = () => {
  return (
    <section className="bg-[#fdfdfd] px-4 py-16">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12 px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">How @Aura Works</h2>
          <p className="text-gray-500 text-base sm:text-lg">
            A simple, secure way to connect — right where you are.
          </p>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-blue-100 rounded-xl p-6 shadow-md flex flex-col justify-between">
            <div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-3">
                Real-time Matching <br className="hidden sm:block" /> via Bluetooth
              </h3>
              <p className="text-gray-600 text-sm sm:text-base mb-6">
                Discover and connect with nearby users instantly through Bluetooth technology.
                No internet required for local connections.
              </p>
            </div>
            <div className="relative w-full mt-auto">
              <img src={CardBluetooth} alt="Bluetooth Card" className="w-full" />
              <FaBluetoothB className="absolute top-[84%] left-1/2 transform -translate-x-1/2 -translate-y-[80%] text-[48px] text-white" />
            </div>
          </div>

          <div className="bg-blue-100 rounded-xl p-6 shadow-md flex flex-col justify-between">
            <div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-3">
                Direct <br className="hidden sm:block" /> Communication
              </h3>
              <p className="text-gray-600 text-sm sm:text-base mb-6">
                Chat directly or connect through your preferred social media platforms.
                Your choice, your way to connect.
              </p>
            </div>
            <div className="mt-auto">
              <img src={CommunicationImg} alt="Communication" className="w-full" />
            </div>
          </div>


          <div className="bg-blue-100 rounded-xl p-6 shadow-md flex flex-col justify-between">
            <div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-3">100% Local Privacy</h3>
              <p className="text-gray-600 text-sm sm:text-base mb-6">
                Your data stays on your device. No central server, no tracking, no data collection.
                Just pure local connections.
              </p>
            </div>

            <div className="flex flex-col gap-4 mt-auto">
              <div className="flex justify-center">
                <img src={SecurityIcon} alt="Security Icon" className="w-1/3" />
              </div>

              <div className="flex gap-2">
                <img src={localimg1} alt="localimg1" className="w-1/2" />
                <img src={localimg2} alt="localimg2" className="w-1/2" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuraWorks;
