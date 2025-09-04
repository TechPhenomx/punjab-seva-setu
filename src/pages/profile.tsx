import React, { useState, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/components/ui/use-toast';
import { 
  User, Phone, CreditCard, Settings, History, HelpCircle, Info, 
  Globe, Star, LogOut, Edit, Camera, ChevronRight, Languages 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProfileScreen = () => {
  const [username, setUsername] = useState('Rhino Kumar');
  const [phoneNumber, setPhoneNumber] = useState('+91 9876543210');
  const [aadhaarNumber, setAadhaarNumber] = useState('XXXX XXXX 7890');
  const [language, setLanguage] = useState('English');
  const [rating, setRating] = useState(0);
  const { toast } = useToast();
  const navigate = useNavigate();

  // 🔹 Refs for modals
  const editProfileRef = useRef<HTMLDialogElement>(null);
  const languageRef = useRef<HTMLDialogElement>(null);
  const ratingRef = useRef<HTMLDialogElement>(null);

  // 🔹 Logout function
  const handleLogout = () => {
    // Clear all auth data
    localStorage.setItem('isLoggedIn', 'false');
    localStorage.removeItem('token');
    localStorage.removeItem('userMobile');

    toast({
      title: "Logged Out",
      description: "You have been successfully logged out",
    });

    // Redirect to index page and clear history
    navigate("/", { replace: true });
  };

  const handleSaveProfile = () => {
    toast({
      title: "Profile Updated",
      description: "Your profile has been updated successfully",
    });
    editProfileRef.current?.close();
  };

  const handleRateUs = (newRating: number) => {
    setRating(newRating);
    toast({
      title: "Thank You!",
      description: "Thanks for your feedback",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-800 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-semibold">My Profile</h1>
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-white hover:bg-blue-600"
            onClick={() => navigate('/settings')}
          >
            <Settings className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <div className="container mx-auto p-4 max-w-2xl">
        {/* Profile Card */}
        <Card className="mb-6 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4 mb-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center border-4 border-white shadow-md">
                  <User className="h-12 w-12 text-blue-600" />
                </div>
                <Button 
                  variant="secondary" 
                  size="icon" 
                  className="absolute bottom-0 right-0 rounded-full h-8 w-8 bg-white border shadow-sm"
                  onClick={() => editProfileRef.current?.showModal()}
                >
                  <Camera className="h-4 w-4 text-blue-600" />
                </Button>
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-800">{username}</h2>
                <p className="text-gray-600 flex items-center">
                  <Phone className="h-4 w-4 mr-1" /> {phoneNumber}
                </p>
                <p className="text-gray-600 flex items-center">
                  <CreditCard className="h-4 w-4 mr-1" /> Aadhaar: {aadhaarNumber}
                </p>
              </div>
            </div>

            <Button 
              className="w-full bg-blue-600 hover:bg-blue-700"
              onClick={() => editProfileRef.current?.showModal()}
            >
              <Edit className="h-4 w-4 mr-2" /> Update Profile
            </Button>
          </CardContent>
        </Card>

        {/* Services Section */}
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Settings className="h-5 w-5 mr-2 text-blue-600" /> Services
        </h3>

        <Card className="mb-6 shadow-md">
          <CardContent className="p-0">
            <div className="divide-y divide-gray-100">
              <div className="p-4 flex items-center hover:bg-gray-50 cursor-pointer">
                <div className="bg-blue-100 p-2 rounded-lg mr-3">
                  <History className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800">Transaction History</h4>
                  <p className="text-sm text-gray-600">View your service transactions</p>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </div>

              <div className="p-4 flex items-center hover:bg-gray-50 cursor-pointer">
                <div className="bg-blue-100 p-2 rounded-lg mr-3">
                  <HelpCircle className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800">Parahit Guide</h4>
                  <p className="text-sm text-gray-600">How to use this application</p>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </div>

              <div className="p-4 flex items-center hover:bg-gray-50 cursor-pointer">
                <div className="bg-blue-100 p-2 rounded-lg mr-3">
                  <Info className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800">About Us</h4>
                  <p className="text-sm text-gray-600">Know about Parahit services</p>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Settings Section */}
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Settings className="h-5 w-5 mr-2 text-blue-600" /> Settings
        </h3>

        <Card className="mb-6 shadow-md">
          <CardContent className="p-0">
            <div className="divide-y divide-gray-100">
              <div 
                className="p-4 flex items-center hover:bg-gray-50 cursor-pointer"
                onClick={() => languageRef.current?.showModal()}
              >
                <div className="bg-blue-100 p-2 rounded-lg mr-3">
                  <Globe className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800">App Language</h4>
                </div>
                <span className="text-gray-600 mr-2">{language}</span>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </div>

              <div 
                className="p-4 flex items-center hover:bg-gray-50 cursor-pointer"
                onClick={() => ratingRef.current?.showModal()}
              >
                <div className="bg-blue-100 p-2 rounded-lg mr-3">
                  <Star className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800">Rate Us</h4>
                </div>
                <span className="text-gray-600 mr-2">
                  {rating > 0 ? '⭐'.repeat(rating) : 'Not rated'}
                </span>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Logout Button */}
        <Button 
          variant="destructive" 
          className="w-full mb-8 py-6 text-lg font-semibold"
          onClick={handleLogout}
        >
          <LogOut className="h-5 w-5 mr-2" /> LOGOUT
        </Button>

        {/* Footer */}
        <div className="bg-gray-100 rounded-lg p-6 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-white p-3 rounded-full shadow-sm">
              <div className="bg-blue-600 text-white rounded-full h-10 w-10 flex items-center justify-center font-bold">
                P
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-600">A Digital India Initiative</p>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <dialog ref={editProfileRef} className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg mb-6 text-blue-700">Update Profile</h3>
          
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center border-4 border-white shadow-md">
                <User className="h-12 w-12 text-blue-600" />
              </div>
              <Button 
                variant="secondary" 
                size="icon" 
                className="absolute bottom-0 right-0 rounded-full h-8 w-8 bg-white border shadow-sm"
              >
                <Camera className="h-4 w-4 text-blue-600" />
              </Button>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <Label htmlFor="username" className="text-gray-700">Full Name</Label>
              <Input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="phone" className="text-gray-700">Mobile Number</Label>
              <Input
                id="phone"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="aadhaar" className="text-gray-700">Aadhaar Number</Label>
              <Input
                id="aadhaar"
                value={aadhaarNumber}
                onChange={(e) => setAadhaarNumber(e.target.value)}
                className="mt-1"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <Button 
              variant="outline" 
              className="flex-1" 
              onClick={() => editProfileRef.current?.close()}
            >
              Cancel
            </Button>
            <Button 
              className="flex-1 bg-blue-600 hover:bg-blue-700" 
              onClick={handleSaveProfile}
            >
              Save
            </Button>
          </div>
        </div>
      </dialog>

      {/* Language Modal */}
      <dialog ref={languageRef} className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg mb-6 text-blue-700">Select Language</h3>
          
          <RadioGroup value={language} onValueChange={setLanguage} className="space-y-3">
            <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
              <RadioGroupItem value="English" id="english" />
              <Label htmlFor="english" className="flex-1 cursor-pointer">English</Label>
              <Languages className="h-5 w-5 text-gray-400" />
            </div>
            
            <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
              <RadioGroupItem value="Hindi" id="hindi" />
              <Label htmlFor="hindi" className="flex-1 cursor-pointer">हिंदी</Label>
              <Languages className="h-5 w-5 text-gray-400" />
            </div>
          </RadioGroup>

          <div className="modal-action">
            <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => languageRef.current?.close()}>
              Close
            </Button>
          </div>
        </div>
      </dialog>

      {/* Rating Modal */}
      <dialog ref={ratingRef} className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg mb-2 text-blue-700">Rate Your Experience</h3>
          <p className="text-gray-600 mb-6">How satisfied are you with our services?</p>
          
          <div className="flex justify-center mb-6 text-4xl">
            {rating === 0 && '😶'}
            {rating === 1 && '😞'}
            {rating === 2 && '😐'}
            {rating === 3 && '🙂'}
            {rating === 4 && '😊'}
            {rating === 5 && '😍'}
          </div>
          
          <div className="flex justify-center space-x-2 mb-6">
            {[1, 2, 3, 4, 5].map((star) => (
              <Button
                key={star}
                variant={rating >= star ? "default" : "outline"}
                size="icon"
                className={`h-10 w-10 rounded-full ${rating >= star ? 'bg-amber-500 hover:bg-amber-600' : ''}`}
                onClick={() => handleRateUs(star)}
              >
                <Star className="h-5 w-5 fill-current" />
              </Button>
            ))}
          </div>
          
          <div className="modal-action">
            <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => ratingRef.current?.close()}>
              Close
            </Button>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default ProfileScreen;
