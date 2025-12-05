import React, { useState, useEffect, useContext } from "react";
import api from "../api";
import { AuthContext } from "../context/Authcontext";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import Button from "../components/Button";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);


  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) navigate("/dashboard");

    const savedEmail = localStorage.getItem("rememberedEmail");
    if (savedEmail) {
      setValue("email", savedEmail);
      setRememberMe(true);
    }
  }, [navigate, setValue]);

 
  const onSubmit = async (data) => {
    try {
      const response = await api.get("/users");
      const users = response.data;

      const inputEmail = data.email.trim().toLowerCase();
      const inputPassword = data.password.trim();

      const user = users.find(
        (u) => u.email.toLowerCase() === inputEmail && u.password === inputPassword
      );

      
      if (user) {
        if (rememberMe) {
          localStorage.setItem("rememberedEmail", data.email);
        } else {
          localStorage.removeItem("rememberedEmail");
        }

        login(user.email);
        navigate("/dashboard");
      } else {
       
        alert("Invalid credentials. Please check your email and password.");
      }
    } catch (error) {
      alert("Login failed. Please check your connection.");
    }
  };

  return (
    <div className="flex h-screen w-full">
   
      <div className="hidden md:flex w-1/2 bg-black items-center justify-center relative">
        <img
          src="/dance-login.png"
          alt="Dance"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="relative z-10 text-white text-center p-10">
          <h1 className="text-5xl font-bold mb-4">Natya</h1>
          <p className="text-xl">Indian Classical Dance</p>
        </div>
      </div>

    
      <div className="w-full md:w-1/2 flex items-center justify-center bg-white p-10">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-2 text-gray-800">Welcome Back</h2>
          <p className="text-gray-500 mb-8">Please sign in to continue.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">

          
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-orange-500"
                // Simple validation: Email is required
                {...register("email", { required: "Email is required" })}
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>

       
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-gray-700 mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:border-orange-500"
               
                  {...register("password", { required: "Password is required" })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-sm text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
            </div>

          
            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="accent-orange-600"
                />
                <span className="text-gray-600">Remember me</span>
              </label>
              <span className="text-orange-600 font-semibold cursor-pointer">Forgot Password?</span>
            </div>

           
            <Button
              type="submit"
              disabled={isSubmitting}
              text={isSubmitting ? "Signing In..." : "Sign In"}
              color="blue"
            />
          </form>

          <p className="text-center text-gray-600 mt-6">
            New here? <span onClick={() => navigate("/signup")} className="text-orange-600 font-bold cursor-pointer">Create an account</span>
          </p>
        </div>
      </div>
    </div>
  );
}
