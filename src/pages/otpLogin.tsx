import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { Phone, Lock, ArrowLeft, Shield, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import env from '@/config/env';

const LoginWithOTP: React.FC = () => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const [canResend, setCanResend] = useState(true);
  const { toast } = useToast();
  const navigate = useNavigate();

  const baseUrl = env.baseURL;

  // Redirect if already logged in
  useEffect(() => {
    if (localStorage.getItem('isLoggedIn') === 'true') {
      navigate('/dashboard', { replace: true });
    }
  }, [navigate]);

  const handleSendOTP = async () => {
    if (mobileNumber.length !== 10) {
      toast({ title: "Invalid Mobile Number", description: "Please enter a valid 10-digit mobile number", variant: "destructive" });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${baseUrl}/api/otp/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile_number: mobileNumber })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send OTP");
      }

      setOtpSent(true);
      startCountdown();
      toast({ title: "OTP Sent", description: "Verification code has been sent to your mobile" });

    } catch (error: any) {
      toast({ title: "Failed to Send OTP", description: error.message || "Please try again later", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (otp.length !== 6) {
      toast({ title: "Invalid OTP", description: "Please enter a valid 6-digit OTP", variant: "destructive" });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${baseUrl}/api/otp/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile_number: mobileNumber, otp })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "OTP verification failed");
      }

      // Save token and login status
      if (data.token) localStorage.setItem('token', data.token);
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userMobile', mobileNumber);

      toast({ title: "OTP Verified", description: "Login successful! Redirecting..." });

      // Navigate to dashboard and replace history
      navigate('/dashboard', { replace: true });

    } catch (error: any) {
      toast({ title: "Verification Failed", description: error.message || "The OTP you entered is incorrect", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const startCountdown = () => {
    setCanResend(false);
    setCountdown(30);

    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev === 1) {
          clearInterval(timer);
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleResendOTP = () => {
    if (canResend) handleSendOTP();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4 relative overflow-hidden">
      {/* Background elements omitted for brevity */}

      <div className="w-full max-w-md z-10">
        {/* Header omitted for brevity */}

        <Card className="shadow-xl border-0 rounded-2xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white pb-4">
            <CardTitle className="text-center">OTP Verification</CardTitle>
            <CardDescription className="text-center text-white/90">
              {otpSent ? 'Enter the OTP sent to your mobile' : 'Enter your mobile number to receive OTP'}
            </CardDescription>
          </CardHeader>

          <CardContent className="p-6">
            {!otpSent ? (
              <>
                <Label htmlFor="mobile" className="text-gray-700">Mobile Number</Label>
                <div className="relative mb-5">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input id="mobile" type="tel" maxLength={10} value={mobileNumber}
                         onChange={e => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                         className="pl-10" placeholder="Enter 10-digit mobile number" required />
                </div>
                <Button onClick={handleSendOTP} disabled={isLoading || mobileNumber.length !== 10}
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                  {isLoading ? "Sending..." : "Send OTP"} <ArrowRight className="ml-2 h-4 w-4"/>
                </Button>
              </>
            ) : (
              <>
                <Label htmlFor="otp" className="text-gray-700">Verification Code</Label>
                <div className="relative mb-5">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input id="otp" type="text" maxLength={6} value={otp}
                         onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                         className="pl-10 text-center text-lg font-semibold tracking-wide"
                         placeholder="Enter 6-digit code" required />
                </div>

                <div className="flex items-center justify-between mb-5 text-sm">
                  <p className="text-gray-600">Sent to: {mobileNumber}</p>
                  <button onClick={handleResendOTP} disabled={!canResend}
                          className={`text-blue-600 hover:text-blue-800 ${!canResend ? 'opacity-50 cursor-not-allowed' : ''}`}>
                    {canResend ? 'Resend OTP' : `Resend in ${countdown}s`}
                  </button>
                </div>

                <Button onClick={handleVerifyOTP} disabled={isLoading || otp.length !== 6}
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                  {isLoading ? "Verifying..." : "Verify OTP"} <ArrowRight className="ml-2 h-4 w-4"/>
                </Button>

                <div className="text-center mt-4">
                  <button onClick={() => setOtpSent(false)}
                          className="text-blue-600 hover:text-blue-800 text-sm">Change mobile number</button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Back button removed to prevent going back */}
    </div>
  );
};

export default LoginWithOTP;
