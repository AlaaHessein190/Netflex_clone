import React, { useState } from 'react'
import { logo } from '../assets'
import { Link } from 'react-router-dom';
import { FaRegUserCircle, FaBars, FaTimes } from "react-icons/fa";
import { MdNightlightRound, MdLightMode } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';
import { toggleLightMode } from '../redux/darkSlice';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const { lightMode } = useSelector((state) => state.lightMode); // darkmode حسب منتي كاتبه في storeيعني state.lightmode

  return (
    <div className={`relative ${lightMode ? 'bg-[#111827] text-white' : 'bg-white text-black'}`}>
      {/* NAVBAR */}
      <div className='container mx-auto h-[12vh] p-4 flex justify-between items-center'>
        <div>
          <img src={logo} alt="logo" className='w-32' />
        </div>

        {/* الروابط للشاشات الكبيرة */}
        <div className='hidden md:flex gap-8'>
          <Link to="/home" className=" text-lg hover:text-red-600 transition">Home</Link>
          <a href="#services" className=" text-lg hover:text-red-600 transition">Services</a>
          <a href="#faq" className=" text-lg hover:text-red-600 transition">FAQ</a>
          <Link to="/favorite" className=" text-lg hover:text-red-600 transition">Favorite</Link>
        </div>

        {/* الأيقونات */}
        <div className='flex gap-6 text-xl items-center'>
          {lightMode ? (
            <MdLightMode 
              onClick={() => dispatch(toggleLightMode())}
              className='cursor-pointer hover:text-yellow-400 transition'
            />
          ) : (
            <MdNightlightRound 
              onClick={() => dispatch(toggleLightMode())}
              className='cursor-pointer hover:text-black transition'
            />
          )}
          

          {/* أيقونة القائمة للموبايل */}
          <div className='md:hidden'>
            {menuOpen ? (
              <FaTimes onClick={() => setMenuOpen(false)} className='cursor-pointer hover:text-red-600 transition' />
            ) : (
              <FaBars onClick={() => setMenuOpen(true)} className='cursor-pointer hover:text-red-600 transition' />
            )}
          </div>
        </div>
      </div>

      {/* القائمة الجانبية للموبايل */}
      <div
        className={`
          absolute top-[100%] left-0 w-full bg-gray-300 dark:bg-[#111827] text-black shadow-md flex flex-col gap-4  md:hidden z-50 
          transition-all duration-500 ease-in-out overflow-hidden
          ${menuOpen ? 'max-h-[500px] p-4' : 'max-h-0 p-0'}
        `}
      >
        <Link to="/home" className="text-lg hover:text-red-600 transition" onClick={() => setMenuOpen(false)}>Home</Link>
        <a href="#services" className=" text-lg hover:text-red-600 transition" onClick={() => setMenuOpen(false)}>Services</a>
        <a href="#faq" className=" text-lg hover:text-red-600 transition" onClick={() => setMenuOpen(false)}>FAQ</a>
        <Link to="/favorite" className=" text-lg hover:text-red-600 transition" onClick={() => setMenuOpen(false)}>Favorite</Link>
      </div>
    </div>
  )
}

export default Navbar
