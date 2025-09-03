import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import ServiceCard from "@/components/ServiceCard";
import { 
  FileText, 
  Home, 
  Car, 
  GraduationCap, 
  Heart, 
  Building, 
  Users, 
  Shield,
  Search,
  Filter,
  Briefcase,
  CreditCard,
  MapPin,
  Phone,
  Mail,
  Calendar
} from "lucide-react";
import { useState } from "react";

const Services = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const allServices = [
    {
      title: "Birth Certificate",
      description: "Apply for official birth certificate online with digital verification and instant processing",
      icon: FileText,
      category: "Civil"
    },
    {
      title: "Death Certificate", 
      description: "Get official death certificate for legal and administrative purposes",
      icon: FileText,
      category: "Civil"
    },
    {
      title: "Marriage Certificate",
      description: "Register marriage and get official marriage certificate online",
      icon: FileText,
      category: "Civil"
    },
    {
      title: "Property Registration",
      description: "Register your property documents and get digital certificates with legal validity",
      icon: Home,
      category: "Property"
    },
    {
      title: "Property Mutation",
      description: "Transfer property ownership and update land records online",
      icon: MapPin,
      category: "Property"
    },
    {
      title: "Driving License",
      description: "Apply for new driving license or renew existing license with road test booking",
      icon: Car,
      category: "Transport"
    },
    {
      title: "Vehicle Registration",
      description: "Register new vehicle and get RC certificate digitally",
      icon: Car,
      category: "Transport"
    },
    {
      title: "Education Certificate",
      description: "Get verified education certificates and transcripts from Punjab Education Board",
      icon: GraduationCap,
      category: "Education"
    },
    {
      title: "Scholarship Application",
      description: "Apply for government scholarships and educational financial assistance",
      icon: GraduationCap,
      category: "Education"
    },
    {
      title: "Health Card",
      description: "Apply for government health insurance and medical benefits under state schemes",
      icon: Heart,
      category: "Health"
    },
    {
      title: "Medical Certificate",
      description: "Get medical fitness certificates for employment and other purposes",
      icon: Heart,
      category: "Health"
    },
    {
      title: "Business License",
      description: "Register new business and get required permits and NOCs online",
      icon: Building,
      category: "Business"
    },
    {
      title: "Trade License",
      description: "Apply for trade license and commercial establishment permits",
      icon: Briefcase,
      category: "Business"
    },
    {
      title: "Income Certificate",
      description: "Get official income certificate for various government applications",
      icon: CreditCard,
      category: "Revenue"
    },
    {
      title: "Caste Certificate",
      description: "Apply for caste certificate for reservation and government benefits",
      icon: Users,
      category: "Revenue"
    },
    {
      title: "Police Verification",
      description: "Get police verification certificate for passport and employment",
      icon: Shield,
      category: "Police"
    },
    {
      title: "Passport Services",
      description: "Apply for passport verification and police clearance certificate",
      icon: Shield,
      category: "Police"
    },
    {
      title: "Pension Services",
      description: "Apply for government pension and elderly benefits schemes",
      icon: Calendar,
      category: "Social"
    }
  ];

  const categories = ["All", "Civil", "Property", "Transport", "Education", "Health", "Business", "Revenue", "Police", "Social"];

  const filteredServices = allServices.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header Section */}
      <section className="bg-gradient-primary py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Government Services
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Discover and access all Punjab Government digital services in one place
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="min-w-fit"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-foreground">
              {selectedCategory === "All" ? "All Services" : `${selectedCategory} Services`}
              <span className="text-muted-foreground ml-2">({filteredServices.length})</span>
            </h2>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>
          
          {filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service, index) => (
                <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
                  <ServiceCard {...service} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-muted-foreground mb-4">
                <Search className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No services found matching your search.</p>
                <p className="text-sm">Try adjusting your search terms or filters.</p>
              </div>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Help Section */}
      <section className="py-16 bg-gradient-card">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Need Help Finding a Service?
          </h2>
          <p className="text-muted-foreground mb-8">
            Our support team is available 24/7 to help you find the right service and guide you through the application process.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="p-4 rounded-full bg-primary/10 w-fit mx-auto mb-4">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Call Support</h3>
              <p className="text-sm text-muted-foreground mb-3">24/7 helpline available</p>
              <Button variant="outline" size="sm">1800-XXX-XXXX</Button>
            </div>
            
            <div className="text-center">
              <div className="p-4 rounded-full bg-secondary/10 w-fit mx-auto mb-4">
                <Mail className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-semibold mb-2">Email Support</h3>
              <p className="text-sm text-muted-foreground mb-3">Get detailed assistance</p>
              <Button variant="outline" size="sm">support@punjab.gov.in</Button>
            </div>
            
            <div className="text-center">
              <div className="p-4 rounded-full bg-accent/10 w-fit mx-auto mb-4">
                <Users className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">Visit Center</h3>
              <p className="text-sm text-muted-foreground mb-3">In-person assistance</p>
              <Button variant="outline" size="sm">Find Centers</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;