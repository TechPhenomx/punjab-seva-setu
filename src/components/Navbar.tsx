import { Button } from "@/components/ui/button";
import { Shield, User, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLogged, setIsLogged] = useState(false);
  const navigate = useNavigate();

  // Check login status on mount
  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLogged(loggedIn);
  }, []);

  return (
    <nav className="bg-gradient-primary shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <Shield className="h-10 w-10 text-white" />
            <div className="text-white">
              <h1 className="text-lg font-bold">Punjab Government</h1>
              <p className="text-xs opacity-90">Digital Services Portal</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-white hover:text-primary-light transition-colors">
              Home
            </Link>
            <Link to="/services" className="text-white hover:text-primary-light transition-colors">
              Services
            </Link>
            <Link to="/about" className="text-white hover:text-primary-light transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-white hover:text-primary-light transition-colors">
              Contact
            </Link>
          </div>

          {/* Auth Buttons / Profile */}
          <div className="hidden md:flex items-center space-x-3">
            {!isLogged ? (
              <>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-primary"
                  asChild
                >
                  <Link to="/login" style={{ color: "#f55a00" }}>
                    Login
                  </Link>
                </Button>
                <Button variant="secondary" asChild>
                  <Link to="/register">
                    <User className="h-4 w-4 mr-2" />
                    Register
                  </Link>
                </Button>
              </>
            ) : (
              <Button
                variant="secondary"
                onClick={() => navigate("/profile")}
              >
                <User className="h-4 w-4 mr-2" />
                Profile
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:bg-white/10"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/10 backdrop-blur-sm rounded-lg m-4 p-4">
            <div className="flex flex-col space-y-3">
              <Link to="/" className="text-white hover:text-primary-light transition-colors py-2">
                Home
              </Link>
              <Link to="/services" className="text-white hover:text-primary-light transition-colors py-2">
                Services
              </Link>
              <Link to="/about" className="text-white hover:text-primary-light transition-colors py-2">
                About
              </Link>
              <Link to="/contact" className="text-white hover:text-primary-light transition-colors py-2">
                Contact
              </Link>

              <div className="flex flex-col space-y-2 pt-4 border-t border-white/20">
                {!isLogged ? (
                  <>
                    <Button
                      variant="outline"
                      className="border-white text-white hover:bg-white hover:text-primary"
                      asChild
                    >
                      <Link to="/login">Login</Link>
                    </Button>
                    <Button variant="secondary" asChild>
                      <Link to="/signup">
                        <User className="h-4 w-4 mr-2" />
                        Sign Up
                      </Link>
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="secondary"
                    onClick={() => {
                      navigate("/profile");
                      setIsMenuOpen(false);
                    }}
                  >
                    <User className="h-4 w-4 mr-2" />
                    Profile
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
