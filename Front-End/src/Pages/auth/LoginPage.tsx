import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import type { LoginUserBody } from "../../Types/types";
import toast from "react-hot-toast";
import { authService } from "../../Services/AuthServices";
import { route } from "../../Routes/routes";
import { ButtonLoader } from "../../Components/ButtonLoader";
import { ErrorAlert } from "../../Components/ErrorAlert";
import { Eye, EyeOff, Shield, Lock, User, LogIn, KeyRound, Mail, UserPlus, ArrowRight, CheckCircle, PenTool } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loginData, setLoginData] = useState<LoginUserBody>({
    email: "",
    password: "",
  });
  const [loginFailed, setLoginFailed] = useState("");
  const [loader, setLoader] = useState(false);
  const [screenLoader, setScreenLoader] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => setScreenLoader(false), 400);
    return () => clearTimeout(t);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
    setLoginFailed("");
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!loginData.email || !loginData.password) {
      setLoginFailed("Please fill all details");
      toast.error("Please fill all details");
      return;
    }

    setLoader(true);
    const data = await authService.loginUser(loginData);
    setLoader(false);

    if (!data.error) {
      toast.success(data.message);
      localStorage.setItem("token", data.result.token);
      navigate(route.home, { replace: true });
    } else {
      setLoginFailed(data.message);
    }
  };

  if (screenLoader) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <div className="relative flex flex-col items-center gap-8">
          {/* Logo with Slow Appearance in Rounded Container */}
          <div className="relative h-32 w-32">
            {/* Background Glow */}
            <div className="absolute inset-0 animate-pulse rounded-full bg-gradient-to-br from-gray-200 to-white" />

            {/* Rounded Container */}
            <div className="absolute inset-2 rounded-full border-4 border-gray-100 bg-gradient-to-br from-gray-800 to-gray-900 shadow-2xl">
              {/* Logo with Slow Fade-in */}
              <img
                src="/logo/Gemini_Generated_Image_lvujpmlvujpmlvuj.png"
                alt="Ink & Influence Logo"
                className="h-full w-full animate-[logoAppear_2s_ease-in-out_forwards] rounded-full object-contain p-6 opacity-0"
                style={{
                  animationFillMode: "forwards"
                }}
              />

              {/* Outer Ring Animation */}
              <div className="absolute -inset-2 rounded-full border-2 border-transparent border-t-gray-800/30 animate-spin" />
            </div>
          </div>

          {/* Loading Text */}
          <div className="animate-[fadeIn_1s_ease-out_forwards] opacity-0"
            style={{ animationDelay: "1.2s" }}>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
              <span className="font-black">INK</span>
              <span className="font-light">&</span>
              <span className="font-black">INFLUENCE</span>
            </h2>
            <p className="mt-3 text-sm text-gray-600 animate-pulse">Initializing...</p>
          </div>
        </div>

        {/* Define custom animation */}
        <style>{`
        @keyframes logoAppear {
          0% {
            opacity: 0;
            transform: scale(0.3) rotate(-180deg);
          }
          30% {
            opacity: 0.3;
            transform: scale(0.6) rotate(-120deg);
          }
          60% {
            opacity: 0.7;
            transform: scale(0.9) rotate(-60deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Left Panel - Full Height Brand & Info */}
      <div className="hidden w-2/5 flex-col justify-between bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-12 lg:flex">
        {/* Top Logo Section */}
        <div>
          <div className="mb-10 flex items-center gap-4">
            <div className="flex h-15 w-15 items-center justify-center rounded-lg bg-[oklch(0.27_0.03_257.69)] shadow-md">
              <img
                src="/logo/Gemini_Generated_Image_lvujpmlvujpmlvuj.png"
                alt="Ink & Influence Logo"
                className="h-10 w-10 object-contain"
              />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight">
                <span className="font-black">INK</span>
                <span className="font-light">&</span>
                <span className="font-black">INFLUENCE</span>
              </h1>
              <p className="text-gray-300">Content Creation Platform</p>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="mb-4 text-4xl font-bold text-white">a
              Creative <br />
              Content Hub
            </h2>
            <p className="text-lg text-gray-300/90">
              Secure access to your organization's <br />
              complete content management dashboard
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 gap-6">
            <div className="rounded-xl bg-white/5 p-5 backdrop-blur-sm transition-all hover:bg-white/10">
              <PenTool className="mb-3 h-8 w-8 text-white" />
              <h3 className="mb-2 font-semibold text-white">Content Creation</h3>
              <p className="text-sm text-gray-300/80">
                Advanced editing tools & content management
              </p>
            </div>

            <div className="rounded-xl bg-white/5 p-5 backdrop-blur-sm transition-all hover:bg-white/10">
              <CheckCircle className="mb-3 h-8 w-8 text-white" />
              <h3 className="mb-2 font-semibold text-white">Analytics</h3>
              <p className="text-sm text-gray-300/80">
                Real-time performance tracking & insights
              </p>
            </div>

            <div className="rounded-xl bg-white/5 p-5 backdrop-blur-sm transition-all hover:bg-white/10">
              <KeyRound className="mb-3 h-8 w-8 text-white" />
              <h3 className="mb-2 font-semibold text-white">Collaboration</h3>
              <p className="text-sm text-gray-300/80">
                Team workflow & content approval system
              </p>
            </div>

            <div className="rounded-xl bg-white/5 p-5 backdrop-blur-sm transition-all hover:bg-white/10">
              <ArrowRight className="mb-3 h-8 w-8 text-white" />
              <h3 className="mb-2 font-semibold text-white">Distribution</h3>
              <p className="text-sm text-gray-300/80">
                Multi-channel publishing & scheduling
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div>
          <div className="mb-6 h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300/80">
                For support: <span className="text-white">support@inkinfluence.com</span>
              </p>
              <p className="mt-1 text-xs text-gray-300/60">
                Available for creative teams
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-300/60">v2.4.1 • Secure</p>
              <p className="mt-1 text-xs text-gray-300/60">© 2024 Ink & Influence</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Improved Login Form */}
      <div className="flex w-full items-center justify-center p-4 lg:w-3/5">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="mb-8 flex items-center justify-center lg:hidden">
            <div className="flex h-15 w-15 items-center justify-center rounded-lg bg-[oklch(0.27_0.03_257.69)] shadow-md">
              <img
                src="/logo/Gemini_Generated_Image_doumjadoumjadoum.png"
                alt="Ink & Influence Logo"
                className="h-10 w-10 object-contain"
              />
            </div>
            <div className="ml-4">
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">
                <span className="font-black">INK</span>
                <span className="font-light">&</span>
                <span className="font-black">INFLUENCE</span>
              </h1>
              <p className="text-sm text-gray-600">Content Platform</p>
            </div>
          </div>

          {/* Login Header */}
          <div className="mb-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white p-6 text-center border border-gray-200/50">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm border border-gray-200">
              <Shield className="h-4 w-4 text-gray-700" />
              <span className="text-sm font-medium text-gray-700">Secure Login</span>
            </div>
            <h2 className="mt-4 text-2xl font-bold text-gray-900">
              Welcome Back
            </h2>
            <p className="mt-2 text-gray-600">
              Sign in to access your content dashboard
            </p>
          </div>

          {/* Main Login Card */}
          <div className="rounded-2xl bg-white p-8 shadow-xl border border-gray-200/50">
            {/* Error Alert */}
            {loginFailed && (
              <div className="mb-6 animate-fade-in">
                <ErrorAlert message={loginFailed} />
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={onSubmit} className="space-y-5">
              {/* Email Field */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <Mail className="h-4 w-4 text-gray-500" />
                  Email Address
                </label>
                <div className="relative group">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 transition-transform group-focus-within:scale-110">
                    <div className="rounded-lg bg-gray-50 p-2 group-focus-within:bg-gray-100 group-focus-within:shadow-sm">
                      <User className="h-4 w-4 text-gray-700 transition-colors" />
                    </div>
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="creator@inkinfluence.com"
                    value={loginData.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-300 bg-gray-50/50 pl-14 pr-4 py-3.5 text-gray-900 placeholder-gray-500 transition-all duration-200 focus:border-gray-700 focus:bg-white focus:ring-3 focus:ring-gray-700/20 focus:outline-none"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                    <Lock className="h-4 w-4 text-gray-500" />
                    Password
                  </label>
                  <Link
                    to={route.forgotPassword}
                    className="text-xs font-medium text-gray-700 hover:text-gray-900 hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative group">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 transition-transform group-focus-within:scale-110">
                    <div className="rounded-lg bg-gray-50 p-2 group-focus-within:bg-gray-100 group-focus-within:shadow-sm">
                      <Lock className="h-4 w-4 text-gray-700 transition-colors" />
                    </div>
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={loginData.password}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-300 bg-gray-50/50 pl-14 pr-12 py-3.5 text-gray-900 placeholder-gray-500 transition-all duration-200 focus:border-gray-700 focus:bg-white focus:ring-3 focus:ring-gray-700/20 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="remember"
                  className="h-4 w-4 rounded border-gray-300 text-gray-700 focus:ring-2 focus:ring-gray-700 focus:ring-offset-0"
                />
                <label htmlFor="remember" className="ml-3 text-sm text-gray-700">
                  Keep me signed in for 30 days
                </label>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loader}
                className="relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-gray-800 to-gray-900 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:from-gray-900 hover:to-gray-950 hover:shadow-xl focus:outline-none focus:ring-3 focus:ring-gray-800/30 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <div className="relative z-10 flex items-center justify-center gap-3">
                  {loader ? (
                    <ButtonLoader message="Authenticating..." />
                  ) : (
                    <>
                      <LogIn className="h-5 w-5" />
                      <span>Sign In to Dashboard</span>
                    </>
                  )}
                </div>
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-700" />
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-7">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300/50"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-4 text-xs font-medium text-gray-500">
                  OR CONTINUE WITH
                </span>
              </div>
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button
                type="button"
                className="flex items-center justify-center gap-3 rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 transition-all duration-200 hover:border-gray-400 hover:bg-gray-50 hover:shadow-sm"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <span>Google</span>
              </button>
              <button
                type="button"
                className="flex items-center justify-center gap-3 rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 transition-all duration-200 hover:border-gray-800 hover:bg-gray-900 hover:text-white"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                <span>GitHub</span>
              </button>
            </div>

            {/* Create New User */}
            <div className="rounded-xl border border-dashed border-gray-300 bg-gradient-to-br from-gray-50 to-white p-5 transition-all hover:border-gray-700 hover:shadow-md">
              <Link
                to={route.register}
                className="group flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-lg bg-gray-100 p-2.5 group-hover:bg-gray-200 transition-colors">
                    <UserPlus className="h-5 w-5 text-gray-700" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 group-hover:text-gray-700">
                      Need an account?
                    </p>
                    <p className="text-xs text-gray-600">
                      Create a new creator account
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-gray-700 transition-colors" />
              </Link>
            </div>
          </div>

          {/* Footer Links */}
          <div className="mt-8 text-center">
            <div className="mb-4 inline-flex items-center gap-4 text-xs text-gray-500">
              <Link to="" className="hover:text-gray-700 transition-colors">
                Privacy Policy
              </Link>
              <span className="h-4 w-px bg-gray-300"></span>
              <Link to="" className="hover:text-gray-700 transition-colors">
                Terms of Service
              </Link>
              <span className="h-4 w-px bg-gray-300"></span>
              <Link to="" className="hover:text-gray-700 transition-colors">
                Support
              </Link>
            </div>
            <p className="text-xs text-gray-500">
              © 2024 Ink & Influence Content Platform
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}