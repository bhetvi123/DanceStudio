import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signupApi } from "../api/mockApi";

export default function Signup() {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [dob, setDob] = useState("");
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    await signupApi({ id, password, dob });
    setMsg("Account created!");

    setTimeout(() => navigate("/login"), 1000);
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form className="bg-white p-6 rounded-xl shadow-lg w-80 space-y-4" onSubmit={handleSubmit}>
        <h2 className="text-2xl font-semibold text-center">Signup</h2>

        {msg && <p className="text-green-600 text-sm">{msg}</p>}

        <input className="w-full border p-2 rounded" placeholder="User ID" onChange={(e) => setId(e.target.value)} />
        <input className="w-full border p-2 rounded" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
        <input className="w-full border p-2 rounded" type="date" onChange={(e) => setDob(e.target.value)} />

        <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded">Signup</button>

        <p className="text-center text-sm">
          Already have an account?{" "}
          <Link className="text-blue-600" to="/login">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
