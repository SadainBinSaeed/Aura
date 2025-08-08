import React, { useState, useRef, useEffect } from "react";
import { FaCalendar, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { FaCheck } from "react-icons/fa";

import image1 from "../assets/images/events.svg";
import image2 from "../assets/images/testers.svg";
import image3 from "../assets/images/users.svg";

const DropdownBox = ({ image, content }) => {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef(null);

  const toggleDropdown = () => setIsOpen(!isOpen);

  return (
    
    <div className="w-full md:w-[30%] bg-white rounded-2xl shadow-lg transition-all duration-500 mx-2 relative overflow-visible cursor-pointer px-6 pt-4">
      <div onClick={toggleDropdown} className="cursor-pointer px-6 pt-4">
      <img src={image} alt="event" className="rounded-xl" />
      </div>

<div
  ref={contentRef}
  className={`absolute top-full left-0 w-full z-50 overflow-hidden transform transition-all duration-500 ease-in-out origin-top ${
    isOpen ? "max-h-[1000px] scale-x-100 opacity-100" : "max-h-0 scale-x-95 opacity-0"
  }`}>
        <div className="bg-white px-6 py-4 rounded-xl shadow-xl">{content}</div>
     </div>
    </div>
  );
};

const MultiDropdown = () => {
  const dropdown1 = (
    <div>
      <div className="bg-blue-100 rounded-lg mb-5 text-center w-[90%] mx-auto py-4">
        <h2 className="text-[18px] font-bold">🔥Priority Access</h2>
        <p className="text-[14px] text-gray-500">First in line for new features</p>
      </div>

      <div className="bg-blue-100 rounded-lg text-center mb-5 w-[90%] mx-auto py-4">
        <h2 className="text-[18px] font-bold">💼Special Pricing</h2>
        <p className="text-[14px] text-gray-500">Exclusive rates for early adopters</p>
      </div>

      <div className="bg-blue-100 rounded-lg text-center w-[90%] mx-auto py-4">
        <h2 className="text-[18px] font-bold">✉Direct Support</h2>
        <p className="text-[14px] text-gray-500">Dedicated teams for your needs</p>
      </div>

      <div className="flex justify-between items-center border-2 border-blue-100 mt-6 rounded-lg w-[90%] py-3 mx-auto">
        <input type="text" placeholder="Event Date" className="font-bold pl-4 text-black placeholder:text-black w-[80%]" />
        <FaCalendar className="mr-4 text-neutral-600" />
      </div>

      <div className="flex justify-between items-center border-2 border-blue-100 mt-6 rounded-lg w-[90%] py-3 mx-auto">
        <input type="text" placeholder="Planning Start Date" className="font-bold pl-4 text-black placeholder:text-black w-[80%]" />
        <FaCalendar className="mr-4 text-neutral-600" />
      </div>

      <div className="flex pl-5 pt-3">
        <input type="checkbox" className="cursor-pointer" />
        <p className="pl-2 text-[14px] text-neutral-500">I don't have specific dates yet</p>
      </div>

      <div>
        <p className="pl-5 text-[14px] text-neutral-500 pt-5">Expected Number Of Attendees</p>
        <div className="border-2 border-blue-100 rounded-lg w-[90%] py-3 mt-2 mx-auto cursor-pointer">
          <select className="text-[14px] font-bold pl-2 border-none w-full bg-transparent outline-none cursor-pointer">
            <option>Select Number Of Attendees</option>
            <option>10 - 50</option>
            <option>50 - 100</option>
            <option>100+</option>
          </select>
        </div>
      </div>

      <div className="flex justify-between items-center border-2 border-blue-100 mt-6 rounded-lg w-[90%] py-3 mx-auto">
        <input type="text" placeholder="Your Name" className="font-bold pl-4 text-black placeholder:text-black" />
      </div>

      <div className="flex justify-center items-center w-[90%] h-[50px] rounded-lg bg-blue-700 mt-6 text-white mx-auto cursor-pointer">
        <button className="text-[14px] font-bold cursor-pointer">Request Early Access</button>
        <FaArrowUpRightFromSquare className="text-[12px] ml-3" />
      </div>

      <div className="text-center w-[75%] mx-auto text-neutral-500 mt-3 mb-4 text-[14px]">
        *Limited Spots Available. We Will Contact You Within 48 hours
      </div>
    </div>
  );

  const dropdown2 = (
    <div className="leading-7 px-2">
      <div className="mb-5 py-4">
        <p className="text-[14px] font-semibold">⏱Time Investment</p>
      </div>
      <div className="flex items-center">
        <FaCheck className="text-blue-600 text-[14px]" />
        <p className="pl-2 font-semibold text-[14px]">10-15 minutes for testing</p>
      </div>
      <div className="flex items-center">
        <FaCheck className="text-blue-600 text-[14px]" />
        <p className="pl-2 font-semibold text-[14px]">Quick feedback form</p>
      </div>
      <div className="flex items-center">
        <FaCheck className="text-blue-600 text-[14px]" />
        <p className="pl-2 font-semibold text-[14px]">Optional interview</p>
      </div>
      <div className="flex justify-center items-center w-[90%] h-[50px] rounded-lg bg-blue-600 mt-6 text-white mx-auto">
        <button className="text-[14px] font-semibold">Start Testing</button>
        <FaArrowUpRightFromSquare className="text-[12px] ml-3 mt-1" />
      </div>
    </div>
  );

  const dropdown3 = (
    <div>
      <div className="pl-4">
        <h2 className="font-bold text-[18px]">Subscribe</h2>
        <p className="text-[13px] text-gray-500">Required information</p>
      </div>
      <div className="w-[90%] mx-auto mt-6">
        <input type="text" className="w-full border border-blue-200 rounded-lg px-4 py-3" placeholder="Enter Your Email Address*" />
      </div>
      <div className="w-[90%] mx-auto mt-4">
        <input type="text" className="w-full border border-blue-200 rounded-lg px-4 py-3" placeholder="Enter Your First Name*" />
      </div>
      <div className="w-[90%] mx-auto mt-4">
        <input type="text" className="w-full border border-blue-200 rounded-lg px-4 py-3" placeholder="Enter Your Last Name*" />
      </div>
      <div className="flex justify-center items-center w-[90%] h-[50px] rounded-lg bg-blue-600 mt-6 text-white mx-auto">
        <button className="text-[14px] font-semibold">Subscribe</button>
        <FaArrowUpRightFromSquare className="text-[12px] mt-1 ml-2" />
      </div>
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-[#000520] via-[#000520] to-[#2047ED] px-4">
      <div className="flex flex-col md:flex-row justify-center items-start gap-4 w-full max-w-7xl">
        <DropdownBox image={image1} content={dropdown1} />
        <DropdownBox image={image2} content={dropdown2} />
        <DropdownBox image={image3} content={dropdown3} />
      </div>
    </div>
   
  );
};

export default MultiDropdown;
