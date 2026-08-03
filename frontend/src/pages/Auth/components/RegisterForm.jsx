import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { registerUser } from "../../../services/authService";

export default function RegisterForm() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
  });

  async function handleSubmit(e) {

    e.preventDefault();

    try {

      await registerUser(form);

      toast.success("Registration Successful");

      navigate("/login");

    } catch {

      toast.error("Registration Failed");

    }

  }

  return (

    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >

      <input
        placeholder="Full Name"
        className="w-full rounded-xl bg-slate-800 p-4"
        value={form.full_name}
        onChange={(e) =>
          setForm({
            ...form,
            full_name: e.target.value,
          })
        }
      />

      <input
        placeholder="Email"
        className="w-full rounded-xl bg-slate-800 p-4"
        value={form.email}
        onChange={(e) =>
          setForm({
            ...form,
            email: e.target.value,
          })
        }
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full rounded-xl bg-slate-800 p-4"
        value={form.password}
        onChange={(e) =>
          setForm({
            ...form,
            password: e.target.value,
          })
        }
      />

      <button
        className="w-full rounded-xl bg-orange-500 py-4 font-bold"
      >
        Register
      </button>

    </form>

  );

}