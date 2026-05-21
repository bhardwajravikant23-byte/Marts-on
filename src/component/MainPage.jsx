import React from "react";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";

import { FaShoppingCart, FaSignOutAlt, FaUserCircle } from "react-icons/fa";
import Navbar from "../Navbar";

const MainPage = () => {
  const userName = localStorage.getItem("username") || "Guest";
  return (
    <div className="h-full flex flex-col bg-black  text-white">
    <Navbar />
      <div className=" h-[400px] w-full flex justify-center items-center p-10 py-5 ">
        <main className=" flex  h-[400px] w-[90%] border-2 mb-2.5 rounded-4xl  shadow shadow-amber-200 flex-col   ">
          <div className=" p-10  pt-20 flex flex-col justify-center gap-5"  >
            <h2 className="text-2xl ">GOOD AFTERNOON 👋</h2>
            <h3 className="text-3xl font-bold ">Welcome back, {userName}!</h3>
            <p className="text-gray-300 ">
              Discover today’s picks — hand-curated products across electronics, fashion, and more.
            </p>
            <div className="space-x-6">
              <button className="bg-amber-300 px-6 py-3  font-bold hover:bg-amber-500 rounded-4xl">
                Shop Now
              </button>
              <button className="bg-black shadow border border-amber-100 px-6 py-3 rounded-2xl font-bold hover:shadow-2xl">
                View All Products
              </button>
            </div>
          </div>
        </main>
      </div>
      <section className="grid grid-cols-3 gap-6 mt-2.5 px-15 py-8 bg-black text-center">
        <div className="bg-black rounded-4xl p-6 border border-amber-200 ">
          <h4 className="text-2xl text-green-400">20+</h4>
          <p>Products Available</p>
        </div>
        <div className="bg-black  border rounded-4xl border-amber-200 p-6 ">
          <h4 className="text-2xl text-green-400">Free</h4>
          <p>Delivery on ₹999+</p>
        </div>
        <div className="bg-black border border-amber-200 p-6 rounded-4xl ">
          <h4 className="text-2xl text-green-400">6</h4>
          <p>Categories To Explore</p>
        </div>
      </section>
      <div className=" flex flex-col m-15 rounded-4xl object-cover w-[90%] bg-black border-2 p-10 border-amber-200 ">
        <div className="object-contain">
          <h1 className="text-3xl font-semibold   mb-5"> shop by Category</h1>
          <div className=" flex  gap-10  object-cover flex-col w-full  ">
            <div className="bg-black rounded-4xl flex hover:shadow transition duration-200 shadow-amber-200 justify-between px-25 py-8 border border-amber-200 ">
              <img className="h-30 object-cover w-30" src="https://plus.unsplash.com/premium_photo-1681488121831-a82d558a77e9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
              <h1 className=" p-5 text-center font-semibold text-2xl">Electronics
                <p className="font-light">consumer electronics (phones, laptops, TVs), home appliances (refrigerators, washing machines), and computer peripherals.</p>
              </h1>
              <div>
                <h4 className="text-2xl text-green-400">20+</h4>
                <p>Products Available</p></div>
            </div>
            <div className="bg-black rounded-4xl flex hover:shadow transition duration-200 shadow-amber-200 justify-between px-25 py-8 border border-amber-200 ">
              <img className="h-30 object-cover w-30" src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2xvdGhpbmd8ZW58MHx8MHx8fDA%3D" alt="" />
              <h1 className=" p-5 text-center font-semibold text-2xl">Clothing
                <p className="font-light"> garments, garments, and accessories designed for protection, modesty, or fashion, covering the human body. </p>
              </h1>
              <div>
                <h4 className="text-2xl text-green-400">20+</h4>
                <p>Products Available</p></div>
            </div> <div className="bg-black rounded-4xl flex hover:shadow transition duration-200 shadow-amber-200 justify-between px-25 py-8 border border-amber-200 ">
              <img className="h-30 w-30 object-cover" src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=1092&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
              <h1 className=" p-5 text-center font-semibold text-2xl">Furniture
                <p className="font-light"> seating (sofa, armchair, stool, bench), sleeping units (bed, mattress, bunk bed), storage (wardrobe, bookshelf, chest of drawers, cabinet), and tables (dining, coffee, bedside, desk) </p>
              </h1>
              <div>
                <h4 className="text-2xl text-green-400">20+</h4>
                <p>Products Available</p></div>
            </div>
            <div className="bg-black rounded-4xl flex hover:shadow transition duration-200 shadow-amber-200 justify-between px-25 py-8 border border-amber-200 ">
              <img className="h-30 object-cover w-30" src="https://plus.unsplash.com/premium_photo-1689609950112-d66095626efb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
              <h1 className=" p-5 text-center font-semibold text-2xl">Home
                <p className="font-light">Home is the starting place of love, hope, and dreams.</p>
              </h1>
              <div>
                <h4 className="text-2xl text-green-400">20+</h4>
                <p>Products Available</p></div>
            </div>
            <div className="bg-black rounded-4xl flex hover:shadow transition duration-200 shadow-amber-200 justify-between px-25 py-8 border border-amber-200 ">
              <img className="h-30 object-cover w-30" src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
              <h1 className=" p-5 text-center font-semibold text-2xl">Sports
                <p className="font-light">rackets, balls, helmets, mats, and weights. Key categories include team sports (cricket, football), racket sports (tennis, badminton)</p>
              </h1>
              <div>
                <h4 className="text-2xl text-green-400">20+</h4>
                <p>Products Available</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default MainPage;
