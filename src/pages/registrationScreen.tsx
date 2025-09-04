import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { Phone, Lock, Eye, EyeOff, MapPin, ArrowLeft, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import env from '@/config/env';

const RegistrationScreen = () => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [mpin, setMpin] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [isMpinVisible, setIsMpinVisible] = useState(false);
  const [isAgreed, setIsAgreed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const districts = [
    'Amritsar', 'Barnala', 'Bathinda', 'Faridkot', 'Fatehgarh Sahib', 'Fazilka', 'Ferozepur', 'Gurdaspur', 'Hoshiarpur',
    'Jalandhar', 'Kapurthala', 'Ludhiana', 'Malerkotla', 'Mansa', 'Moga', 'Mohali (SAS Nagar)', 'Muktsar', 'Pathankot',
    'Patiala', 'Rupnagar', 'Sangrur', 'Shahid Bhagat Singh Nagar (Nawanshahr)', 'Tarn Taran'
  ];

  const handleRegistration = async (e: React.FormEvent) => {
    e.preventDefault();

    if (mobileNumber.length !== 10) {
      toast({ title: "Invalid Mobile Number", description: "Please enter a valid 10-digit mobile number", variant: "destructive" });
      return;
    }
    if (mpin.length !== 4) {
      toast({ title: "Invalid MPIN", description: "MPIN must be 4 digits", variant: "destructive" });
      return;
    }
    if (!selectedDistrict) {
      toast({ title: "District Required", description: "Please select your district", variant: "destructive" });
      return;
    }
    if (!isAgreed) {
      toast({ title: "Terms Not Accepted", description: "Please agree to the terms and conditions", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    try {
      const baseUrl = env.baseURL;
      const response = await fetch(`${baseUrl}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mobile: mobileNumber,
          mpin: mpin,
          district: selectedDistrict
        })
      });


      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      // ✅ Save token or login status in localStorage
      if (data.token) {
        localStorage.setItem('token', data.token); // store API token
      }
      localStorage.setItem('isLoggedIn', 'true'); // flag user as logged in

      toast({
        title: "Registration Successful",
        description: "Your account has been created successfully"
      });

      // Navigate to index/dashboard and replace history so user can't go back
      navigate('/', { replace: true });

    } catch (error: any) {
      console.log(error, "<<<error");
      toast({
        title: "Registration Failed",
        description: error.message || "An error occurred during registration",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }


  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4 relative overflow-hidden">
      {/* Background SVGs */}
      <div className="absolute top-0 left-0 w-full overflow-hidden">
        <svg className="relative block w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-blue-600 opacity-20"></path>
        </svg>
      </div>
      <div className="absolute bottom-0 right-0 w-full overflow-hidden rotate-180">
        <svg className="relative block w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-blue-600 opacity-20"></path>
        </svg>
      </div>

      <div className="w-full max-w-md z-10">
        {/* App Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-2xl shadow-lg p-5 mb-1">
          <div className="flex items-center justify-center space-x-3">
            <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
              <UserPlus className="h-7 w-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold">Create Account</h1>
          </div>
          <p className="text-center text-white/90 mt-2 text-sm">Join Parahit services today</p>
        </div>

        {/* Registration Form */}
        <Card className="shadow-xl border-0 rounded-2xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white pb-4">
            <CardTitle className="text-center">Registration</CardTitle>
            <CardDescription className="text-center text-white/90">Let's start by verifying your mobile number</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={handleRegistration} className="space-y-4">
              {/* Mobile Number Field */}
              <div className="space-y-2">
                <Label htmlFor="mobile" className="text-gray-700">Mobile Number</Label>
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
                <Label htmlFor="mpin" className="text-gray-700">MPIN</Label>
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

              {/* District Selection */}
              <div className="space-y-2">
                <Label htmlFor="district" className="text-gray-700">District</Label>
                <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
                  <SelectTrigger className="w-full">
                    <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                    <SelectValue placeholder="Select your district" />
                  </SelectTrigger>
                  <SelectContent>
                    {districts.map((district) => (
                      <SelectItem key={district} value={district}>{district}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Terms and Conditions */}
              <div className="flex items-center space-x-2 pt-2">
                <Checkbox id="terms" checked={isAgreed} onCheckedChange={(checked) => setIsAgreed(checked as boolean)} />
                <Label htmlFor="terms" className="text-sm text-gray-700">
                  I agree to the{' '}
                  <a href="#" className="text-blue-600 hover:underline">terms and conditions</a>
                </Label>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                disabled={isLoading}
              >
                {isLoading ? "Creating Account..." : "Create Account"}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm">
              <span className="text-gray-600">Already have an account? </span>
              <button onClick={() => navigate('/login')} className="text-blue-600 font-medium hover:underline">Sign in here</button>
            </div>
          </CardContent>
        </Card>

        {/* Help Text */}
        <div className="mt-6 text-center text-xs text-gray-500">
          <p>Having trouble? Contact support at <span className="text-blue-600">1800-XXX-XXXX</span></p>
        </div>
      </div>

      {/* Back Button */}
      <Button
        variant="outline"
        className="absolute top-4 left-4 rounded-full bg-white/80 backdrop-blur-sm border-gray-300 shadow-sm"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft className="h-4 w-4 mr-1" /> Back
      </Button>
    </div>
  );
};

export default RegistrationScreen;
