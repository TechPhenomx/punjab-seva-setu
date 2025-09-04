import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import { 
  Users,
  Shield,
  CheckCircle,
  Clock,
  MapPin,
  Languages,
  Search,
  Mic 
} from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/punjab-hero.jpg";
import { useToast } from "@/components/ui/use-toast";

// Mock data for services
const servicesData = {
  certificates: [
    { id: 1, title: "Birth Certificate", icon: "📝", color: "bg-green-100 text-green-600" },
    { id: 2, title: "Income Certificate", icon: "💰", color: "bg-green-100 text-green-600" },
    { id: 3, title: "Character Certificate", icon: "👤", color: "bg-orange-100 text-orange-600" },
    { id: 4, title: "Caste Certificate", icon: "🏠", color: "bg-orange-100 text-orange-600" },
    { id: 5, title: "Other Certificate", icon: "📄", color: "bg-blue-100 text-blue-600" },
  ],
  pension: [
    { id: 1, title: "Current Holding", icon: "💼", color: "bg-blue-100 text-blue-600" },
    { id: 2, title: "Vidhwa Pension", icon: "📘", color: "bg-blue-100 text-blue-600" },
    { id: 3, title: "Viklang Pension", icon: "📘", color: "bg-red-100 text-red-600" },
    { id: 4, title: "PM Yojana", icon: "🛡️", color: "bg-blue-100 text-blue-600" }
  ],
  farmer: [
    { id: 1, title: "PM-KISAN", icon: "📝", color: "bg-deep-orange-100 text-deep-orange-600" },
    { id: 2, title: "Kisan Credit Card", icon: "💳", color: "bg-teal-100 text-teal-600" },
    { id: 3, title: "Fasal Bima Yojana", icon: "🌾", color: "bg-pink-100 text-pink-600" },
    { id: 4, title: "RKVY", icon: "❓", color: "bg-purple-100 text-purple-600" }
  ],
  student: [
    { id: 1, title: "College List", icon: "🎓", color: "bg-blue-100 text-blue-600" },
    { id: 2, title: "Results", icon: "🎓", color: "bg-purple-100 text-purple-600" },
    { id: 3, title: "Employment", icon: "💼", color: "bg-green-100 text-green-600" },
    { id: 4, title: "Programs & Skills", icon: "🎓", color: "bg-light-green-100 text-light-green-600" }
  ],
  utility: [
    { id: 1, title: "View Ration Card", icon: "💳", color: "bg-purple-100 text-purple-600" },
    { id: 2, title: "Apply Ration Card", icon: "📝", color: "bg-blue-100 text-blue-600" },
    { id: 3, title: "Ration Transaction", icon: "🔄", color: "bg-orange-100 text-orange-600" },
    { id: 4, title: "Nearby Ration Shop", icon: "🏪", color: "bg-green-100 text-green-600" },
    { id: 5, title: "LPG Gas", icon: "🔥", color: "bg-purple-100 text-purple-600" }
  ]
};

