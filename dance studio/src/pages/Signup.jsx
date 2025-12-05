import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/Authcontext";
import api from "../api";
import { useForm } from "react-hook-form";
import Button from "../components/Button";

export default function Signup() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  // Setup the form
  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting }
  } = useForm();

  // This runs when the user clicks "Sign Up"
  const onSubmit = async (data) => {
    try {
      // 1. Send the user data to the backend server
      await api.post("/users", data);

      // 2. Log the user in automatically
      login(data.email);

      // 3. Go to the dashboard
      navigate("/dashboard");
    } catch (error) {
      // If something goes wrong (like server is down), show a message
      alert("Signup failed. Please check your connection.");
    }
  };

  return (
    <div className="flex h-screen w-full">
      {/* Left Side: The Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-white p-10">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-2 text-gray-800">Join Natya</h2>
          <p className="text-gray-500 mb-8">Begin your classical dance journey.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">

           
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-orange-500"
             
                {...register("email", {
                  required: "Email is required",
                  pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" }
                })}
              />
          
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>

          
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-gray-700 mb-1">Phone Number</label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-orange-500"
                
                {...register("phone", {
                  required: "Phone number is required",
                  minLength: { value: 10, message: "Phone must be at least 10 digits" }
                })}
              />
              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
            </div>

           
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-gray-700 mb-1">Password</label>
              <input
                type="password"
                placeholder="Create a password"
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-orange-500"
    
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 6, message: "Password must be at least 6 characters" }
                })}
              />
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
            </div>

     
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-gray-700 mb-1">Date of Birth</label>
              <input
                type="date"
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-orange-500"
                {...register("dob", { required: "Date of birth is required" })}
              />
              {errors.dob && <p className="text-red-500 text-sm mt-1">{errors.dob.message}</p>}
            </div>

       
            <Button
              type="submit"
              disabled={isSubmitting}
              text={isSubmitting ? "Signing Up..." : "Sign Up"}
              color="blue"
            />
          </form>

          <p className="text-center text-gray-600 mt-6">
            Already have an account? <span onClick={() => navigate("/")} className="text-orange-600 font-bold cursor-pointer">Sign In</span>
          </p>
        </div>
      </div>

     
      <div className="hidden md:flex w-1/2 bg-black items-center justify-center relative">
        <img
          src="/dance-signup.png"
          alt="Dancer"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="relative z-10 text-white text-center p-10">
          <h1 className="text-5xl font-bold mb-4">Abhinaya</h1>
          <p className="text-xl">Express Yourself</p>
        </div>
      </div>
    </div>
  );
}
