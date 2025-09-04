import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/components/ui/use-toast';
import { Eye, EyeOff, Phone, Lock, ArrowRight, UserPlus, Shield, Mail } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import env from '@/config/env';

const Login = () => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [mpin, setMpin] = useState('');
  const [isMpinVisible, setIsMpinVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingDemo, setIsLoadingDemo] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (mobileNumber.length !== 10) {
      toast({
        title: "Invalid Mobile Number",
        description: "Please enter a valid 10-digit mobile number",
        variant: "destructive",
      });
      return;
    }

    if (mpin.length !== 4) {
      toast({
        title: "Invalid MPIN",
        description: "MPIN must be 4 digits",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      // await new Promise(resolve => setTimeout(resolve, 1500));

      // In a real app, you would make an API call here
      const baseUrl = env.baseURL;
      const response = await fetch(`${baseUrl}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile: mobileNumber, mpin: mpin }),
      });

      // For demo purposes, we'll simulate a successful login
      // localStorage.setItem('authToken', 'demo-token-' + Date.now());
      // localStorage.setItem('userMobile', mobileNumber);
      // localStorage.setItem('isLoggedIn', 'true');

      const data = await response.json();

      if (data.token) {

        localStorage.setItem('token', data.token); // store API token
        localStorage.setItem('user_id', data.user['user_id']);
        localStorage.setItem('mobile', data.user['mobile']);

      }
      localStorage.setItem('isLoggedIn', 'true'); // flag user as logged in

      navigate('/', { replace: true });

      toast({
        title: "Login Successful",
        description: "Welcome to Parahit Services",
      });

      navigate('/');
    } catch (error) {
      toast({
        title: "Login Failed",
        description: "Invalid mobile number or MPIN",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setIsLoadingDemo(true);

    // Auto-fill demo credentials
    setMobileNumber('9876543210');
    setMpin('1234');

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Store authentication data
    localStorage.setItem('authToken', 'demo-token-' + Date.now());
    localStorage.setItem('userMobile', '9876543210');
    localStorage.setItem('isLoggedIn', 'true');

    toast({
      title: "Demo Login Successful",
      description: "Welcome to Parahit Services",
    });

    navigate('/');

    setIsLoadingDemo(false);
  };

  const handleLoginWithOTP = () => {
    navigate('/login-with-otp');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-md">
        {/* App Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="p-4 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
              <Shield className="h-8 w-8" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Parahit Login</h1>
          <p className="text-gray-600 mt-2">Access your government services account</p>
        </div>

        {/* Demo Login Button */}
        <div className="mb-6">
          <Button
            onClick={handleDemoLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 mb-4"
            disabled={isLoadingDemo}
          >
            {isLoadingDemo ? "Logging in..." : "Quick Demo Login (9876543210)"}
          </Button>
          <p className="text-center text-sm text-gray-500">
            Use this button for quick access to all services
          </p>
        </div>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-2 text-gray-500">Or sign in manually</span>
          </div>
        </div>

        {/* Login Form */}
        <Card className="shadow-lg border-0">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-2xl font-semibold text-center">Welcome Back</CardTitle>
            <CardDescription className="text-center">
              Enter your credentials to access your account
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              {/* Mobile Number Field */}
              <div className="space-y-2">
                <Label htmlFor="mobile">Mobile Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    id="mobile"
                    type="tel"
                    maxLength={10}
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                    className="pl-10"
                    placeholder="Enter 10-digit mobile number"
                    required
                  />
                </div>
                <div className="flex justify-between">
                  <p className="text-xs text-gray-500">Must be 10 digits</p>
                  <p className="text-xs text-gray-500">{mobileNumber.length}/10</p>
                </div>
              </div>

              {/* MPIN Field */}
              <div className="space-y-2">
                <Label htmlFor="mpin">MPIN</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    id="mpin"
                    type={isMpinVisible ? "text" : "password"}
                    maxLength={4}
                    value={mpin}
                    onChange={(e) => setMpin(e.target.value.replace(/\D/g, ''))}
                    className="pl-10 pr-10"
                    placeholder="Enter 4-digit MPIN"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setIsMpinVisible(!isMpinVisible)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {isMpinVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <div className="flex justify-between">
                  <p className="text-xs text-gray-500">Must be 4 digits</p>
                  <p className="text-xs text-gray-500">{mpin.length}/4</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remember"
                    checked={rememberMe}
                    onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                  />
                  <Label htmlFor="remember" className="text-sm">Remember me</Label>
                </div>
                <Link to="/forgot-mpin" className="text-sm text-blue-600 hover:underline">
                  Forgot MPIN?
                </Link>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign In"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>

            <div className="mt-4">
              <Button
                variant="outline"
                onClick={handleLoginWithOTP}
                className="w-full"
              >
                Login with OTP
              </Button>
            </div>

            <div className="mt-6 text-center text-sm">
              <span className="text-gray-600">New to Parahit? </span>
              <Link to="/register" className="text-blue-600 font-medium hover:underline">
                Register here
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Help Text */}
        <div className="mt-6 text-center text-xs text-gray-500">
          <p>Having trouble? Contact support at <span className="text-blue-600">1800-XXX-XXXX</span></p>
        </div>
      </div>
    </div>
  );
};

export default Login;