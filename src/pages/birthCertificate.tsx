import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  CalendarIcon,
  ClockIcon,
  UserIcon,
  MapPinIcon,
  HomeIcon,
  ListOrderedIcon,
  LanguagesIcon,
  HelpCircleIcon,
  BabyIcon,
  FileTextIcon,
} from 'lucide-react';
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/use-toast";

const CertificateForm = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isHindi, setIsHindi] = useState(false);
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState("");
  const [amPm, setAmPm] = useState("AM");
  const [isLoading, setIsLoading] = useState(false);

  const localizedValues = {
    en: {
      title: 'Birth Certificate Registration',
      formTitle: 'Birth Registration Form',
      subtitle: 'Please provide accurate information for certificate processing',
      childDetails: 'Child Details',
      childName: "Child's Full Name",
      dob: 'Date of Birth',
      tob: 'Time of Birth',
      placeOfBirth: 'Place of Birth',
      parentDetails: 'Parent Details',
      motherName: "Mother's Name",
      fatherName: "Father's Name",
      address: 'Residential Address',
      fullAddress: 'Full Address',
      submit: 'SUBMIT',
      reset: 'RESET',
      help: 'Need help? Contact support at birth-cert-help@gov.in',
      selectDate: 'Select date',
      am: 'AM',
      pm: 'PM',
      success: 'Form submitted successfully!',
      error: 'Error: Unable to connect to server.',
      formSteps: ['Child Details', 'Parent Details', 'Address'],
    },
    hi: {
      title: 'जन्म प्रमाण पंजीकरण',
      formTitle: 'जन्म पंजीकरण फॉर्म',
      subtitle: 'कृपया प्रमाण पत्र प्रसंस्करण के लिए सटीक जानकारी प्रदान करें',
      childDetails: 'बच्चे का विवरण',
      childName: "बच्चे का पूरा नाम",
      dob: 'जन्म तारीख',
      tob: 'जन्म का समय',
      placeOfBirth: 'जन्म स्थान',
      parentDetails: 'माता-पिता का विवरण',
      motherName: "माता का नाम",
      fatherName: "पिता का नाम",
      address: 'निवास का पता',
      fullAddress: 'पूरा पता',
      submit: 'सबमिट करें',
      reset: 'रीसेट',
      help: 'मदद चाहिए? समर्थन से संपर्क करें birth-cert-help@gov.in',
      selectDate: 'तारीख चुनें',
      am: 'सुबह',
      pm: 'शाम',
      success: 'फॉर्म सफलतापूर्वक जमा हो गया!',
      error: 'त्रुटि: सर्वर से कनेक्ट नहीं हो पा रहा',
      formSteps: ['बच्चे का विवरण', 'माता-पिता का विवरण', 'पता'],
    },
  };

  const strings = isHindi ? localizedValues.hi : localizedValues.en;

  const [formData, setFormData] = useState({
    name: "",
    dateOfBirth: "",
    timeOfBirth: "",
    placeOfBirth: "",
    motherName: "",
    fatherName: "",
    address: "",
  });

  const [currentStep, setCurrentStep] = useState(0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleLanguage = () => setIsHindi(prev => !prev);

  const resetForm = () => {
    setFormData({
      name: "",
      dateOfBirth: "",
      timeOfBirth: "",
      placeOfBirth: "",
      motherName: "",
      fatherName: "",
      address: "",
    });
    setDate(undefined);
    setTime("");
    setAmPm("AM");
    setCurrentStep(0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const user_id = localStorage.getItem("user_id");
      console.log(user_id, "<<<user_id")
      if (!user_id) throw new Error("User not logged in");

      const payload = {
        user_id: user_id,
        name: formData.name,
        date_of_birth: formData.dateOfBirth,
        time_of_birth: formData.timeOfBirth,
        place_of_birth: formData.placeOfBirth,
        mother_name: formData.motherName,
        father_name: formData.fatherName,
        address: formData.address,
      };

      const response = await fetch("http://localhost:3000/api/birth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Failed to submit form");

      toast({ title: "Success", description: strings.success });
      resetForm();
      setTimeout(() => navigate("/"), 1000);

    } catch (error: any) {
      toast({ title: "Error", description: error.message || strings.error, variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const nextStep = () => currentStep < 2 && setCurrentStep(currentStep + 1);
  const prevStep = () => currentStep > 0 && setCurrentStep(currentStep - 1);

  useEffect(() => {
    if (date) {
      setFormData(prev => ({ ...prev, dateOfBirth: format(date, "yyyy-MM-dd") }));
    }
  }, [date]);

  useEffect(() => {
    if (time) {
      setFormData(prev => ({ ...prev, timeOfBirth: `${time} ${amPm}` }));
    }
  }, [time, amPm]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-4 px-6 shadow-lg">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
              <BabyIcon className="h-6 w-6" />
            </div>
            <h1 className="text-xl font-bold">{strings.title}</h1>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={toggleLanguage}
            className="text-white border-white/30 hover:bg-white/10 hover:text-white"
          >
            <LanguagesIcon className="h-4 w-4 mr-2" />
            {isHindi ? 'English' : 'हिंदी'}
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Hero */}
        <div className="text-center mb-8">
          <div className="bg-gradient-to-br from-blue-100 to-indigo-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 w-16 h-16 rounded-full flex items-center justify-center">
              <FileTextIcon className="h-8 w-8 text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">{strings.formTitle}</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">{strings.subtitle}</p>
        </div>

        {/* Progress Steps */}
        <div className="max-w-3xl mx-auto mb-8">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -translate-y-1/2 -z-10"></div>
            <div
              className="absolute top-1/2 left-0 h-1 bg-blue-600 -translate-y-1/2 -z-10 transition-all duration-300"
              style={{ width: `${(currentStep / 2) * 100}%` }}
            ></div>
            {strings.formSteps.map((step, index) => (
              <div key={index} className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 
                  ${currentStep >= index
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-white border-gray-300 text-gray-400'} transition-colors duration-300`}
                >
                  {index + 1}
                </div>
                <span className={`text-sm mt-2 ${currentStep >= index ? 'text-blue-600 font-medium' : 'text-gray-500'}`}>
                  {step}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <Card className="max-w-3xl mx-auto shadow-xl border-0 rounded-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 py-4 px-6 text-white">
            <CardTitle className="text-xl flex items-center">
              <ListOrderedIcon className="h-5 w-5 mr-2" />
              {currentStep === 0 ? strings.childDetails : currentStep === 1 ? strings.parentDetails : strings.address}
            </CardTitle>
          </div>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Step 1: Child Details */}
              {currentStep === 0 && (
                <div className="space-y-6">
                  {/* Child Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-gray-700 font-medium flex items-center">
                      {strings.childName}<span className="text-red-500 ml-1">*</span>
                    </Label>
                    <div className="relative">
                      <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <Input id="name" name="name" value={formData.name} onChange={handleChange}
                        className="pl-10 border-gray-300 focus:border-blue-500" required />
                    </div>
                  </div>

                  {/* DOB & TOB */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="dob" className="text-gray-700 font-medium flex items-center">
                        {strings.dob}<span className="text-red-500 ml-1">*</span>
                      </Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline"
                            className={cn("w-full justify-start text-left font-normal border-gray-300 hover:bg-gray-50",
                              !date && "text-muted-foreground")}>
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date ? format(date, "PPP") : <span>{strings.selectDate}</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar mode="single" selected={date} onSelect={setDate} initialFocus
                            disabled={(d) => d > new Date() || d < new Date("1900-01-01")} />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="time" className="text-gray-700 font-medium">{strings.tob}</Label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <ClockIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                          <Input id="time" type="time" value={time} onChange={(e) => setTime(e.target.value)}
                            className="pl-10 border-gray-300 focus:border-blue-500" />
                        </div>
                        <Select value={amPm} onValueChange={setAmPm}>
                          <SelectTrigger className="w-20 border-gray-300 focus:border-blue-500">
                            <SelectValue placeholder="AM" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="AM">{strings.am}</SelectItem>
                            <SelectItem value="PM">{strings.pm}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Place of Birth */}
                  <div className="space-y-2">
                    <Label htmlFor="placeOfBirth" className="text-gray-700 font-medium flex items-center">
                      {strings.placeOfBirth}<span className="text-red-500 ml-1">*</span>
                    </Label>
                    <div className="relative">
                      <MapPinIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <Input id="placeOfBirth" name="placeOfBirth" value={formData.placeOfBirth}
                        onChange={handleChange} className="pl-10 border-gray-300 focus:border-blue-500" required />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Parent Details */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="motherName" className="text-gray-700 font-medium flex items-center">
                      {strings.motherName}<span className="text-red-500 ml-1">*</span>
                    </Label>
                    <Input id="motherName" name="motherName" value={formData.motherName}
                      onChange={handleChange} className="border-gray-300 focus:border-blue-500" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fatherName" className="text-gray-700 font-medium flex items-center">
                      {strings.fatherName}<span className="text-red-500 ml-1">*</span>
                    </Label>
                    <Input id="fatherName" name="fatherName" value={formData.fatherName}
                      onChange={handleChange} className="border-gray-300 focus:border-blue-500" required />
                  </div>
                </div>
              )}

              {/* Step 3: Address */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="address" className="text-gray-700 font-medium flex items-center">
                      {strings.fullAddress}<span className="text-red-500 ml-1">*</span>
                    </Label>
                    <div className="relative">
                      <HomeIcon className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                      <textarea id="address" name="address" value={formData.address}
                        onChange={handleTextareaChange}
                        className="flex w-full rounded-md border border-gray-300 bg-background px-3 py-2 text-sm 
                          pl-10 pt-2 min-h-24 resize-none focus-visible:outline-none focus-visible:ring-2 
                          focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                        required />
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between pt-4">
                {currentStep > 0
                  ? <Button type="button" variant="outline" onClick={prevStep} disabled={isLoading}
                    className="border-gray-300 text-gray-700 hover:bg-gray-100">Previous</Button>
                  : <div></div>}
                {currentStep < 2
                  ? <Button type="button" onClick={nextStep} disabled={isLoading}
                    className="bg-blue-600 hover:bg-blue-700 text-white">Next</Button>
                  : <div className="flex gap-4">
                    <Button type="button" variant="outline" onClick={resetForm} disabled={isLoading}
                      className="border-gray-300 text-gray-700 hover:bg-gray-100">{strings.reset}</Button>
                    <Button type="submit" disabled={isLoading}
                      className="bg-blue-600 hover:bg-blue-700 text-white">{isLoading ? 'Submitting...' : strings.submit}</Button>
                  </div>}
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Help Section */}
        <div className="max-w-3xl mx-auto mt-6 text-center">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center justify-center text-blue-700">
            <HelpCircleIcon className="h-5 w-5 mr-2" />
            <p className="text-sm">{strings.help}</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CertificateForm;
