import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { ButtonLoader } from "../../Components/ButtonLoader";
import { route } from "../../Routes/routes";
import { ErrorAlert } from "../../Components/ErrorAlert";
import { authService } from "../../Services/AuthServices";
import type { OTPVerifyPayLoad } from "../../Types/types";
import toast from "react-hot-toast";
import { Clock, CheckCircle2, RefreshCw, PenTool, KeyRound, ArrowRight, Shield, CheckCircle } from "lucide-react";

export default function OTPVerifyPage() {
  const [loader, setLoader] = useState<boolean>(false);
  const [resetLoader, setResetLoader] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const [error, setError] = useState<string>("");
  const [timer, setTimer] = useState<number>(120);

  const location = useLocation();
  const state = location.state;
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!state) {
      navigate(routes.login, { replace: true });
      return;
    }

    setEmail(state.email);
  }, []);

  useEffect(() => {
    if (timer <= 0) {
      return;
    }

    const t = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(t);
  }, [timer]);

  const formateTimer = (sec: number) => {
    const minute = Math.floor(sec / 60);
    const second = sec % 60;
    return `0${minute}:${second < 10 ? "0" : ""}${second}`;
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError("");

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);

    if (!/^\d+$/.test(pastedData)) return;

    const pastedOtp = pastedData.split("");
    const newOtp = [...otp];

    pastedOtp.forEach((digit, index) => {
      if (index < 6) {
        newOtp[index] = digit;
      }
    });

    setOtp(newOtp);
    setError("");

    const nextEmptyIndex =
      pastedOtp.length < 6 ? pastedOtp.length : 5;
    inputRefs.current[nextEmptyIndex]?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const otpString = otp.join("");

    if (otpString.length !== 6) {
      setError("Please enter the complete 6-digit OTP");
      return;
    }

    if (!/^\d{6}$/.test(otpString)) {
      setError("Please enter a valid 6-digit OTP");
      return;
    }

    const payload: OTPVerifyPayLoad = {
      email,
      OTP: otpString,
    };

    try {
      setLoader(true);
      const data = await authService.OTPVerify(payload);

      if (!data.error) {
        navigate(route.changePassword, {
          replace: true,
          state: { email },
        });
        toast.success(data.message);
        setError("");
      } else {
        setError(data.message);
      }
    } catch (error) {
      console.log("OTP Verify Error : ", error);
      toast.error("Something went wrong. Please try again..");
    }

    setLoader(false);
  };

  const handleResendOtp = async (event: any) => {
    event.preventDefault();

    try {
      setResetLoader(true);
      const data = await authService.forgotPassword({ email });

      if (!data.error) {
        toast.success(data.message);
        setOtp(Array(6).fill(""));
        setTimer(120);
        setError("");
      } else {
        setError(data.message);
      }
    } catch (error) {
      console.log("Resend OTP: ", error);
      toast.error("Something went wrong. Please try again..");
    }

    setResetLoader(false);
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
              Secure <br />
              Verification
            </h2>
            <p className="text-lg text-gray-300/90">
              Verify your identity with a time-limited <br />
              code sent to your email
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

      {/* Right Panel - OTP Verification */}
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
                <p className="text-xs text-gray-600">OTP Verification</p>
              </div>
            </div>
            <Link
              to={route.login}
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              Change email
            </Link>
          </div>

          {/* Desktop Header */}
          <div className="mb-8 hidden lg:block">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-gray-100 px-4 py-1">
              <Shield className="h-4 w-4 text-gray-700" />
              <span className="text-sm font-medium text-gray-700">Step 2 · Verification</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Verify OTP</h2>
            <p className="mt-2 text-gray-600">
              Enter the 6-digit code sent to <span className="font-medium text-gray-800">{email}</span>
            </p>
          </div>

          {/* Main Card */}
          <div className="rounded-2xl bg-white p-8 shadow-xl ring-1 ring-gray-200/50">
            {/* Error Alert */}
            {error && <ErrorAlert message={error} />}

            {/* Security Info */}
            <div className="mb-6 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100/50 p-4 border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-gray-800 p-2">
                  <Shield className="h-4 w-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Secure Verification</p>
                  <p className="text-xs text-gray-600">Time-limited code for your protection</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                <label className="block text-sm font-semibold text-gray-800 text-center">
                  6-digit verification code
                </label>
                <div className="flex justify-center gap-3">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => (inputRefs.current[index] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      onPaste={index === 0 ? handlePaste : undefined}
                      className="h-14 w-14 rounded-xl border border-gray-300 bg-gray-50/50 text-center text-2xl font-bold text-gray-900 transition-all duration-200 focus:border-gray-800 focus:bg-white focus:ring-3 focus:ring-gray-800/20 focus:outline-none"
                      autoFocus={index === 0}
                    />
                  ))}
                </div>
                <p className="text-center text-xs text-gray-500">
                  Paste or type the code from your email
                </p>
              </div>

              <button
                type="submit"
                disabled={loader}
                className="relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-gray-800 to-gray-900 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:from-gray-900 hover:to-gray-950 hover:shadow-xl focus:outline-none focus:ring-3 focus:ring-gray-800/30 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <div className="relative z-10 flex items-center justify-center gap-3">
                  {loader ? (
                    <ButtonLoader message="Verifying..." />
                  ) : (
                    <>
                      <CheckCircle2 className="h-5 w-5" />
                      <span>Verify OTP</span>
                    </>
                  )}
                </div>
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-700" />
              </button>

              {/* Timer & Resend */}
              <div className="text-center">
                {timer === 0 ? (
                  <button
                    onClick={handleResendOtp}
                    disabled={resetLoader}
                    className="inline-flex items-center gap-2 text-sm font-medium text-gray-800 hover:text-gray-900 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {resetLoader ? (
                      <div className="flex items-center gap-2">
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-400 border-t-transparent" />
                        Sending...
                      </div>
                    ) : (
                      <>
                        <RefreshCw className="h-4 w-4" />
                        Resend OTP
                      </>
                    )}
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2 text-sm text-gray-700">
                    <Clock className="h-4 w-4" />
                    <span>Code expires in <span className="font-semibold text-gray-900">{formateTimer(timer)}</span></span>
                  </div>
                )}
              </div>

              {/* OTP Features */}
              <div className="rounded-xl border border-gray-200 bg-gray-50/30 p-4">
                <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <CheckCircle2 className="h-4 w-4 text-gray-600" />
                  OTP Features
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-gray-400" />
                    <p className="text-xs text-gray-600">Valid for 2 minutes only</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-gray-400" />
                    <p className="text-xs text-gray-600">Can be used only once</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-gray-400" />
                    <p className="text-xs text-gray-600">Sent to your registered email</p>
                  </div>
                </div>
              </div>

              {/* Bottom Links */}
              <div className="flex flex-col items-center gap-4 pt-4">
                <Link
                  to={route.login}
                  className="text-sm font-medium text-gray-700 hover:text-gray-900"
                >
                  ← Back to Login
                </Link>
                <div className="text-xs text-gray-500">
                  Need help? <Link to="/support" className="font-medium text-gray-800 hover:text-gray-900">Contact Support</Link>
                </div>
              </div>
            </form>
          </div>

          {/* Mobile Footer */}
          <div className="mt-8 text-center text-xs text-gray-500 lg:hidden">
            <p>© 2024 Ink & Influence. Secure Verification Process</p>
          </div>
        </div>
      </div>
    </div>
  );
}