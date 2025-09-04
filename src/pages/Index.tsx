import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
  CheckCircle,
  Clock,
  Award
} from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/punjab-hero.jpg";

const Index = () => {
  const services = [
    {
      title: "Birth Certificate",
      description: "Apply for official birth certificate online with digital verification",
      icon: FileText,
      category: "Civil"
    },
    {
      title: "Property Registration",
      description: "Register your property documents and get digital certificates",
      icon: Home,
      category: "Property"
    },
    {
      title: "Driving License",
      description: "Apply for new driving license or renew existing license",
      icon: Car,
      category: "Transport"
    },
    {
      title: "Education Certificate",
      description: "Get verified education certificates and transcripts",
      icon: GraduationCap,
      category: "Education"
    },
    {
      title: "Health Card",
      description: "Apply for government health insurance and medical benefits",
      icon: Heart,
      category: "Health"
    },
    {
      title: "Business License",
      description: "Register new business and get required permits",
      icon: Building,
      category: "Business"
    }
  ];

  const stats = [
    { number: "500K+", label: "Citizens Served", icon: Users },
    { number: "50+", label: "Digital Services", icon: Shield },
    { number: "99.8%", label: "Success Rate", icon: CheckCircle },
    { number: "24/7", label: "Service Availability", icon: Clock }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-secondary/80"></div>
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Punjab Government
            <span className="block text-3xl md:text-4xl font-normal mt-2 opacity-90">
              Digital Services Portal
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-2xl mx-auto animate-fade-in">
            Access all government services online. Fast, secure, and available 24/7 for Punjab citizens.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
              Explore Services
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary" asChild>
              <Link to="/login">Citizen Login</Link>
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

      {/* Services Section */}
      <section className="py-20" id="About">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Popular Government Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Access essential government services online. No queues, no hassle - just efficient digital solutions.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <ServiceCard {...service} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="bg-gradient-primary hover:opacity-90 shadow-button">
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Why Choose Digital Punjab?
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center border-0 shadow-card">
              <CardHeader>
                <div className="mx-auto p-4 rounded-full bg-primary/10 w-fit mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Secure & Trusted</CardTitle>
                <CardDescription>
                  Bank-level security with digital signatures and encrypted data protection
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="text-center border-0 shadow-card">
              <CardHeader>
                <div className="mx-auto p-4 rounded-full bg-secondary/10 w-fit mb-4">
                  <Clock className="h-8 w-8 text-secondary" />
                </div>
                <CardTitle>24/7 Availability</CardTitle>
                <CardDescription>
                  Access services anytime, anywhere. No office hours, no holidays
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="text-center border-0 shadow-card">
              <CardHeader>
                <div className="mx-auto p-4 rounded-full bg-accent/10 w-fit mb-4">
                  <Award className="h-8 w-8 text-accent" />
                </div>
                <CardTitle>Instant Processing</CardTitle>
                <CardDescription>
                  Get your certificates and approvals instantly with AI-powered verification  
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-accent text-white py-12" id="Footer">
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
              <p className="text-sm opacity-90">
                Empowering citizens with digital governance solutions.
              </p>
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

export default Index;