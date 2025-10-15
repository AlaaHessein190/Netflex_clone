import React from "react";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import { logo } from "../assets";
import { useSelector } from 'react-redux';

const Footer = () => {
    const { lightMode } = useSelector((state) => state.lightMode);

    return (
       
        <footer className={` ${lightMode ? 'bg-black text-white' : 'bg-gray-200 text-black'}`}>
            <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
              <img src={logo} alt="" className='w-32' />

                <div className="flex gap-4">
                    <a href="#" className="hover:text-red-500 transition">
                        <FaFacebook size={24} />
                    </a>
                    <a href="#" className="hover:text-red-500 transition">
                        <FaTwitter size={24} />
                    </a>
                    <a href="#" className="hover:text-red-500 transition">
                        <FaInstagram size={24} />
                    </a>
                </div>

                <p className="text-sm ">
                    © {new Date().getFullYear()} Netflix. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
