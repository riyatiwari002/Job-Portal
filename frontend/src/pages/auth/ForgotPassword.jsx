import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, KeyRound, Briefcase, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import { forgotPassword, verifyOTP, resetPassword } from "../../services/authService";
import Input from "../../components/Input";
import Button from "../../components/Button";

const STEPS = { EMAIL: 1, OTP: 2, RESET: 3, DONE: 4 };

export default function ForgotPassword() {
  const [step, setStep] = useState(STEPS.EMAIL);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await forgotPassword({ email });
      toast.success("OTP sent to your email!");
      setStep(STEPS.OTP);
    } catch (err) {
      toast.error(err.response?.data?.msg || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await verifyOTP({ email, otp });
      toast.success("OTP verified!");
      setStep(STEPS.RESET);
    } catch (err) {
      toast.error(err.response?.data?.msg || "Invalid or expired OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    if (password !== confirm) return toast.error("Passwords don't match");
    setLoading(true);
    try {
      await resetPassword({ email, otp, password });
      toast.success("Password reset successful!");
      setStep(STEPS.DONE);
    } catch (err) {
      toast.error(err.response?.data?.msg || "Reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-indigo-50 to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-2xl shadow-lg shadow-indigo-200 mb-4">
            <Briefcase size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Reset Password</h1>
          <p className="text-gray-500 text-sm mt-1">
            {step === STEPS.EMAIL && "Enter your email to receive an OTP"}
            {step === STEPS.OTP && "Enter the 6-digit OTP sent to your email"}
            {step === STEPS.RESET && "Set your new password"}
            {step === STEPS.DONE && "All done!"}
          </p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-2 mb-6">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`h-1.5 rounded-full transition-all duration-300 ${
              step >= s ? "bg-indigo-600 w-10" : "bg-gray-200 w-6"
            }`} />
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl shadow-gray-100 border border-gray-100 p-8">
          {/* Step 1 — Email */}
          {step === STEPS.EMAIL && (
            <form onSubmit={handleSendOTP}>
              <Input label="Email address" type="email" placeholder="you@example.com"
                icon={Mail} value={email} onChange={(e) => setEmail(e.target.value)} required />
              <Button type="submit" disabled={loading} className="w-full mt-2 py-2.5">
                {loading ? "Sending OTP..." : "Send OTP"}
              </Button>
            </form>
          )}

          {/* Step 2 — OTP */}
          {step === STEPS.OTP && (
            <form onSubmit={handleVerifyOTP}>
              <p className="text-sm text-gray-500 mb-4">OTP sent to <span className="font-medium text-gray-800">{email}</span></p>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Enter OTP</label>
                <input
                  type="text"
                  maxLength={6}
                  placeholder="• • • • • •"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  className="w-full text-center text-2xl font-bold tracking-[0.5em] px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
                  required
                />
              </div>
              <Button type="submit" disabled={loading || otp.length < 6} className="w-full py-2.5">
                {loading ? "Verifying..." : "Verify OTP"}
              </Button>
              <button type="button" onClick={() => { setStep(STEPS.EMAIL); setOtp(""); }}
                className="w-full mt-3 text-sm text-gray-500 hover:text-indigo-600 flex items-center justify-center gap-1">
                <ArrowLeft size={14} /> Change email
              </button>
            </form>
          )}

          {/* Step 3 — New Password */}
          {step === STEPS.RESET && (
            <form onSubmit={handleReset}>
              <Input label="New Password" type="password" placeholder="Min 6 characters"
                icon={Lock} value={password} onChange={(e) => setPassword(e.target.value)} required />
              <Input label="Confirm Password" type="password" placeholder="Repeat password"
                icon={KeyRound} value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
              <Button type="submit" disabled={loading} className="w-full mt-2 py-2.5">
                {loading ? "Resetting..." : "Reset Password"}
              </Button>
            </form>
          )}

          {/* Step 4 — Done */}
          {step === STEPS.DONE && (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">✓</span>
              </div>
              <p className="text-gray-700 font-medium mb-1">Password updated!</p>
              <p className="text-gray-500 text-sm mb-6">You can now login with your new password.</p>
              <Link to="/login">
                <Button className="w-full py-2.5">Go to Login</Button>
              </Link>
            </div>
          )}

          {step !== STEPS.DONE && (
            <p className="text-center text-sm text-gray-500 mt-6">
              Remember it?{" "}
              <Link to="/login" className="text-indigo-600 font-medium hover:underline">Sign in</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
