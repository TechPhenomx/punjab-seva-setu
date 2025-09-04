import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, User, Lock, Phone, ArrowLeft, Sprout } from 'lucide-react';

const PMKisanScreen = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [selectedActivity, setSelectedActivity] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [mobileNumber, setMobileNumber] = useState('');

  const navigate = useNavigate();

  const activities = ['Social Audit - Kisan Bhagidari', 'Normal'];

  const isFormValid =
    username.length > 0 &&
    password.length > 0 &&
    selectedActivity !== '';

  const handleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // success logic yaha add karna
    }, 2000);
  };

  const handleRecoverPassword = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // success logic yaha add karna
      setShowForgotPassword(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 via-emerald-50 to-green-50 p-4 relative overflow-hidden">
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

      <div className="w-full max-w-md z-10">
        {/* App Header */}
        <div className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-t-2xl shadow-lg p-5 mb-1">
          <div className="flex items-center justify-center space-x-3">
            <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
              <Sprout className="h-7 w-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold">PM Kisan Portal</h1>
          </div>
          <p className="text-center text-white/90 mt-2 text-sm">
            Farmer Welfare Initiative
          </p>
        </div>

        {!showForgotPassword ? (
          <Card className="shadow-xl border-0 rounded-2xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white pb-4">
              <CardTitle className="text-center">Farmer Login</CardTitle>
              <p className="text-sm text-white/90 text-center">
                Access your PM Kisan account
              </p>
            </CardHeader>

            <CardContent className="p-6">
              {/* Activity Selection */}
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Activity
                </label>
                <Select value={selectedActivity} onValueChange={setSelectedActivity}>
                  <SelectTrigger className="w-full py-3">
                    <SelectValue placeholder="Choose activity type" />
                  </SelectTrigger>
                  <SelectContent>
                    {activities.map((activity) => (
                      <SelectItem key={activity} value={activity}>
                        {activity}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Username Field */}
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  User ID
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-5 w-5 text-teal-600" />
                  <Input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200"
                    placeholder="Enter your user ID"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-teal-600" />
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200"
                    placeholder="Enter your password"
                  />
                </div>
              </div>

              {/* Login Button */}
              <Button
                onClick={handleLogin}
                disabled={!isFormValid || isLoading}
                className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin h-5 w-5 mr-2" />
                    Logging in...
                  </>
                ) : (
                  'LOG IN'
                )}
              </Button>

              {/* Forgot Password Button */}
              <div className="text-center mt-4">
                <Button
                  variant="link"
                  onClick={() => setShowForgotPassword(true)}
                  className="text-teal-600 hover:text-teal-800"
                >
                  Forgot Password?
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="shadow-xl border-0 rounded-2xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white pb-4">
              <CardTitle className="text-center">Password Recovery</CardTitle>
              <p className="text-sm text-white/90 text-center">
                Recover your PM Kisan account
              </p>
            </CardHeader>

            <CardContent className="p-6">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-teal-100 rounded-full">
                  <Phone className="h-8 w-8 text-teal-600" />
                </div>
              </div>

              <p className="text-sm text-gray-600 text-center mb-5">
                Enter your registered mobile number to receive recovery instructions
              </p>

              {/* Mobile Number Field */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mobile Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-5 w-5 text-teal-600" />
                  <Input
                    type="text"
                    maxLength={10}
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                    className="pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200"
                    placeholder="Enter 10-digit mobile number"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Must be 10 digits</p>
              </div>

              {/* Recover Button */}
              <Button
                onClick={handleRecoverPassword}
                disabled={mobileNumber.length !== 10 || isLoading}
                className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin h-5 w-5 mr-2" />
                    Processing...
                  </>
                ) : (
                  'RECOVER PASSWORD'
                )}
              </Button>

              {/* Back to Login Button */}
              <div className="text-center mt-4">
                <Button
                  variant="link"
                  onClick={() => setShowForgotPassword(false)}
                  className="text-teal-600 hover:text-teal-800"
                >
                  Back to Login
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Info Section */}
        <div className="mt-6 text-center text-sm text-gray-600 bg-white/70 backdrop-blur-sm p-4 rounded-lg border border-gray-200">
          <p className="font-medium">PM Kisan Helpline: 1800-XXX-XXXX</p>
          <p className="mt-1">Available Monday to Saturday, 9 AM to 6 PM</p>
        </div>
      </div>

      {/* Back Button */}
      <Button
        variant="outline"
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 rounded-full bg-white/80 backdrop-blur-sm border-gray-300 shadow-sm"
      >
        <ArrowLeft className="h-4 w-4 mr-1" /> Back
      </Button>
    </div>
  );
};

export default PMKisanScreen;
