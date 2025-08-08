import React, { useState } from 'react';
import { Link } from 'react-scroll';
import logo from '../assets/images/SiteLogo.svg';
import { FaXmark, FaBars, FaSquareArrowUpRight, FaFacebookF, FaApple, FaXTwitter, FaInstagram, FaLinkedinIn, FaToggleOff } from 'react-icons/fa6';
import UsFlag from '../assets/images/usflag.png';
import bgBoys from '../assets/images/HeaderBoys.svg';
import Vector from '../assets/images/Vector.svg';
import GooglePlay from '../assets/images/googlePlay.svg';
import contact from '../assets/images/contact.svg';
import pins from '../assets/images/pins.svg';
import lightblockbg from '../assets/images/lightblock.svg';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const navItems = [
    { link: 'HOME', path: 'home' },
    { link: 'LAUNCH', path: 'launch' },
    { link: ' HOW IT WORKS', path: 'howitwork' },
    { link: 'REVIEWS', path: 'reviews' },
    { link: 'PRICING', path: 'pricing' },
  ];

  return (
    <div className='bg-gradient-to-b from-[#000520] via-[#051052] to-[#2047ED]'>
      <div style={{ backgroundImage: `url("${lightblockbg}")` }} className='bg-no-repeat bg-left-bottom'>
        <div className='flex flex-wrap justify-between items-center gap-4 lg:px-20 px-6 py-6 z-30 relative'>
          <img src={logo} alt="Site Logo" className='w-28 sm:w-32' />

          <ul className='hidden lg:flex justify-center items-center gap-8'>
            {navItems.map(({ link, path }) => (
              <Link key={path} to={path} spy={true} offset={-100} smooth={true} className='text-white text-sm uppercase font-semibold cursor-pointer px-3 py-2 rounded-lg'>
                {link}
              </Link>
            ))}
          </ul>

          <div className='flex justify-center items-center lg:hidden' onClick={toggleMenu}>
            {isMenuOpen ? <FaXmark className='text-white text-2xl' /> : <FaBars className='text-white text-2xl' />}
          </div>

          {isMenuOpen && (
            <div className='w-full bg-slate-800 p-4 absolute top-full left-0 z-50'>
              <ul className='flex flex-col justify-center items-center gap-4 w-full'>
                {navItems.map(({ link, path }) => (
                  <Link key={path} to={path} spy={true} offset={-100} smooth={true} onClick={closeMenu} className='text-white uppercase font-semibold cursor-pointer p-3 w-full text-center hover:bg-black'>
                    {link}
                  </Link>
                ))}
              </ul>
            </div>
          )}

          <div className='hidden sm:flex items-center gap-3 px-5 py-2 rounded-lg border border-white bg-slate-700'>
            <button className='text-white text-sm'>Get Started</button>
            <FaSquareArrowUpRight className='text-white text-base' />
          </div>

          <div className='hidden sm:flex items-center gap-2'>
            <img src={UsFlag} alt='us flag' className='w-5' />
            <p className='text-white text-xs uppercase'>English</p>
          </div>
        </div>

        <div className='fixed top-1/3 left-2 flex-col space-y-4 z-50 hidden md:flex'>
          {[FaFacebookF, FaXTwitter, FaInstagram, FaLinkedinIn].map((Icon, index) => (
            <div key={index} className='h-10 w-10 border border-white rounded-full flex justify-center items-center'>
              <a href='#' className='text-white'><Icon className='text-[17px]' /></a>
            </div>
          ))}
        </div>

        <div className='text-white px-6 lg:px-20'>
          <div className='flex flex-col-reverse lg:flex-row items-center gap-10'>
            <div className='lg:w-1/2 w-full pt-10'>
              <div className='flex justify-between items-start'>
                <p className='text-gray-400 text-sm lg:w-[75%]'>
                  Aura is a social proximity app built on Bluetooth technology to foster authentic, real-world connections — when timing, presence, and privacy matter most.
                </p>
                <div className='text-center hidden sm:block'>
                  <img src={contact} alt='contact' />
                  <small className='font-thin text-[10px]'>Meet when it matters</small>
                </div>
              </div>
              <h2 className='font-semibold text-3xl lg:text-5xl mt-6 mb-8 leading-tight'>
                Meet When It Matters <br /> Experience Real Connections
              </h2>

              <div className='flex flex-col sm:flex-row gap-4'>
                <div className='bg-black flex items-center px-6 py-3 rounded-lg border border-gray-200 w-full sm:w-auto'>
                  <img src={GooglePlay} alt='Google Play' className='w-8 mr-3' />
                  <div>
                    <p className='text-[10px] text-gray-300'>GET IT ON</p>
                    <h2 className='text-base font-semibold'>Google Play</h2>
                  </div>
                </div>

                <div className='bg-black flex items-center px-4 py-3 rounded-lg border border-gray-200 w-full sm:w-auto'>
                  <FaApple className='text-3xl text-white mr-3' />
                  <div>
                    <p className='text-[10px] text-gray-300'>Download on the</p>
                    <h2 className='text-base font-semibold'>App Store</h2>
                  </div>
                </div>
              </div>

              <div className='flex items-center mt-6'>
                <FaToggleOff className='rotate-270' />
                <small className='uppercase font-thin text-[10px] ml-2'>Keep Scrolling</small>
              </div>

              <div className='absolute hidden lg:block top-[15%] right-0 w-[200px] h-[500px] md:w-[380px] md:h-[580px] overflow-hidden'>
                <svg viewBox='0 0 300 20' className='w-full h-full mt-40'>
                  <circle cx='300' cy='90' r='70' fill='transparent' stroke='white' strokeWidth='18' />
                  <circle cx='300' cy='90' r='40' fill='transparent' stroke='white' strokeWidth='18' />
                </svg>
              </div>
            </div>

            <div className='lg:w-1/3 w-full relative'>
              <img src={bgBoys} alt='bg boys' className='w-full' />
              <div className='absolute top-5 left-90 text-center hidden sm:block'>
                <img src={pins} alt='pins' className='mx-auto mb-1' />
                <p className='text-[10px]'>Connections,<br />Only When They<br />Count.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
