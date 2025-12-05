import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/Authcontext";

export default function Dashboard() {
  const navigate = useNavigate();
  const { logout, user } = useContext(AuthContext);

  
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 flex font-sans">

  
      <div className="hidden md:flex w-72 bg-orange-900 text-white flex-col justify-between p-6 shadow-2xl">
        <div>
          <h1 className="text-3xl font-bold mb-10 tracking-wider border-b border-orange-700 pb-4">
            Natya
          </h1>
         
          <ul className="space-y-4">
            <li className="text-orange-100 hover:text-white hover:bg-orange-800 px-4 py-3 rounded-lg transition cursor-pointer flex items-center gap-3">
              <span>=</span> Home
            </li>
            <li className="text-orange-100 hover:text-white hover:bg-orange-800 px-4 py-3 rounded-lg transition cursor-pointer flex items-center gap-3">
              <span>=</span> My Classes
            </li>
            <li className="text-orange-100 hover:text-white hover:bg-orange-800 px-4 py-3 rounded-lg transition cursor-pointer flex items-center gap-3">
              <span>=</span> Schedule
            </li>
            <li className="text-orange-100 hover:text-white hover:bg-orange-800 px-4 py-3 rounded-lg transition cursor-pointer flex items-center gap-3">
              <span>=</span> Settings
            </li>
          </ul>
        </div>
       
        <button
          onClick={handleLogout}
          className="w-full py-3 bg-orange-800 hover:bg-orange-700 text-white rounded-lg transition shadow-md"
        >
          Logout
        </button>
      </div>

    
      <div className="flex-1 flex flex-col h-screen overflow-y-auto">

        <div className="md:hidden bg-orange-900 text-white p-4 flex justify-between items-center shadow-md">
          <h1 className="text-xl font-bold">Natya</h1>
          <button onClick={handleLogout} className="text-sm bg-orange-800 px-3 py-1 rounded">Logout</button>
        </div>


        <div className="relative h-48 md:h-64 bg-[url('https://images.unsplash.com/photo-1516820208784-270b250306e3?q=80&w=2569&auto=format&fit=crop')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/50 flex items-end p-8">
            <h2 className="text-white text-3xl md:text-5xl font-bold drop-shadow-lg">
              Namaste, {user?.email?.split('@')[0] || 'Dancer'}
            </h2>
          </div>
        </div>

        <div className="p-6 md:p-10">
          <p className="text-gray-600 text-lg mb-8">
            Welcome to your digital dance studio. Track your progress and explore the art of Bharatnatyam.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-orange-600 hover:shadow-xl transition cursor-pointer">
              <div className="text-4xl mb-4">1</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Practice Log</h3>
              <p className="text-gray-500">Record your daily Adavus and Mudras.</p>
            </div>

           
            <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-orange-600 hover:shadow-xl transition cursor-pointer">
              <div className="text-4xl mb-4">2</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Performances</h3>
              <p className="text-gray-500">Upcoming events and stage shows.</p>
            </div>

       
            <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-orange-600 hover:shadow-xl transition cursor-pointer">
              <div className="text-4xl mb-4">3</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Theory</h3>
              <p className="text-gray-500">Study the Natya Shastra and history.</p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
