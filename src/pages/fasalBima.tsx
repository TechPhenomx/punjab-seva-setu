import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, Phone, Lock, ArrowLeft, Sprout, Shield, Key } from 'lucide-react';

const FasalBimaLoginScreen = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [canResendOtp, setCanResendOtp] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(30);
  const [showForgotId, setShowForgotId] = useState(false);
  const [snackbar, setSnackbar] = useState({ show: false, message: '', type: '' });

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
        setSnackbar({ show: false, message: '', type: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [snackbar]);

  const showSnackbar = (message: string, type: string) => {
    setSnackbar({ show: true, message, type });
  };

  const isPhoneValid = phoneNumber.length === 10;
  const isOtpValid = otp.length === 6;

  const handleSendOtp = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setOtpSent(true);
      setCanResendOtp(false);
      setResendCountdown(30);
      showSnackbar(`OTP sent to ${phoneNumber}`, 'success');
    }, 1500);
  };

  const handleResendOtp = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setCanResendOtp(false);
      setResendCountdown(30);
      showSnackbar('New OTP sent successfully', 'success');
    }, 1500);
  };

  const handleVerifyOtp = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      showSnackbar('OTP Verified Successfully!', 'success');
    }, 1500);
  };

  if (showForgotId) {
    return <ForgotFasalBimaIdScreen onBack={() => setShowForgotId(false)} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 p-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full overflow-hidden">
        <svg className="relative block w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
                className="fill-green-600 opacity-20"></path>
        </svg>
      </div>

      <div className="absolute bottom-0 right-0 w-full overflow-hidden rotate-180">
        <svg className="relative block w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
                className="fill-green-600 opacity-20"></path>
        </svg>
      </div>

      <div className="w-full max-w-md z-10">
        {/* App Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-t-2xl shadow-lg p-5 mb-1">
          <div className="flex items-center justify-center space-x-3">
            <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
              <Sprout className="h-7 w-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold">Fasal Bima Yojana</h1>
          </div>
          <p className="text-center text-white/90 mt-2 text-sm">
            Secure access to your crop insurance
          </p>
        </div>

        <Card className="shadow-xl border-0 rounded-2xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-green-500 to-emerald-500 text-white pb-4">
            <CardTitle className="text-center">Login to Portal</CardTitle>
            <p className="text-sm text-white/90 text-center">
              Enter your details to access your account
            </p>
          </CardHeader>
          
          <CardContent className="p-6">
            {/* Phone Number Field */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mobile Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 h-5 w-5 text-green-600" />
                <Input
                  type="text"
                  maxLength={10}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                  className="pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200"
                  placeholder="Enter 10-digit mobile number"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Must be 10 digits</p>
            </div>

            {/* Send OTP Button */}
            {!otpSent && (
              <Button
                onClick={handleSendOtp}
                disabled={!isPhoneValid || isLoading}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mb-5"
              >
                SEND OTP
              </Button>
            )}

            {/* OTP Field */}
            {otpSent && (
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Verification Code
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-green-600" />
                  <Input
                    type="text"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    className="pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200"
                    placeholder="Enter 6-digit verification code"
                  />
                </div>
                <div className="flex justify-between items-center mt-2">
                  <p className="text-xs text-gray-500">Must be 6 digits</p>
                  <div className="flex items-center text-xs text-gray-500">
                    <span>Expires in: {resendCountdown}s</span>
                  </div>
                </div>
                
                {/* Resend OTP */}
                <div className="text-right mt-3">
                  <Button
                    variant="link"
                    className="text-sm text-green-600 hover:text-green-800 p-0 h-auto font-medium"
                    disabled={!canResendOtp}
                    onClick={handleResendOtp}
                  >
                    {canResendOtp ? "Resend Code" : "Resend"}
                  </Button>
                </div>
              </div>
            )}

            {/* Verify Button */}
            {otpSent && (
              <Button
                onClick={handleVerifyOtp}
                disabled={!isOtpValid || isLoading}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin h-5 w-5 mr-2" />
                    Verifying...
                  </>
                ) : (
                  'VERIFY OTP'
                )}
              </Button>
            )}

            {/* Forgot ID Button */}
            <div className="text-center mt-4">
              <Button
                variant="link"
                onClick={() => setShowForgotId(true)}
                className="text-green-600 hover:text-green-800"
              >
                Forgot your ID?
              </Button>
            </div>
          </CardContent>
          
          <CardFooter className="bg-gray-50 border-t border-gray-200 py-4">
            <p className="text-xs text-gray-600 text-center w-full">
              Need assistance? Contact our support team at <a href="mailto:support@fasalbima.gov" className="text-green-600 hover:underline font-medium">support@fasalbima.gov</a>
            </p>
          </CardFooter>
        </Card>

        {/* Info Section */}
        <div className="mt-6 text-center text-sm text-gray-600 bg-white/70 backdrop-blur-sm p-4 rounded-lg border border-gray-200">
          <p className="font-medium">Fasal Bima Helpline: 1800-XXX-XXXX</p>
          <p className="mt-1">Available Monday to Saturday, 9 AM to 6 PM</p>
        </div>
      </div>

      {/* Back Button */}
      <Button variant="outline" className="absolute top-4 left-4 rounded-full bg-white/80 backdrop-blur-sm border-gray-300 shadow-sm">
        <ArrowLeft className="h-4 w-4 mr-1" /> Back
      </Button>

      {/* Snackbar Notification */}
      {snackbar.show && (
        <div className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-lg shadow-lg text-white font-medium max-w-md transition-all duration-300 flex items-center ${
          snackbar.type === "success" ? "bg-green-600" : "bg-red-500"
        }`}>
          {snackbar.type === "success" ? (
            <Shield className="h-5 w-5 mr-2" />
          ) : (
            <Key className="h-5 w-5 mr-2" />
          )}
          {snackbar.message}
        </div>
      )}
    </div>
  );
};

const ForgotFasalBimaIdScreen = ({ onBack }: { onBack: () => void }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [snackbar, setSnackbar] = useState({ show: false, message: '', type: '' });

  useEffect(() => {
    if (snackbar.show) {
      const timer = setTimeout(() => {
        setSnackbar({ show: false, message: '', type: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [snackbar]);

  const showSnackbar = (message: string, type: string) => {
    setSnackbar({ show: true, message, type });
  };

  const isPhoneValid = phoneNumber.length === 10;
  const isOtpValid = otp.length === 6;

  const handleSendOtp = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setOtpSent(true);
      showSnackbar('OTP sent for ID recovery', 'success');
    }, 1500);
  };

  const handleVerifyOtp = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      showSnackbar('OTP Verified! Your ID has been sent to your mobile.', 'success');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 p-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full overflow-hidden">
        <svg className="relative block w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
                className="fill-green-600 opacity-20"></path>
        </svg>
      </div>

      <div className="absolute bottom-0 right-0 w-full overflow-hidden rotate-180">
        <svg className="relative block w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
                className="fill-green-600 opacity-20"></path>
        </svg>
      </div>

      <div className="w-full max-w-md z-10">
        {/* App Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-t-2xl shadow-lg p-5 mb-1">
          <div className="flex items-center justify-center space-x-3">
            <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
              <Key className="h-7 w-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold">Recover Fasal Bima ID</h1>
          </div>
          <p className="text-center text-white/90 mt-2 text-sm">
            Retrieve your account credentials
          </p>
        </div>

        <Card className="shadow-xl border-0 rounded-2xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-green-500 to-emerald-500 text-white pb-4">
            <CardTitle className="text-center">ID Recovery</CardTitle>
            <p className="text-sm text-white/90 text-center">
              Enter your registered mobile number
            </p>
          </CardHeader>
          
          <CardContent className="p-6">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-green-100 rounded-full">
                <Phone className="h-8 w-8 text-green-600" />
              </div>
            </div>

            <p className="text-sm text-gray-600 text-center mb-5">
              Enter your registered mobile number to receive your ID
            </p>

            {/* Phone Number Field */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mobile Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 h-5 w-5 text-green-600" />
                <Input
                  type="text"
                  maxLength={10}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                  className="pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200"
                  placeholder="Enter 10-digit mobile number"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Must be 10 digits</p>
            </div>

            {/* OTP Field */}
            {otpSent && (
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Verification Code
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-green-600" />
                  <Input
                    type="text"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    className="pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200"
                    placeholder="Enter 6-digit verification code"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Must be 6 digits</p>
              </div>
            )}

            {/* Send/Verify Button */}
            <Button
              onClick={otpSent ? handleVerifyOtp : handleSendOtp}
              disabled={(otpSent ? !isOtpValid : !isPhoneValid) || isLoading}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin h-5 w-5 mr-2" />
                  {otpSent ? 'Verifying...' : 'Sending...'}
                </>
              ) : (
                otpSent ? 'VERIFY OTP' : 'SEND OTP'
              )}
            </Button>

            {/* Back to Login Button */}
            <div className="text-center mt-4">
              <Button
                variant="link"
                onClick={onBack}
                className="text-green-600 hover:text-green-800"
              >
                Back to Login
              </Button>
            </div>
          </CardContent>
          
          <CardFooter className="bg-gray-50 border-t border-gray-200 py-4">
            <p className="text-xs text-gray-600 text-center w-full">
              An OTP will be sent to verify your identity
            </p>
          </CardFooter>
        </Card>
      </div>

      {/* Back Button */}
      <Button variant="outline" className="absolute top-4 left-4 rounded-full bg-white/80 backdrop-blur-sm border-gray-300 shadow-sm" onClick={onBack}>
        <ArrowLeft className="h-4 w-4 mr-1" /> Back
      </Button>

      {/* Snackbar Notification */}
      {snackbar.show && (
        <div className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-lg shadow-lg text-white font-medium max-w-md transition-all duration-300 flex items-center ${
          snackbar.type === "success" ? "bg-green-600" : "bg-red-500"
        }`}>
          {snackbar.type === "success" ? (
            <Shield className="h-5 w-5 mr-2" />
          ) : (
            <Key className="h-5 w-5 mr-2" />
          )}
          {snackbar.message}
        </div>
      )}
    </div>
  );
};

export default FasalBimaLoginScreen;