const Service = () => {
  const [selectedLocation, setSelectedLocation] = useState("Delhi");
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();
  let isSearch=false
  function isSearchtrue() {
    if (isSearch){
      isSearch=false;
    }
    else{
      isSearch
    }
  }
  const filteredServices = (services: any[]) => {
    if (!searchQuery) return services;
    return services.filter(service => 
      service.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const ServiceCard = ({ service }: { service: any }) => (
    <Card className="p-4 cursor-default transition-all duration-200">
      <CardContent className="flex flex-col items-center p-0">
        <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl mb-3 ${service.color}`}>
          {service.icon}
        </div>
        <p className="text-sm font-medium text-center text-gray-700">{service.title}</p>
      </CardContent>
    </Card>
  );

  const startListening = () => {
  const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  if (!SpeechRecognition) {
    alert("Your browser does not support Speech Recognition. Please use Chrome or Edge.");
    return;
  }

  const recognition = new SpeechRecognition();
 
  recognition.lang = "en-US"; // set language (can change to "hi-IN" for Hindi)
  recognition.interimResults = false;

  recognition.onresult = (event: any) => {
    const transcript = event.results[0][0].transcript;
      console.log("🎤 Voice input:", transcript);
    setSearchQuery(transcript);
  };

  recognition.start();
};

  const ServiceSection = ({ title, services }: { title: string; services: any[] }) => (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-gray-800 mb-4">{title}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredServices(services).slice(0, 4).map(service => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );

  const stats = [
    { number: "500K+", label: "Citizens Served", icon: Users },
    { number: "50+", label: "Digital Services", icon: Shield },
    { number: "99.8%", label: "Success Rate", icon: CheckCircle },
    { number: "24/7", label: "Service Availability", icon: Clock }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Search Bar */}
 
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${heroImage})` }}>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-secondary/80"></div>
        </div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Punjab ONE
            
            <span className="block text-3xl md:text-4xl font-normal mt-2 opacity-90">Digital Services Portal</span>
          </h1>
           <div className="container mx-auto px-4 py-4">
  <div className="relative max-w-2xl mx-auto flex items-center border border-gray-300 rounded-lg overflow-hidden">
    {/* Search icon */}
    <Search className="ml-3 text-gray-400 h-4 w-4" />

    {/* Input field */}
    <input
      type="text"
      placeholder="Search services..."
      className="w-full px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900 placeholder-gray-400"
value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
    />

    {/* Mic button */}
    <button
      type="button"
      className="p-2 text-gray-500 hover:text-blue-600"
      onClick={startListening}
    >
      <Mic className="h-5 w-5" />
    </button>
  </div>
</div>
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-2xl mx-auto animate-fade-in">
            Access all government services online. Fast, secure, and available 24/7 for Punjab citizens.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6">Explore Services</Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary" asChild>
              <Link to="/login" style={{ color: "#f55a00" }}>Citizen Login</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-fade-in">
                <div className="flex justify-center mb-4">
                  <div className="p-4 rounded-full bg-primary/10">
                    <stat.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location and Language Selector */}
      <div className="container mx-auto px-4 py-4 flex justify-end space-x-4">
        <Button variant="outline" size="sm" className="flex items-center"
          onClick={() => {
            setSelectedLocation(selectedLocation === "Delhi" ? "Uttar Pradesh" : "Delhi");
            toast({ title: "Location Changed", description: `Location set to ${selectedLocation === "Delhi" ? "Uttar Pradesh" : "Delhi"}` });
          }}
        >
          <MapPin className="h-4 w-4 mr-1" /> {selectedLocation}
        </Button>
        <Button variant="outline" size="sm" className="flex items-center"
          onClick={() => {
            setSelectedLanguage(selectedLanguage === "English" ? "Hindi" : "English");
            toast({ title: "Language Changed", description: `Language set to ${selectedLanguage === "English" ? "Hindi" : "English"}` });
          }}
        >
          <Languages className="h-4 w-4 mr-1" /> {selectedLanguage}
        </Button>
      </div>




      {/* Services Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Government Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Access essential government services online. No queues, no hassle - just efficient digital solutions.
            </p>
          </div>

{searchQuery ? (
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Search Results for "{searchQuery}"
              </h2>

              {(() => {
                // Step 1: Log the original data
                console.log('🔹 Raw servicesData:', servicesData);
                console.log('🔹 Search Query:', searchQuery);

                // Step 2: Extract all arrays and flatten them into one array
                const flattenedData = Object.values(servicesData).flat();
                console.log('🔹 Flattened Services Array:', flattenedData);

                // Step 3: Filter services by search query (case insensitive)
                const filteredData = flattenedData.filter(service =>
                  service.title?.toLowerCase().includes(searchQuery.toLowerCase())
                );
                console.log('🔹 Filtered Services:', filteredData);

                // Step 4: Limit results to the first 4
                const finalData = filteredData.slice(0, 4);
                console.log('🔹 Final Services (First 4):', finalData);

                // Step 5: Render results
                return (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {finalData.length > 0 ? (
                      finalData.map(service => (
                        <ServiceCard key={service.id} service={service} />
                      ))
                    ) : (
                      <p className="text-gray-600">No results found.</p>
                    )}
                  </div>
                );
              })()}
            </div>
          ) : (
            <>
              <ServiceSection title="Certificates" services={servicesData.certificates} />
              <ServiceSection title="Pension" services={servicesData.pension} />
              <ServiceSection title="Farmer Services" services={servicesData.farmer} />
              <ServiceSection title="Student Services" services={servicesData.student} />
              <ServiceSection title="Utility Services" services={servicesData.utility} />
            </>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-accent text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Shield className="h-8 w-8" />
                <div>
                  <h3 className="font-bold">Punjab Government</h3>
                  <p className="text-sm opacity-90">Digital Services</p>
                </div>
              </div>
              <p className="text-sm opacity-90">Empowering citizens with digital governance solutions.</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="opacity-90 hover:opacity-100 transition-opacity">All Services</a></li>
                <li><a href="#" className="opacity-90 hover:opacity-100 transition-opacity">Track Application</a></li>
                <li><a href="#" className="opacity-90 hover:opacity-100 transition-opacity">Help & Support</a></li>
                <li><a href="#" className="opacity-90 hover:opacity-100 transition-opacity">Feedback</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="opacity-90 hover:opacity-100 transition-opacity">Certificates</a></li>
                <li><a href="#" className="opacity-90 hover:opacity-100 transition-opacity">Licenses</a></li>
                <li><a href="#" className="opacity-90 hover:opacity-100 transition-opacity">Permits</a></li>
                <li><a href="#" className="opacity-90 hover:opacity-100 transition-opacity">Applications</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm opacity-90">
                <li>Help: 1800-XXX-XXXX</li>
                <li>Email: support@punjab.gov.in</li>
                <li>Hours: 24/7 Online Support</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm opacity-90">
            <p>&copy; 2024 Government of Punjab. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Service;
