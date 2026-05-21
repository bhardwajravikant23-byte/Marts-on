import React, { useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { FaShoppingCart, FaSignOutAlt, FaUserCircle } from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";
import Navbar from "../Navbar";

const Shop = ({item}) => {
    let navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const userName = localStorage.getItem("username") || "Guest";
 useEffect(()=>{
const FatchData = async ()=>{
  try {
    const res = await axios.get('https://dummyjson.com/products')
    setProducts(res.data.products)
  } catch (error) {
    console.log("error hoon main", error)
  }
}
FatchData();
 },[])

  return (
    <div className="bg-black min-h-screen w-full">
    <Navbar />
    {/* <button className="px-5 py-6 bg-amber-50" onClick={()=>{
     navigate(`/pdu/${item.id}`)
    }}>
      go to nested
    </button>
    <Outlet /> */}
      <div className="flex flex-wrap gap-6 hover:shadow p-6 ml-8 ">

        {products.map((item) => ( 
           <div
          onClick={()=>{
            navigate(`/pd/${item.id}`)
    }}
            key={item.id}
            className="bg-black w-[18%] p-4 border-2 border-amber-500 rounded-2xl shadow-lg"
          >
            <img
              className="h-[200px] mb-2 w-full object-cover bg-white p-4 rounded hover:scale-105 transition-transform ease-in-out duration-700"
              src={item.thumbnail}
              alt={item.title}
            />
            <div className="border-b-2 border-amber-100 p-2">
              <h1 className="border border-amber-200 text-amber-50 w-24 p-1 text-center rounded-2xl text-sm">
                {item.category}
              </h1>
              <h1 className="text-white mb-1 text-lg h-12 font-semibold mt-2">
                {item.title}
              </h1>
            </div>
            <div className="flex justify-between items-center mt-3">
              <h1 className="font-bold text-amber-300 text-xl">${item.price}</h1>
              <button className="bg-amber-300 cursor-pointer px-3 py-1 rounded-2xl flex gap-1 items-center hover:scale-110 transition-transform duration-700">
                <FaShoppingCart className="text-amber-950 " />
                Add 
              </button>
            </div>
           
          </div>
    
       ))}
      </div>
    </div>
  );
};

export default Shop;
