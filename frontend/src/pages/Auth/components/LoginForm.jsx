import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { loginUser } from "../../../services/authService";
import { useAuth } from "../../../context/AuthContext";

export default function LoginForm() {

  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {

    e.preventDefault();

    try {

      const result = await loginUser({
        email,
        password,
      });

      login(
        {
          email,
        },
        result.access_token
      );

      toast.success("Login Successful");

      navigate("/");

    } catch (err) {

      toast.error("Invalid Credentials");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >

      <input
        className="w-full rounded-xl bg-slate-800 p-4 text-white"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        className="w-full rounded-xl bg-slate-800 p-4 text-white"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="w-full rounded-xl bg-orange-500 py-4 text-white font-bold"
      >
        Login
      </button>

    </form>
  );
}