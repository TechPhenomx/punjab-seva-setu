import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, ShieldCheck, Lock, Hash, ArrowLeft, Mail, Clock } from "lucide-react";
import env from "@/config/env";
import { toast } from "@/hooks/use-toast";

const IncomeCertificateLogin = () => {
  const navigate = useNavigate();

  const [applicationNumber, setApplicationNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [canResendOtp, setCanResendOtp] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(30);
  const [snackbar, setSnackbar] = useState({ show: false, message: "", type: "" });

  const baseUrl = env.baseURL;
  const mobile = localStorage.getItem('mobile');

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (!canResendOtp && otpSent) {
      timer = setInterval(() => {
        setResendCountdown((prev) => {
          if (prev === 1) {
            clearInterval(timer);
            setCanResendOtp(true);
            return 30;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [otpSent, canResendOtp]);

  useEffect(() => {
    if (snackbar.show) {
      const timer = setTimeout(() => {
        setSnackbar({ show: false, message: "", type: "" });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [snackbar]);

  const showSnackbar = (message: string, type: string) => {
    setSnackbar({ show: true, message, type });
  };

  const isFormValid = applicationNumber.length === 12;
  const isOtpValid = otp.length === 6;

  const sendOtp = async () => {
    if (!mobile || mobile.length !== 10) {
      toast({ title: "Invalid Mobile Number", description: "Please enter a valid 10-digit mobile number", variant: "destructive" });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${baseUrl}/api/otp/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile_number: mobile })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send OTP");
      }

      setOtpSent(true);
      setCanResendOtp(false);
      setResendCountdown(30);
      toast({ title: "OTP Sent", description: "Verification code has been sent to your mobile" });

    } catch (error: any) {
      toast({ title: "Failed to Send OTP", description: error.message || "Please try again later", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const resendOtp = async () => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 1500));
    setIsLoading(false);
    setCanResendOtp(false);
    setResendCountdown(30);
    showSnackbar("New OTP sent!", "info");
  };
  const verifyOtp = async () => {
    if (otp.length !== 6) {
      toast({ title: "Invalid OTP", description: "Please enter a valid 6-digit OTP", variant: "destructive" });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${baseUrl}/api/otp/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile_number: mobile, otp })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "OTP verification failed");
      }

      // Save token and login status
      if (data.token) localStorage.setItem('token', data.token);
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userMobile', mobile || '');

      toast({ title: "OTP Verified", description: "Login successful! Redirecting..." });

      // Navigate to dashboard
      navigate('/', { replace: true });

    } catch (error: any) {
      toast({ title: "Verification Failed", description: error.message || "The OTP you entered is incorrect", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 via-emerald-50 to-cyan-50 p-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full overflow-hidden">
        <svg className="relative block w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-teal-600 opacity-20"
          ></path>
        </svg>
      </div>

      <div className="absolute bottom-0 right-0 w-full overflow-hidden rotate-180">
        <svg className="relative block w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-teal-600 opacity-20"
          ></path>
        </svg>
      </div>

      <Card className="w-full max-w-md backdrop-blur-sm bg-white/95 shadow-2xl border border-teal-100 rounded-2xl overflow-hidden z-10">
        <CardHeader className="text-center pb-4 bg-gradient-to-r from-teal-600 to-emerald-600 text-white">
          <div className="flex justify-center mb-4">
            <div className="p-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 shadow-lg">
              <ShieldCheck className="h-8 w-8" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold">Income Certificate Portal</CardTitle>
          <p className="text-sm text-white/90 mt-1">Verify your certificate application status</p>
        </CardHeader>

        <CardContent className="pt-6">
          {/* Application Number */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Application Number</label>
            <div className="relative">
              <Hash className="absolute left-3 top-3 h-5 w-5 text-teal-600" />
              <Input
                type="text"
                maxLength={12}
                value={applicationNumber}
                onChange={(e) => setApplicationNumber(e.target.value.replace(/\D/g, ""))}
                className="pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200"
                placeholder="Enter 12-digit application number"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Found on your application receipt</p>
          </div>

          {/* Send OTP Button */}
          {!otpSent && (
            <Button
              onClick={sendOtp}
              disabled={!isFormValid || isLoading}
              className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin h-5 w-5 mr-2" />
                  Processing...
                </>
              ) : (
                "SEND VERIFICATION CODE"
              )}
            </Button>
          )}

          {/* OTP Section */}
          {otpSent && (
            <div className="mt-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Verification Code</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-teal-600" />
                  <Input
                    type="text"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                    className="pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200"
                    placeholder="Enter 6-digit verification code"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Check your registered mobile number</p>
              </div>

              {/* Resend OTP */}
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>Expires in: {resendCountdown}s</span>
                </div>
                <Button
                  variant="link"
                  className="text-sm text-teal-600 hover:text-teal-800 p-0 h-auto font-medium"
                  disabled={!canResendOtp}
                  onClick={resendOtp}
                >
                  {canResendOtp ? "Resend Code" : "Resend"}
                </Button>
              </div>

              {/* Verify OTP */}
              <Button
                onClick={verifyOtp}
                disabled={!isOtpValid || isLoading}
                className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin h-5 w-5 mr-2" />
                    Verifying...
                  </>
                ) : (
                  "VERIFY & CONTINUE"
                )}
              </Button>
            </div>
          )}
        </CardContent>

        <CardFooter className="bg-gray-50 border-t border-gray-200 py-4">
          <p className="text-xs text-gray-600 text-center w-full">
            Need help? Contact support at{" "}
            <a href="mailto:support@incomecertificate.gov" className="text-teal-600 hover:underline font-medium">
              support@incomecertificate.gov
            </a>
          </p>
        </CardFooter>
      </Card>

      {/* Back Button */}
      <Button
        variant="outline"
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 rounded-full bg-white/80 backdrop-blur-sm border-gray-300 shadow-sm"
      >
        <ArrowLeft className="h-4 w-4 mr-1" /> Back
      </Button>

      {/* Snackbar Notification */}
      {snackbar.show && (
        <div
          className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-lg shadow-lg text-white font-medium max-w-md transition-all duration-300 flex items-center ${snackbar.type === "success" ? "bg-teal-600" : "bg-blue-500"
            }`}
        >
          {snackbar.type === "success" ? <ShieldCheck className="h-5 w-5 mr-2" /> : <Mail className="h-5 w-5 mr-2" />}
          {snackbar.message}
        </div>
      )}
    </div>
  );
};

export default IncomeCertificateLogin;
