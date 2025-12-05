import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginApi } from "../api/mockApi";

export default function Login({ setUser }) {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [dob, setDob] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await loginApi({ id, password, dob });

      localStorage.setItem("user", JSON.stringify(res.user));
      localStorage.setItem("token", res.token);

      setUser(res.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-lg w-80 space-y-4"
      >
        <h2 className="text-2xl font-semibold text-center">Login</h2>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <input
          className="w-full border p-2 rounded"
          placeholder="User ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />

        <input
          className="w-full border p-2 rounded"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          className="w-full border p-2 rounded"
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
        />

        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded">
          Login
        </button>

        <p className="text-center text-sm">
          No account?{" "}
          <Link className="text-blue-600" to="/signup">
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
}
