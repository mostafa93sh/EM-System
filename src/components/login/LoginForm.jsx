import { ArrowLeftIcon, Eye, EyeOff, Loader2, Loader2Icon } from "lucide-react";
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
    formState: { errors, isSubmitting },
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
          <form className="space-y-5" onSubmit={handleSubmit(handleLogin)}>
            <div>
              <label
                className="block text-sm font-medium 
        text-slate-700 mb-2"
              >
                Email address
              </label>
              <input
                type="email"
                value={watch("email") || ""}
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "Please enter a valid email address",
                  },
                })}
                required
                placeholder="john@example.com"
              />
            </div>
            <div className="relative">
              <label
                className="block text-sm font-medium 
        text-slate-700 mb-2"
              >
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                value={watch("password") || ""}
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                required
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 top-6  right-0 flex items-center pr-3 text-slate-500 hover:text-slate-700"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-linear-to-r 
from-indigo-600 to-indigo-500 text-white rounded-md 
text-sm font-semibold hover:from-indigo-700 
hover:to-indigo-600 disabled:opacity-50 
transition-all duration-200 shadow-lg 
shadow-indigo-500/25 active:scale-[0.98] flex 
items-center justify-center"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center">
                  <Loader2Icon size={20} className="animate-spin" />
                  <span className="ml-2">Signing in...</span>
                </span>
              ) : (
                "Sign In"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
export default LoginForm;
