import React, { useState } from "react";
import {
  TrendingUp,
  DollarSign,
  BarChart3,
  Wallet,
  Shield,
  ArrowRight,
} from "lucide-react";
import { Button } from "../components/ui/Button";
import Input from "../components/ui/Input";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { loginUser, clearError } from "../store/slices/authSlice";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  useAppSelector((state) => state.auth);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = await dispatch(loginUser({ email, password }));
    
    if (loginUser.fulfilled.match(result)) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="h-screen w-screen bg-black relative overflow-hidden flex items-center justify-center p-4">

      <div
        className="absolute top-10 left-10 animate-bounce text-violet-400/30"
        style={{ animationDuration: "3s" }}
      >
        <DollarSign size={40} />
      </div>
      <div
        className="absolute top-32 right-20 animate-bounce text-purple-400/30"
        style={{ animationDuration: "4s", animationDelay: "0.5s" }}
      >
        <TrendingUp size={35} />
      </div>
      <div
        className="absolute bottom-20 left-32 animate-bounce text-violet-500/30"
        style={{ animationDuration: "3.5s", animationDelay: "1s" }}
      >
        <BarChart3 size={38} />
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Finance Visual */}
        <div className="hidden lg:flex flex-col items-center justify-center space-y-8">
          <div className="relative">
            <div className="w-80 h-80 rounded-full backdrop-blur-xl border border-violet-500/20 flex items-center justify-center bg-violet-500/5">
              <div className="w-64 h-64 rounded-full backdrop-blur-2xl border border-violet-500/30 flex items-center justify-center bg-violet-500/10">
                <Wallet size={100} className="text-violet-400" />
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-2xl backdrop-blur-xl border border-purple-500/40 flex items-center justify-center bg-purple-500/20">
              <TrendingUp size={40} className="text-purple-400" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-2xl backdrop-blur-xl border border-violet-500/40 flex items-center justify-center bg-violet-500/20">
              <Shield size={40} className="text-violet-400" />
            </div>
          </div>

          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-white">Secure Finance</h1>
            <p className="text-gray-400 text-lg">
              Manage your wealth with confidence
            </p>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full max-w-md mx-auto">
          <div className="backdrop-blur-2xl bg-white/5 rounded-3xl border border-violet-500/20 p-8 shadow-2xl">
            <div className="flex items-center justify-center mb-8">
              <div className="p-3 rounded-2xl bg-violet-500/20 border border-violet-500/30">
                <DollarSign size={32} className="text-violet-400" />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-center mb-2 text-white">
              Welcome Back
            </h2>
            <p className="text-gray-400 text-center mb-8">
              Sign in to access your account
            </p>

            <div className="space-y-6">
              <Input
                type="email"
                label="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
              />

              <Input
                type="password"
                label="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center text-gray-400 cursor-pointer">
                  <input type="checkbox" className="mr-2 accent-violet-500" />
                  Remember me
                </label>
                <a
                  href="#"
                  className="text-violet-400 hover:text-violet-300 transition-colors"
                >
                  Forgot password?
                </a>
              </div>

              <Button
                onClick={handleSubmit}
                variant="primary"
                size="md"
                fullWidth
                rightIcon={<ArrowRight size={20} />}
              >
                Sign In
              </Button>
            </div>

            <div className="mt-8 text-center">
              <p className="text-gray-400">
                Don't have an account?{" "}
                <a
                  href="#"
                  className="text-violet-400 hover:text-violet-300 font-medium transition-colors"
                >
                  Sign up now
                </a>
              </p>
            </div>

            {/* Security Badge */}
            <div className="mt-6 flex items-center justify-center space-x-2 text-gray-500 text-xs">
              <Shield size={14} />
              <span>Secured with 256-bit encryption</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
