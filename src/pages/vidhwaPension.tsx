import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Phone, Lock, Shield, RotateCcw, ArrowLeft, Heart, Mail, Clock } from 'lucide-react';

const VidhwaPensionYojanaScreen = () => {
  const navigate = useNavigate();

  const [registrationId, setRegistrationId] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [selectedScheme, setSelectedScheme] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [canSendOtp, setCanSendOtp] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(30);
  const [canResendOtp, setCanResendOtp] = useState(false);
  const [snackbar, setSnackbar] = useState({ show: false, message: '', type: '' });

  const schemes = ['Widow Pension Scheme', 'Senior Citizen Pension', 'Disability Pension'];

  useEffect(() => {
    setCanSendOtp(mobileNumber.length === 10);
  }, [mobileNumber]);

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

  const isFormValid =
    registrationId.length === 12 &&
    mobileNumber.length === 10 &&
    otp.length === 6 &&
    selectedScheme !== '';

  const handleSendOtp = () => {
    setOtpSent(true);
    setCanResendOtp(false);
    setResendCountdown(30);
    showSnackbar('OTP sent successfully!', 'success');
  };

  const handleResendOtp = () => {
    setCanResendOtp(false);
    setResendCountdown(30);
    showSnackbar('New OTP sent!', 'info');
  };

  const handleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      showSnackbar('Login Successful!', 'success');
    }, 2000);
  };

  const resetForm = () => {
    setRegistrationId('');
    setMobileNumber('');
    setOtp('');
    setSelectedScheme('');
    setOtpSent(false);
    setCanSendOtp(false);
    setCanResendOtp(false);
    showSnackbar('Form has been reset', 'info');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full overflow-hidden">
        <svg className="relative block w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-indigo-600 opacity-20"
          ></path>
        </svg>
      </div>

      <div className="absolute bottom-0 right-0 w-full overflow-hidden rotate-180">
        <svg className="relative block w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-indigo-600 opacity-20"
          ></path>
        </svg>
      </div>

      <div className="w-full max-w-md z-10">
        {/* App Header */}
        <div className="bg-gradient-to-r from-indigo-700 to-purple-700 text-white rounded-t-2xl shadow-lg p-5 mb-1">
          <div className="flex items-center justify-center space-x-3">
            <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
              <Heart className="h-7 w-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold">Vidhwa Pension Yojana</h1>
          </div>
          <p className="text-center text-white/90 mt-2 text-sm">Support for those who need it most</p>
        </div>

        <Card className="shadow-xl border-0 rounded-2xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white pb-4">
            <CardTitle className="text-center">Application Login</CardTitle>
            <p className="text-sm text-white/90 text-center">Enter your details to access your pension account</p>
          </CardHeader>

          <CardContent className="p-6">
            {/* Scheme Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Pension Scheme</label>
              <Select value={selectedScheme} onValueChange={setSelectedScheme}>
                <SelectTrigger className="w-full py-3">
                  <SelectValue placeholder="Choose a pension scheme" />
                </SelectTrigger>
                <SelectContent>
                  {schemes.map((scheme) => (
                    <SelectItem key={scheme} value={scheme}>
                      {scheme}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Registration ID */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-700 mb-2">Registration ID</label>
              <div className="relative">
                <Shield className="absolute left-3 top-3 h-5 w-5 text-indigo-600" />
                <Input
                  type="text"
                  maxLength={12}
                  value={registrationId}
                  onChange={(e) => setRegistrationId(e.target.value.replace(/\D/g, ''))}
                  className="pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                  placeholder="Enter 12-digit ID"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Must be 12 digits</p>
            </div>

            {/* Mobile Number */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-700 mb-2">Registered Mobile Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 h-5 w-5 text-indigo-600" />
                <Input
                  type="text"
                  maxLength={10}
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                  className="pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                  placeholder="Enter 10-digit number"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Must be 10 digits</p>
            </div>

            {/* OTP Button */}
            {canSendOtp && !otpSent && (
              <Button
                onClick={handleSendOtp}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-200 mb-5"
              >
                SEND OTP
              </Button>
            )}

            {/* OTP Field */}
            {otpSent && (
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">Verification Code</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-indigo-600" />
                  <Input
                    type="text"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    className="pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                    placeholder="Enter 6-digit OTP"
                  />
                </div>
                <div className="flex justify-between items-center mt-2">
                  <p className="text-xs text-gray-500">Must be 6 digits</p>
                  <div className="flex items-center text-xs text-gray-500">
                    <Clock className="h-3 w-3 mr-1" />
                    <span>Expires in: {resendCountdown}s</span>
                  </div>
                </div>

                {/* Resend OTP */}
                <div className="text-right mt-3">
                  <Button
                    variant="link"
                    className="text-sm text-indigo-600 hover:text-indigo-800 p-0 h-auto font-medium"
                    disabled={!canResendOtp}
                    onClick={handleResendOtp}
                  >
                    {canResendOtp ? 'Resend Code' : 'Resend'}
                  </Button>
                </div>
              </div>
            )}

            {/* Login Button */}
            <Button
              onClick={handleLogin}
              disabled={!isFormValid || isLoading}
              className="w-full bg-gradient-to-r from-indigo-700 to-purple-700 hover:from-indigo-800 hover:to-purple-800 text-white py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin h-5 w-5 mr-2" />
                  Processing...
                </>
              ) : (
                'LOGIN TO ACCOUNT'
              )}
            </Button>

            {/* Reset Button */}
            <div className="text-center mt-4">
              <Button
                variant="outline"
                onClick={resetForm}
                className="text-indigo-600 border-indigo-300 hover:bg-indigo-50"
              >
                <RotateCcw className="h-4 w-4 mr-1" />
                RESET FORM
              </Button>
            </div>
          </CardContent>

          <CardFooter className="bg-gray-50 border-t border-gray-200 py-4">
            <p className="text-xs text-gray-600 text-center w-full">
              Need assistance? Contact our support team at{' '}
              <a
                href="mailto:support@pensionportal.gov"
                className="text-indigo-600 hover:underline font-medium"
              >
                support@pensionportal.gov
              </a>
            </p>
          </CardFooter>
        </Card>

        {/* Info Section */}
        <div className="mt-6 text-center text-sm text-gray-600 bg-white/70 backdrop-blur-sm p-4 rounded-lg border border-gray-200">
          <p className="font-medium">Pension Helpline: 1800-XXX-XXXX</p>
          <p className="mt-1">Available Monday to Saturday, 9 AM to 6 PM</p>
        </div>
      </div>

      {/* ✅ Fixed Back Button */}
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
          className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-lg shadow-lg text-white font-medium max-w-md transition-all duration-300 flex items-center ${
            snackbar.type === 'success' ? 'bg-green-600' : 'bg-blue-500'
          }`}
        >
          {snackbar.type === 'success' ? (
            <Shield className="h-5 w-5 mr-2" />
          ) : (
            <Mail className="h-5 w-5 mr-2" />
          )}
          {snackbar.message}
        </div>
      )}
    </div>
  );
};

export default VidhwaPensionYojanaScreen;
    