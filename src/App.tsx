import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Services from "./pages/Services";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import NotFound from "./pages/NotFound";
import ServiceForm from "./pages/serviceForm"; // 👈 tumhari service form page
import ProtectedRoute from "./components/ProtectedRoute"; // 👈 import wrapper
import CertificateForm from "./pages/birthCertificate";
import CasteCertificateLoginScreen from "./pages/casteCertificate";
import IncomeCertificateLogin from "./pages/incomeCertificate";
import VidhwaPensionYojanaScreen from "./pages/vidhwaPension";
import PMKisanScreen from "./pages/pmKisan";
import FasalBimaLoginScreen from "./pages/fasalBima";
import LoginWithOTP from "./pages/otpLogin";
import RegistrationScreen from "./pages/registrationScreen";
import ProfileScreen from "./pages/profile";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Services />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login-with-otp" element={<LoginWithOTP />} />
          <Route path="/register" element={<RegistrationScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />


          {/* Protected ServiceForm Route */}
          <Route
            path="/apply-service"
            element={
              <ProtectedRoute>
                <ServiceForm />
              </ProtectedRoute>
            }
          />


          <Route path="/birth-certificate" element={<CertificateForm />} />
          <Route path="/caste-certificate" element={<CasteCertificateLoginScreen />} />
          <Route path="/income-certificate" element={<IncomeCertificateLogin />} />
          <Route path="/vidhwa-pension" element={<VidhwaPensionYojanaScreen />} />
          <Route path="/pm-kisan" element={<PMKisanScreen />} />
          <Route path="/fasal-bima" element={<FasalBimaLoginScreen />} />




          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
