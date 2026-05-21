import React from 'react';
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
const RightSideBar = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const onSubmit = (data) => {
    const savedUser = JSON.parse(localStorage.getItem("userData"));
    if (!savedUser) {
      alert("No account found! Please create account first");
      return;
    }
    if (savedUser.email === data.email && savedUser.password === data.password) {
      alert("Login successful!");
      localStorage.setItem("username", savedUser.name);
      navigate("/main"); // ✅ MainPage पर redirect
    } else {
      alert("Invalid email or password");
    }
  };
  return (
    <div className=' flex h-screen w-full bg-black '>
      <div className='h-screen w-[60%]  flex flex-col bg-black gap-4 p-15' >
        <div className='h-30 ' >
          <h1 className=' font-semibold text-amber-100 text-3xl px-2 py-3  flex text-center   '>
            <i class="ri-flashlight-fill"></i>   Sky<span
              className='font-bold text-amber-300'>Mart</span></h1>
        </div>
        <div>  <h1 className=' h-10 text-amber-500  font-semibold '>WELCOME BACK</h1>
          <h1 className=' text-6xl flex flex-col text-amber-100  font-medium '>Shop the future.
            <span className=' h-20 text-yellow-300'>today.</span></h1>
          <h4 className='text-2xl font-semibold text-amber-600 '>Thousands of products,lightning-fast delivery,  </h4>
          <h4 className='text-1xl font-semibold  '> </h4>
          <h4 className='h-5 text-2xl font-semibold text-amber-600'> and prices that make your wallet happy. </h4>
        </div>
        <div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 px-1 py-8 pr-12 ">

            <div class="border-amber-300 border text-center rounded-lg p-6 shadow-md">
              <h3 class="  text-2xl font-bold text-yellow-400">20K+</h3>
              <p class="text-gray-300 mt-2">Products</p>
            </div>


            <div class="border-amber-300 border text-center rounded-lg p-6 shadow-md">
              <h3 class="text-2xl font-bold text-yellow-400">50K+</h3>
              <p class="text-gray-300 mt-2">Users</p>
            </div>


            <div class="border-amber-300 border text-center rounded-lg p-6 shadow-md">
              <h3 class="text-2xl font-bold text-yellow-400">4.9★</h3>
              <p class="text-gray-300 mt-2">Rating</p>
            </div>
          </div>
        </div>
      </div>
      <div className="w-[40%] h-screen border border-amber-100 flex justify-center items-center">

        <div className=' bg-gray-900 border-2 w-[50%] border-lime-400 rounded-xl p-6 shadow-md'>
          <h2 className="text-lime-300 text-2xl font-bold mb-2">Sign in</h2>
          <p className="text-gray-400 mb-6">Enter your credentials to continue</p>


          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">


            <div>
              <input
                type="email"
                placeholder="Email address"
                className="w-full p-2 rounded bg-black text-white border border-gray-700 focus:border-lime-400"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email format",
                  },
                })}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>


            <div>
              <input
                type="password"
                placeholder="Password"
                className="w-full p-2 rounded bg-black text-white border border-gray-700 focus:border-lime-400"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 5,
                    message: "Password must be at least 5 characters",
                  },
                  maxLength: {
                    value: 12,
                    message: "Password must not exceed 12 characters",
                  },
                })}
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
              )}
            </div>


            <button
              type="submit"
              className="bg-lime-400 text-black font-semibold py-2 rounded hover:bg-lime-500 transition"
            >
              Sign in →
            </button>
          </form>


          <p className="text-gray-400 text-center mt-4">
            Don’t have an account?{" "}
            <span onClick={() => navigate("/Create")} className="text-lime-300 cursor-pointer">Create one</span>
          </p>
        </div>
      </div>

    </div>



  );
};

export default RightSideBar;
