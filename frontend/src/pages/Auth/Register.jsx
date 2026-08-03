import RegisterForm from "./components/RegisterForm";

export default function Register() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B1120]">
      <div className="w-full max-w-md rounded-3xl bg-slate-900 p-8">
        <h1 className="mb-8 text-center text-4xl font-bold text-white">
          Create Account
        </h1>

        <RegisterForm />
      </div>
    </div>
  );
}