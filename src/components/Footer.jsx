import React from 'react';
import { FaApple, FaArrowUp, FaLocationDot, FaEnvelope, FaPhone } from 'react-icons/fa6';
import playLogo from '../assets/images/googlePlay.svg';
import logo from '../assets/images/FooterLogo.svg';
import FooterVector from '../assets/images/FooterVector.svg';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-[#000520] via-[#051052] to-[#1436F5] text-white py-10 px-4 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">

      
        <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
          <h5 className="text-2xl sm:text-3xl lg:text-4xl font-semibold max-w-xl">
            Download the @Aura App & Get Started Today!
          </h5>

          <div className="flex gap-4 mt-4 lg:mt-0 flex-wrap">
            <div className="flex items-center bg-black border border-gray-400 rounded-lg px-4 py-3 w-fit">
              <img src={playLogo} alt="Google Play" className="w-6 h-6 me-2" />
              <div>
                <p className="text-xs text-gray-400 leading-tight">GET IT ON</p>
                <h6 className="text-sm">Google Play</h6>
              </div>
            </div>

            <div className="flex items-center bg-black border border-gray-400 rounded-lg px-4 py-3 w-fit">
              <FaApple className="w-6 h-6 me-2" />
              <div>
                <p className="text-xs text-gray-400 leading-tight">GET IT ON</p>
                <h6 className="text-sm">App Store</h6>
              </div>
            </div>
          </div>
        </div>

      
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-y border-blue-900 py-10 mt-10">
          <div>
            <img src={logo} alt="@Aura Logo" className="mb-4 w-28" />
            <ul className="mt-10 sm:mt-20">
              <li className="py-1"><a href="#" className="text-sm hover:underline">Privacy Policy</a></li>
              <li className="py-1"><a href="#" className="text-sm hover:underline">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-3">@Aura</h4>
            <ul>
              {["Home", "Features", "Why Choose Us", "Download", "FAQ’s", "Contact"].map((item) => (
                <li key={item} className="py-1">
                  <a href="#" className="text-sm hover:underline">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-3">Resources</h4>
            <ul>
              {["Privacy Policy", "Terms of Use", "Help Center", "Press Kit"].map((item) => (
                <li key={item} className="py-1">
                  <a href="#" className="text-sm hover:underline">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#2047ED] rounded-xl p-5">
            <h6 className="text-lg font-medium">Get in touch</h6>
            <h4 className="text-2xl font-semibold mt-1 mb-2">We’re Here to Help!</h4>
            <p className="text-gray-300 text-sm mb-3">Have questions? Need assistance? Reach out to us!</p>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center"><FaLocationDot className="me-3" /> Australia-wide Service</li>
              <li className="flex items-center"><FaEnvelope className="me-3" /> support@aurameet.com</li>
              <li className="flex items-center"><FaPhone className="me-3" /> 1234567890</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row justify-between gap-10 mt-10">
          <div className="lg:w-1/2">
            <p className="text-sm text-gray-200">
              @Aura is a proximity-based networking app designed to help people connect in real life — instantly and privately.
              Using Bluetooth technology, it discovers nearby users based on shared interests, without the need for internet,
              servers, or data tracking.
            </p>
            <p className="text-sm text-gray-300 mt-2">Copyright 2025 @Aura, All rights reserved</p>
          </div>

          <div className="lg:w-1/3">
            <h4 className="text-lg font-medium">Learn more about @Aura</h4>
            <form className="mt-3 flex flex-col sm:flex-row items-center gap-3 bg-black/40 border border-gray-400 rounded-lg p-2">
              <input
                type="text"
                placeholder="Your email"
                className="flex-1 w-full px-3 py-2 bg-transparent text-gray-300 placeholder:text-gray-300 outline-none"
              />
              <button className="text-gray-300 flex items-center px-4 py-2 border border-gray-400 rounded-md hover:bg-blue-600 transition">
                Submit <FaArrowUp className="ml-2 text-sm" />
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="absolute left-0 bottom-0 w-[250px] h-[250px] md:w-[300px] md:h-[300px] overflow-hidden z-0">
        <svg viewBox="0 0 300 300" className="w-full h-full">
          <circle cx="0" cy="220" r="70" fill="transparent" stroke="white" strokeWidth="18" />
          <circle cx="0" cy="220" r="40" fill="transparent" stroke="white" strokeWidth="18" />
        </svg>
      </div>
    </footer>
  );
};

export default Footer;
