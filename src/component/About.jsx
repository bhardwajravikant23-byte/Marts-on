import React from 'react'
import { Link } from "react-router-dom";

import { FaShoppingCart, FaSignOutAlt, FaUserCircle } from "react-icons/fa";
import Navbar from '../Navbar';

const About = () => {
  const userName = localStorage.getItem("username") || "Guest";
  return (
    <div className="bg-black min-h-screen text-white">
   <Navbar />
      <div className="flex flex-col items-center  mb-2">
        <div className='h-30 ' >
          <h1 className=' font-semibold text-amber-100 text-3xl mt-10  flex text-center   '>
            <i class="ri-flashlight-fill"></i>   Sky<span
              className='font-bold text-amber-300'>Mart</span></h1>
        </div>
        <h1 className="text-4xl font-bold text-lime-400">About SkyMart</h1>
        <p className="text-gray-300 mt-1 text-center max-w-2xl">
          SkyMart is a next-generation e-commerce platform built to make online shopping fast,
          fair, and enjoyable — for everyone.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6  p-10 text-center mb-5">
        <div className="bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-lime-400">20K+</h2>
          <p className="text-gray-300">Products</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-lime-400">50K+</h2>
          <p className="text-gray-300">Happy Customers</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-lime-400">4.9</h2>
          <p className="text-gray-300">Avg. Rating</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-lime-400">99%</h2>
          <p className="text-gray-300">On-time Delivery</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-semibold text-lime-400 mb-4">Our Story</h2>
        <p className="text-gray-300 leading-relaxed">
          SkyMart started in 2022 as a small side project — two engineers tired of bloated,
          slow e-commerce experiences. We asked ourselves: what if shopping online was actually
          enjoyable?
        </p>
        <p className="text-gray-300 leading-relaxed mt-4">
          Three years later, SkyMart serves over 50,000 customers across the country. We stock
          electronics, fashion, jewelry, and everyday essentials — all at prices that don’t
          require a second mortgage.
        </p>
        <p className="text-gray-300 leading-relaxed mt-4">
          We’re still the same team at heart: obsessed with speed, transparency, and making you
          feel good about every purchase you make here.
        </p>
      </div>
    </div>
  )
}

export default About