import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { route} from "../../Routes/routes";
import { Lock, ShieldCheck, ShieldX, PenTool, CheckCircle, KeyRound, ArrowRight } from "lucide-react";
import { authService } from "../../Services/AuthServices";
import type { ChangePasswordPayload } from "../../Types/types";
import toast from "react-hot-toast";

const DecorativeBubble: React.FC<{ className: string; size: string }> = ({
  className,
  size,
}) => (
  <div
    className={`absolute rounded-full ${size} ${className} opacity-20`}
    style={{ filter: "blur(40px)" }}
  />
);

const ChangePassword = () => {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state;

  useEffect(() => {
    // Redirect to login if no email is passed in state
    if (!state || !state.email) {
      toast.error("Invalid access. Please start from forgot password.");
      navigate(route.login, { replace: true });
      return;
    }
    setEmail(state.email);
  }, [state, navigate]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");

    if (newPassword !== confirmPassword) {
      setMessage("Passwords do not match. Please try again.");
      return;
    }

    if (newPassword.length < 8) {
      setMessage("Password must be at least 8 characters long.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload: ChangePasswordPayload = {
        email,
        newPassword,
      };

      const data = await authService.changePassword(payload);

      if (!data.error) {
        setMessage("Password updated successfully! Redirecting to login...");
        toast.success(data.message);
        setNewPassword("");
        setConfirmPassword("");

        setTimeout(() => {
          navigate(route.login, { replace: true });
        }, 2000);
      } else {
        setMessage(data.message || "Failed to update password. Please try again.");
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error("Password Update Error:", error);
      setMessage("Failed to update password. Please try again later.");
      setIsSubmitting(false);
    }
  };

  const isError =
    message.includes("Failed") ||
    message.includes("match") ||
    message.includes("long");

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
              Your Account
            </h2>
            <p className="text-lg text-gray-300/90">
              Set a strong password to protect your <br />
              content and creative work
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

      {/* Right Panel - Change Password Form */}
      <div className="flex w-full items-center justify-center p-4 lg:w-3/5">
        <div className="relative w-full max-w-md">
          {/* Decorative Background */}
          <div className="absolute inset-0 overflow-hidden">
            <DecorativeBubble size="w-64 h-64" className="bg-gray-400 -top-16 -left-24" />
            <DecorativeBubble size="w-72 h-72" className="bg-gray-600 bottom-0 -right-20" />
          </div>

          {/* Mobile Header */}
          <div className="mb-8 flex items-center justify-center lg:hidden">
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
                <p className="text-xs text-gray-600">Password Reset</p>
              </div>
            </div>
          </div>

          {/* Desktop Header */}
          <div className="mb-8 hidden lg:block">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-gray-100 px-4 py-1">
              <ShieldCheck className="h-4 w-4 text-gray-700" />
              <span className="text-sm font-medium text-gray-700">Security · Final Step</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Set New Password</h2>
            <p className="mt-2 text-gray-600">
              Create a strong password to secure your content account
            </p>
          </div>

          {/* Main Card */}
          <div className="relative rounded-2xl bg-white p-8 shadow-xl ring-1 ring-gray-200/50 backdrop-blur-sm">
            {/* Security Info */}
            <div className="mb-6 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100/50 p-4 border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-gray-800 p-2">
                  <ShieldCheck className="h-4 w-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">AES-256 Encryption</p>
                  <p className="text-xs text-gray-600">All passwords are encrypted at rest & in transit</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* New Password */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800">
                  New Password
                </label>
                <div className="relative group">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <div className="rounded-lg bg-gray-100 p-2 group-focus-within:bg-gray-200">
                      <Lock className="h-4 w-4 text-gray-700" />
                    </div>
                  </div>
                  <input
                    type="password"
                    id="new-password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    disabled={isSubmitting}
                    placeholder="At least 8 characters"
                    required
                    className="w-full rounded-xl border border-gray-300 bg-gray-50/50 pl-14 pr-4 py-3.5 text-sm text-gray-900 placeholder-gray-500 transition-all focus:border-gray-800 focus:bg-white focus:ring-3 focus:ring-gray-800/20 focus:outline-none disabled:opacity-70 disabled:cursor-not-allowed"
                  />
                </div>
                <div className="space-y-1 mt-2">
                  <div className="flex items-center gap-2">
                    <div className={`h-1.5 w-1.5 rounded-full ${newPassword.length >= 8 ? 'bg-green-500' : 'bg-gray-300'}`} />
                    <span className={`text-xs ${newPassword.length >= 8 ? 'text-green-600' : 'text-gray-500'}`}>
                      Minimum 8 characters
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`h-1.5 w-1.5 rounded-full ${/[A-Z]/.test(newPassword) ? 'bg-green-500' : 'bg-gray-300'}`} />
                    <span className={`text-xs ${/[A-Z]/.test(newPassword) ? 'text-green-600' : 'text-gray-500'}`}>
                      At least one uppercase letter
                    </span>
                  </div>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800">
                  Confirm Password
                </label>
                <div className="relative group">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <div className="rounded-lg bg-gray-100 p-2 group-focus-within:bg-gray-200">
                      <Lock className="h-4 w-4 text-gray-700" />
                    </div>
                  </div>
                  <input
                    type="password"
                    id="confirm-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    disabled={isSubmitting}
                    placeholder="Re-enter password"
                    required
                    className="w-full rounded-xl border border-gray-300 bg-gray-50/50 pl-14 pr-4 py-3.5 text-sm text-gray-900 placeholder-gray-500 transition-all focus:border-gray-800 focus:bg-white focus:ring-3 focus:ring-gray-800/20 focus:outline-none disabled:opacity-70 disabled:cursor-not-allowed"
                  />
                </div>
                <div className="mt-2">
                  <div className="flex items-center gap-2">
                    <div className={`h-1.5 w-1.5 rounded-full ${newPassword === confirmPassword && confirmPassword.length > 0 ? 'bg-green-500' : 'bg-gray-300'}`} />
                    <span className={`text-xs ${newPassword === confirmPassword && confirmPassword.length > 0 ? 'text-green-600' : 'text-gray-500'}`}>
                      Passwords match
                    </span>
                  </div>
                </div>
              </div>

              {/* Message Alert */}
              {message && (
                <div
                  className={`flex items-start gap-3 rounded-xl px-4 py-3 ${isError
                    ? "bg-red-50/80 border border-red-200"
                    : "bg-green-50/80 border border-green-200"
                    }`}
                >
                  {isError ? (
                    <ShieldX className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  ) : (
                    <ShieldCheck className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  )}
                  <span className={`text-sm ${isError ? 'text-red-700' : 'text-green-700'}`}>
                    {message}
                  </span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-gray-800 to-gray-900 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:from-gray-900 hover:to-gray-950 hover:shadow-xl focus:outline-none focus:ring-3 focus:ring-gray-800/30 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <div className="relative z-10 flex items-center justify-center gap-3">
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-transparent" />
                      Updating...
                    </div>
                  ) : (
                    <>
                      <ShieldCheck className="h-5 w-5" />
                      <span>Update Password</span>
                    </>
                  )}
                </div>
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-700" />
              </button>
            </form>

            {/* Bottom Links */}
            <div className="mt-8 pt-6 border-t border-gray-300/50 text-center">
              <p className="text-sm text-gray-600">
                Remember your password?{" "}
                <Link
                  to={route.login}
                  className="font-semibold text-gray-800 hover:text-gray-900"
                >
                  Back to login
                </Link>
              </p>
              <p className="mt-2 text-xs text-gray-500">
                Your security is our priority. All data is encrypted.
              </p>
            </div>
          </div>

          {/* Mobile Footer */}
          <div className="mt-8 text-center text-xs text-gray-500 lg:hidden">
            <p>© 2024 Ink & Influence. Secure Password Management</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;