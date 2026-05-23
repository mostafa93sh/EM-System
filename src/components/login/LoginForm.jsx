import { ArrowLeftIcon, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import LoginLeftSide from "./LoginLeftSide";
import { Link } from "react-router-dom";

const LoginForm = ({ title, subtitle }) => {
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const handleLogin = (data) => {
    console.log("Login Data:", data);
    // Implement login logic here (e.g., API call)
  };
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <LoginLeftSide />
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-white">
        <div className="w-full max-w-md animate-fade-in">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-700 text-sm mb-10 transition-colors"
          >
            <ArrowLeftIcon size={16} /> Back to portals
          </Link>
          <div className="mb-8">
            <h1
              className="text-2xl sm:text-3xl font-medium 
    text-zinc-800"
            >
              {title}
            </h1>
            <p
              className="text-slate-500 text-sm sm:text-base 
    mt-2"
            >
              {subtitle}
            </p>
          </div>
          {errors && (
            <div
              className="mb-6 p-4 bg-rose-50 border 
    border-rose-200 text-rose-700 text-sm rounded-xl 
    flex items-start gap-3"
            >
              {errors.email && errors.email.message}
              {errors.password && errors.password.message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default LoginForm;
