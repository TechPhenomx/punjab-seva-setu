import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // ✅ Added
import env from '@/config/env';
import { toast } from '@/components/ui/use-toast';

const CasteCertificateLoginScreen: React.FC = () => {
  const navigate = useNavigate(); // ✅ Added
  const [applicationNumber, setApplicationNumber] = useState<string>('');
  const [otp, setOtp] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [canResendOtp, setCanResendOtp] = useState<boolean>(false);
  const [resendCountdown, setResendCountdown] = useState<number>(30);
  const [showSnackbar, setShowSnackbar] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>('');
  const [snackbarColor, setSnackbarColor] = useState<string>('');

  const baseUrl = env.baseURL;
  const mobile = localStorage.getItem('mobile');

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (resendCountdown > 0 && !canResendOtp) {
      timer = setTimeout(() => {
        setResendCountdown(resendCountdown - 1);
      }, 1000);
    } else if (resendCountdown === 0) {
      setCanResendOtp(true);
    }
    return () => clearTimeout(timer);
  }, [resendCountdown, canResendOtp]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (showSnackbar) {
      timer = setTimeout(() => {
        setShowSnackbar(false);
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [showSnackbar]);

  const showSnackBar = (message: string, color: string): void => {
    setSnackbarMessage(message);
    setSnackbarColor(color);
    setShowSnackbar(true);
  };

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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-4">
      {/* Header */}
      <div className="absolute top-0 left-0 w-full overflow-hidden">
        <svg className="relative block w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-indigo-700"></path>
        </svg>
      </div>

      <div className="w-full max-w-md z-10">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl shadow-lg mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Caste Certificate Portal</h1>
          <p className="text-gray-600 mt-2">Verify your certificate application status</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-center">
            <h2 className="text-xl font-semibold text-white">Application Verification</h2>
            <p className="text-indigo-100 mt-1">Enter your application details to continue</p>
          </div>

          <div className="p-6">
            {/* Application Number */}
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-medium mb-2">Application Number</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                  </svg>
                </div>
                <input
                  type="text"
                  maxLength={12}
                  value={applicationNumber}
                  onChange={(e) => setApplicationNumber(e.target.value.replace(/\D/g, ''))}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                  placeholder="Enter 12-digit application number"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Found on your application receipt</p>
            </div>

            {!otpSent ? (
              <button
                onClick={sendOtp}
                disabled={isLoading || applicationNumber.length !== 12}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </>
                ) : "SEND VERIFICATION CODE"}
              </button>
            ) : (
              <>
                {/* OTP Input */}
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-medium mb-2">Verification Code</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                      placeholder="Enter 6-digit verification code"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Check your registered mobile number</p>
                </div>

                {/* Resend OTP */}
                <div className="text-right mb-6">
                  <button
                    onClick={canResendOtp ? sendOtp : undefined}
                    disabled={!canResendOtp}
                    className={`text-sm font-medium ${canResendOtp ? 'text-indigo-600 hover:text-indigo-800 hover:underline' : 'text-gray-400'}`}
                  >
                    {canResendOtp ? "Resend Code" : `Resend code in ${resendCountdown} seconds`}
                  </button>
                </div>

                {/* Verify Button */}
                <button
                  onClick={verifyOtp}
                  disabled={isLoading || otp.length !== 6}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Verifying...
                    </>
                  ) : "VERIFY & CONTINUE"}
                </button>
              </>
            )}
          </div>

          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
            <p className="text-xs text-gray-600 text-center">
              Need help? Contact support at <a href="mailto:support@castecertificate.gov" className="text-indigo-600 hover:underline">support@castecertificate.gov</a>
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            This portal is for verification of caste certificate applications submitted through 
            the Department of Social Justice and Empowerment.
          </p>
        </div>
      </div>

      {/* Snackbar */}
      {showSnackbar && (
        <div 
          className="fixed bottom-6 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-lg shadow-lg text-white font-medium max-w-md transition-all duration-300 flex items-center"
          style={{ backgroundColor: snackbarColor }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {snackbarMessage}
        </div>
      )}

      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg className="relative block w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
                className="fill-indigo-700 opacity-10"></path>
        </svg>
      </div>
    </div>
  );
};

export default CasteCertificateLoginScreen;
