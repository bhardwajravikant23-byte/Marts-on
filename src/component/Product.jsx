import React from 'react'
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Link } from "react-router-dom";
import { FaShoppingCart, FaSignOutAlt, FaUserCircle } from "react-icons/fa";
import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import Navbar from '../Navbar';

const Product = () => {
    const { id } = useParams();
    const [item, setItem] = useState(null);
    const userName = localStorage.getItem("username") || "Guest";

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get(
                    `https://dummyjson.com/products/${id}`
                );
                setItem(res.data);
            } catch (error) {
                console.log("error", error);
            }
        };
        fetchData();
    }, [id]);
    const [count, setCount] = useState(1);

    const increment = () => setCount(count + 1);
    const decrement = () => {
        if (count > 1) setCount(count - 1);
    };


    return (
        <div className="bg-black h-screen  w-full">
          <Navbar />

            <div className="min-h-screen bg-black text-white  flex items-center justify-center px-6">
                <div className="max-w-6xl w-full grid grid-cols-1  md:grid-cols-2 gap-10 items-center">
                    {/* <button onClick={()=>navigate("/nested")}> go to nested</button> */}

                    <div className="bg-gray-200 rounded-2xl mb-10 px-10 py-35 flex items-center justify-center">
                        <img

                            src={item?.thumbnail}
                            alt={item?.title}
                            className="w-[350px] h-[250px] p-8 object-contain border border-black transition-transform duration-700 ease-in-out hover:scale-115"
                        />
                    </div>

                    <div className="space-y-6">

                        <span className="bg-lime-500/20 text-lime-400 px-3 py-1 rounded-full text-sm">
                            {item?.category}
                        </span>

                        <h1 className="text-4xl font-bold leading-tight">
                            {item?.title}
                        </h1>

                        <div className="flex items-center border-b gap-2">
                            <div className="text-yellow-400 text-lg ">
                                ⭐⭐⭐⭐⭐
                            </div>
                            <span className="text-gray-400  text-sm">
                                {item?.rate} ({item?.rating?.count} reviews)
                            </span>
                        </div>

                        <h2 className="text-4xl font-bold border-b text-lime-400">
                            ${item?.price}
                        </h2>

                        <p className="text-gray-400 max-w-md">
                            {item?.description}
                        </p>
                        <div className="flex items-center p-1 w-30  rounded space-x-4  border-cyan-950 mt-6">

                            <button
                                onClick={decrement}
                                className="w-8 h-8 ml-1 flex items-center justify-center bg-black text-gray-700 rounded shadow border"
                            >
                                -
                            </button>

                            <span className="text-2xl font-semibold border-b border-black  text-white ">{count}</span>

                            <button
                                onClick={increment}
                                className="w-8 h-8 flex items-center justify-center bg-black text-gray-700 rounded border shadow "
                            >
                                +
                            </button>
                        </div>

                        <div className="flex items-center gap-4">
                            <button className="flex items-center gap-2 bg-lime-400 text-black px-8 py-4 rounded-xl font-semibold hover:bg-lime-300 transition">
                                🛒 Add to Cart
                            </button>

                            <button className="border border-gray-600 p-4 rounded-xl hover:bg-gray-800">
                                ❤️
                            </button>
                        </div>
                        <div className="flex gap-4 pt-4 flex-wrap">
                            <div className="border border-gray-700 px-6 py-4 rounded-xl text-sm text-gray-300">
                                Free Delivery <br />
                                <span className="text-xs text-gray-500">On orders $50+</span>
                            </div>

                            <div className="border border-gray-700 px-6 py-4 rounded-xl text-sm text-gray-300">
                                Secure Pay <br />
                                <span className="text-xs text-gray-500">256-bit SSL</span>
                            </div>

                            <div className="border border-gray-700 px-6 py-4 rounded-xl text-sm text-gray-300">
                                Easy Returns <br />
                                <span className="text-xs text-gray-500">30-day policy</span>
                            </div>
                        </div>


                        <button className="w-full bg-lime-400 text-black py-4 rounded-xl mt-6 font-semibold hover:bg-lime-300 transition">
                            view cart →
                        </button>


                    </div>

                </div>

            </div>
            <div className=" h-20 w-full bg-black  text-amber-50 border-t flex-col flex justify-center items-center border-amber-300">
                <h1 className="text-2xl font-bold text-green-400">SkyMart</h1>
                <p className='text-gray-800'>© 2025 SkyMart • Built with React + Redux + TanStack Query</p>
            </div>
        </div>

    )
}

export default Product