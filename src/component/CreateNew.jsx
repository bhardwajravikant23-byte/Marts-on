import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const CreateNew = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }, watch } = useForm();
  const password = watch("password");
  const onSubmit = (data) => {
    const { confirmPassword, ...rest } = data;
    localStorage.setItem("userData", JSON.stringify(rest));
    localStorage.setItem("username", rest.name);

    alert("Account created successfully!");
    navigate("/");
  };
  return (
    <div className="h-screen w-full bg-black flex justify-center items-center flex-col">
      <h1 className="text-amber-100 text-3xl mb-6 font-semibold">
        Sky<span className="text-amber-300 font-bold">Mart</span>
      </h1>
      <div className="w-[28%] bg-gray-900 border-2 border-amber-100 rounded-xl p-8">
        <h2 className="text-white text-2xl text-center font-bold">Create account</h2>
        <form className="space-y-4 mt-4" onSubmit={handleSubmit(onSubmit)}>
          <input type="text" placeholder="Full name"
            {...register("name", { required: "Name is required" })}
            className="w-full p-2 bg-gray-800 text-white rounded" />
          {errors.name && <p className="text-red-400">{errors.name.message}</p>}
          <input type="email" placeholder="Email"
            {...register("email", { required: "Email is required" })}
            className="w-full p-2 bg-gray-800 text-white rounded" />
          {errors.email && <p className="text-red-400">{errors.email.message}</p>}

          <input type="password" placeholder="Password"
            {...register("password", { required: "Password required", minLength: 5 })}
            className="w-full p-2 bg-gray-800 text-white rounded" />

          <input type="password" placeholder="Confirm Password"
            {...register("confirmPassword", {
              validate: (value) => value === password || "Passwords do not match",
            })}
            className="w-full p-2 bg-gray-800 text-white rounded" />
          <button className="w-full bg-lime-400 p-2 rounded font-bold">Create Account</button>
        </form>
      </div>
    </div>
  );
};

export default CreateNew;
