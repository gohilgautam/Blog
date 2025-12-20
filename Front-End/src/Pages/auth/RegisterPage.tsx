import { useState } from "react";
import { Link, useNavigate } from "react-router";
import type { RegisterUserBody } from "../../Types/types";
import toast from "react-hot-toast";
import { authService } from "../../Services/AuthServices";
import { route } from "../../Routes/routes";
import { ButtonLoader } from "../../Components/ButtonLoader";
import { Eye, EyeOff, Upload, User2, Mail, Lock, Shield, CheckCircle, PenTool, KeyRound, ArrowRight } from "lucide-react";

export default function RegisterPage() {
  const [formData, setFormData] = useState<RegisterUserBody>({
    name: "",
    email: "",
    password: "",
    gender: "",
    about: "",
    profile_image: null,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loader, setLoader] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfileImage(file);
      setPreview(URL.createObjectURL(file));
      setFormData((prev) => ({ ...prev, ["profile_image"]: file }));
    }
  };

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (
      preview != null &&
      profileImage != null &&
      formData.name &&
      formData.email &&
      formData.password &&
      formData.gender &&
      formData.about
    ) {
      setLoader(true);
      const data = await authService.registerUser(formData);

      if (!data.error) {
        toast.success(data.message);
        navigate(route.login, { replace: true });
      } else {
        toast.error(data.message);
      }
      setLoader(false);
    } else {
      toast.error("Please fill all details...");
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

      {/* Right Panel - Registration Form */}
      <div className="flex w-full items-center justify-center overflow-y-auto p-4 lg:w-3/5">
        <div className="w-full max-w-2xl">
          {/* Mobile Header */}
          <div className="mb-8 flex items-center justify-center lg:hidden">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[oklch(0.27_0.03_257.69)]">
                <img
                  src="/logo/Gemini_Generated_Image_lvujpmlvujpmlvuj.png"
                  alt="Ink & Influence Logo"
                  className="h-8 w-8 object-contain"
                />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">
                  <span className="font-black">INK</span>
                  <span className="font-light">&</span>
                  <span className="font-black">INFLUENCE</span>
                </h1>
                <p className="text-sm text-gray-600">Creator Registration</p>
              </div>
            </div>
          </div>

          {/* Registration Header */}
          <div className="mb-8">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-gray-100 p-2">
                  <User2 className="h-5 w-5 text-gray-800" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Create Creator Account
                </h2>
              </div>
              <div className="hidden lg:inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1">
                <Shield className="h-3 w-3 text-gray-700" />
                <span className="text-xs font-medium text-gray-700">Secure Registration</span>
              </div>
            </div>
            <p className="text-gray-600">
              Fill in your details to create a content creator account
            </p>
          </div>

          {/* Registration Form */}
          <div className="space-y-8">
            {/* Profile Section */}
            <div className="rounded-2xl bg-white p-8 shadow-xl ring-1 ring-gray-200/50">
              <div className="mb-6">
                <h3 className="mb-2 flex items-center gap-2 text-lg font-semibold text-gray-900">
                  <User2 className="h-5 w-5 text-gray-800" />
                  Profile Information
                </h3>
                <p className="text-sm text-gray-600">
                  Upload a profile photo and provide basic details
                </p>
              </div>

              <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-start">
                {/* Profile Image */}
                <div className="relative">
                  <div className="h-40 w-40 overflow-hidden rounded-2xl border-2 border-gray-200 bg-gradient-to-br from-gray-50 to-white shadow-lg">
                    {preview ? (
                      <img
                        src={preview}
                        alt="Profile"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-gray-100/50 to-white p-4">
                        <User2 className="mb-2 h-12 w-12 text-gray-300" />
                        <p className="text-xs text-center text-gray-500">Upload photo</p>
                      </div>
                    )}
                  </div>
                  <label className="absolute bottom-2 right-2 cursor-pointer rounded-full bg-gradient-to-r from-gray-800 to-gray-900 p-2.5 text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                    <Upload className="h-4 w-4" />
                  </label>
                </div>

                {/* Basic Info Fields */}
                <div className="flex-1 space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-800">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Alex Johnson"
                        className="w-full rounded-lg border border-gray-300 bg-gray-50 pl-10 pr-4 py-3 text-sm text-gray-900 placeholder-gray-500 focus:border-gray-800 focus:ring-2 focus:ring-gray-800/20 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-800">
                      Work Email *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="alex@inkinfluence.com"
                        className="w-full rounded-lg border border-gray-300 bg-gray-50 pl-10 pr-4 py-3 text-sm text-gray-900 placeholder-gray-500 focus:border-gray-800 focus:ring-2 focus:ring-gray-800/20 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-800">
                      Gender *
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {["Male", "Female", "Other"].map((g) => (
                        <label
                          key={g}
                          className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-all ${
                            formData.gender === g
                              ? 'border-gray-800 bg-gray-100 text-gray-900'
                              : 'border-gray-300 bg-gray-50 text-gray-700 hover:border-gray-400'
                          }`}
                        >
                          <input
                            type="radio"
                            name="gender"
                            onChange={handleChange}
                            value={g}
                            className="hidden"
                          />
                          {g}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Security & Additional Info */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {/* Security Section */}
              <div className="rounded-2xl bg-white p-8 shadow-xl ring-1 ring-gray-200/50">
                <div className="mb-6">
                  <h3 className="mb-2 flex items-center gap-2 text-lg font-semibold text-gray-900">
                    <Shield className="h-5 w-5 text-gray-800" />
                    Security Details
                  </h3>
                  <p className="text-sm text-gray-600">
                    Set up your secure password
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-800">
                      Password *
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Create a strong password"
                        className="w-full rounded-lg border border-gray-300 bg-gray-50 pl-10 pr-10 py-3 text-sm text-gray-900 placeholder-gray-500 focus:border-gray-800 focus:ring-2 focus:ring-gray-800/20 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    <div className="mt-3 space-y-2">
                      <div className="flex items-center gap-2">
                        <div className={`h-2 w-2 rounded-full ${formData.password.length >= 8 ? 'bg-green-500' : 'bg-gray-300'}`} />
                        <span className={`text-xs ${formData.password.length >= 8 ? 'text-green-600' : 'text-gray-500'}`}>
                          Minimum 8 characters
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`h-2 w-2 rounded-full ${/[A-Z]/.test(formData.password) && /[a-z]/.test(formData.password) ? 'bg-green-500' : 'bg-gray-300'}`} />
                        <span className={`text-xs ${/[A-Z]/.test(formData.password) && /[a-z]/.test(formData.password) ? 'text-green-600' : 'text-gray-500'}`}>
                          Upper & lowercase letters
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="rounded-2xl bg-white p-8 shadow-xl ring-1 ring-gray-200/50">
                <div className="mb-6">
                  <h3 className="mb-2 flex items-center gap-2 text-lg font-semibold text-gray-900">
                    <PenTool className="h-5 w-5 text-gray-800" />
                    Creative Information
                  </h3>
                  <p className="text-sm text-gray-600">
                    Tell us about your creative role and experience
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-800">
                      About You *
                    </label>
                    <textarea
                      rows={5}
                      name="about"
                      value={formData.about}
                      onChange={handleChange}
                      placeholder="Describe your creative role, content expertise, and areas of focus..."
                      className="w-full resize-none rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder-gray-500 focus:border-gray-800 focus:ring-2 focus:ring-gray-800/20 focus:outline-none"
                    />
                    <p className="mt-2 text-xs text-gray-500">
                      This helps us customize your content dashboard experience
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Section */}
            <div className="rounded-2xl bg-white p-8 shadow-xl ring-1 ring-gray-200/50">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="terms"
                    className="mt-1 h-4 w-4 rounded border-gray-300 text-gray-800 focus:ring-gray-800"
                  />
                  <label htmlFor="terms" className="text-sm text-gray-700">
                    I agree to the{" "}
                    <Link to="/terms" className="font-medium text-gray-800 hover:text-gray-900">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link to="/privacy" className="font-medium text-gray-800 hover:text-gray-900">
                      Privacy Policy
                    </Link>
                    . I understand that my account requires platform approval.
                  </label>
                </div>

                <div className="flex flex-col gap-3 lg:flex-row">
                  <Link
                    to={route.login}
                    className="rounded-lg border-2 border-gray-300 bg-white px-6 py-3 text-center text-sm font-semibold text-gray-700 transition-all hover:border-gray-400 hover:bg-gray-50"
                  >
                    Back to Login
                  </Link>
                  <button
                    type="submit"
                    onClick={handleSubmit}
                    disabled={loader}
                    className="flex-1 rounded-lg bg-gradient-to-r from-gray-800 to-gray-900 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:from-gray-900 hover:to-gray-950 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-gray-800 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {loader ? (
                      <ButtonLoader message="Creating Account..." />
                    ) : (
                      "Create Creator Account"
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 text-center">
                <p className="text-xs text-gray-500">
                  Account approval typically takes 1-2 business days
                </p>
              </div>
            </div>
          </div>

          {/* Mobile Footer */}
          <div className="mt-8 text-center text-xs text-gray-500 lg:hidden">
            <div className="mb-2 flex items-center justify-center gap-2">
              <Shield className="h-3 w-3 text-gray-500" />
              <p>© 2024 Ink & Influence Content Platform</p>
            </div>
            <p className="text-gray-500">Secure Registration Process</p>
          </div>
        </div>
      </div>
    </div>
  );
}