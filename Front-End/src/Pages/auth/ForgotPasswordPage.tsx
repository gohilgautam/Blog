import { useState } from "react";
import { Link, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { authService } from "../../Services/AuthServices";
import { ErrorAlert } from "../../Components/ErrorAlert";
import { route} from "../../Routes/routes";
import { ButtonLoader } from "../../Components/ButtonLoader";
import { Mail, Shield, KeyRound, Lock, Clock, ArrowRight, AlertCircle, PenTool, CheckCircle } from "lucide-react";

export default function ForgotPasswordPage() {
  const [loader, setLoader] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [loginFailed, setloginFailed] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!email) {
      setloginFailed("Email is required.");
      return;
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      setloginFailed("Please enter a valid email address.");
      return;
    }

    try {
      setLoader(true);
      const data = await authService.forgotPassword({ email });

      if (!data.error) {
        toast.success(data.message);
        setloginFailed("");
        setIsSubmitted(true);
        
        // Navigate to OTP page after a brief delay
        setTimeout(() => {
          navigate(route.otpVerify, { replace: true, state: { email } });
        }, 2000);
      } else {
        setloginFailed(data.message);
      }
      setLoader(false);
    } catch (err) {
      console.log("Forgot Password : ", err);
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Left Panel - Brand & Info */}
      <div className="hidden w-2/5 flex-col justify-between bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-12 lg:flex">
        {/* Top Logo Section */}
        <div>
          <div className="mb-10 flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[oklch(0.27_0.03_257.69)] shadow-md">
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
            <h2 className="mb-4 text-4xl font-bold text-white">
              Password <br />
              Recovery Portal
            </h2>
            <p className="text-lg text-gray-300/90">
              Secure access to your account with <br />
              time-limited verification codes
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

      {/* Right Panel - Forgot Password Form */}
      <div className="flex w-full items-center justify-center p-4 lg:w-3/5">
        <div className="w-full max-w-md">
          {/* Mobile Header */}
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[oklch(0.27_0.03_257.69)]">
                <img
                  src="/logo/Gemini_Generated_Image_lvujpmlvujpmlvuj.png"
                  alt="Ink & Influence Logo"
                  className="h-8 w-8 object-contain"
                />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900 tracking-tight">
                  <span className="font-black">INK</span>
                  <span className="font-light">&</span>
                  <span className="font-black">INFLUENCE</span>
                </h1>
                <p className="text-xs text-gray-600">Password Recovery</p>
              </div>
            </div>
            <Link
              to={route.login}
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back
            </Link>
          </div>

          {/* Desktop Header */}
          <div className="mb-8 hidden lg:block">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-gray-100 px-4 py-1">
              <Lock className="h-4 w-4 text-gray-700" />
              <span className="text-sm font-medium text-gray-700">Secure Password Recovery</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Reset Your Password</h2>
            <p className="mt-2 text-gray-600">
              Enter your email to receive a secure verification code
            </p>
          </div>

          {/* Success Message */}
          {isSubmitted && (
            <div className="mb-6 animate-fade-in rounded-xl border border-green-200 bg-green-50/50 p-4">
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-green-100 p-1.5">
                  <svg className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-green-800">Verification code sent!</p>
                  <p className="mt-1 text-xs text-green-700">
                    Check your email for the code. Redirecting to verification page...
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Main Card */}
          <div className="rounded-2xl bg-white p-8 shadow-xl ring-1 ring-gray-200/50">
            {/* Error Alert */}
            {loginFailed && !isSubmitted && (
              <div className="mb-6 animate-fade-in">
                <ErrorAlert message={loginFailed} />
              </div>
            )}

            {/* Security Info Banner */}
            <div className="mb-6 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100/50 p-4 border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-gray-800 p-2">
                  <Shield className="h-4 w-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Secure Recovery Process</p>
                  <p className="text-xs text-gray-600">Time-limited verification code for enhanced security</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800">
                  <div className="flex items-center gap-2 mb-1">
                    <Mail className="h-4 w-4 text-gray-500" />
                    Email Address
                  </div>
                </label>
                <div className="relative group">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 transition-transform group-focus-within:scale-110">
                    <div className="rounded-lg bg-gray-100 p-2 group-focus-within:bg-gray-200 group-focus-within:shadow-sm">
                      <Mail className="h-4 w-4 text-gray-700 transition-colors" />
                    </div>
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="creator@inkinfluence.com"
                    disabled={isSubmitted}
                    className="w-full rounded-xl border border-gray-300 bg-gray-50/50 pl-14 pr-4 py-3.5 text-sm text-gray-900 placeholder-gray-500 transition-all duration-200 focus:border-gray-800 focus:bg-white focus:ring-3 focus:ring-gray-800/20 focus:outline-none disabled:opacity-70 disabled:cursor-not-allowed"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Use the email associated with your Ink & Influence account
                </p>
              </div>

              <button
                type="submit"
                disabled={loader || isSubmitted}
                className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-gray-800 to-gray-900 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:from-gray-900 hover:to-gray-950 hover:shadow-xl focus:outline-none focus:ring-3 focus:ring-gray-800/30 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <div className="relative z-10 flex items-center justify-center gap-3">
                  {loader ? (
                    <ButtonLoader message="Sending Code..." />
                  ) : isSubmitted ? (
                    <>
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Code Sent ✓</span>
                    </>
                  ) : (
                    <>
                      <KeyRound className="h-5 w-5" />
                      <span>Send Verification Code</span>
                    </>
                  )}
                </div>
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-700" />
              </button>

              {/* Security Features */}
              <div className="rounded-xl border border-gray-200 bg-gray-50/30 p-4">
                <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <Shield className="h-4 w-4 text-gray-600" />
                  Security Features
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-100">
                      <Clock className="h-3 w-3 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-medium text-gray-800">Time-limited Code</p>
                      <p className="text-xs text-gray-600">Valid for only 2 minutes</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-100">
                      <AlertCircle className="h-3 w-3 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-medium text-gray-800">One-time Use</p>
                      <p className="text-xs text-gray-600">Each code can be used only once</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-100">
                      <svg className="h-3 w-3 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-medium text-gray-800">Secure Delivery</p>
                      <p className="text-xs text-gray-600">Sent only to verified accounts</p>
                    </div>
                  </div>
                </div>
              </div>
            </form>

            {/* Bottom Links */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between">
                <Link
                  to={route.login}
                  className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition-all hover:border-gray-400 hover:bg-gray-50"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Back to Login
                </Link>
                <Link
                  to="/support"
                  className="text-sm font-medium text-gray-600 hover:text-gray-900 hover:underline"
                >
                  Need Help? Contact Support
                </Link>
              </div>
              
              <div className="pt-4 border-t border-gray-300/50">
                <p className="text-center text-xs text-gray-500">
                  Your security is our priority. We never share your email.
                </p>
              </div>
            </div>
          </div>

          {/* Mobile Brand Footer */}
          <div className="mt-8 flex items-center justify-center gap-2 lg:hidden">
            <div className="rounded-lg bg-gray-100 p-2">
              <svg className="h-5 w-5 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900 tracking-tight">
                <span className="font-black">INK</span>
                <span className="font-light">&</span>
                <span className="font-black">INFLUENCE</span>
              </p>
              <p className="text-xs text-gray-600">Content Creation Platform</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}