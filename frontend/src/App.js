import { useState, useEffect, useRef } from "react";
import "@/App.css";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { toast, Toaster } from "sonner";
import { 
  Droplets, 
  Sparkles, 
  Zap, 
  Heart, 
  Leaf, 
  Shield, 
  Clock, 
  CheckCircle2,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  IndianRupee,
  Play,
  ChevronLeft,
  ChevronRight,
  Target,
  Activity,
  Brain,
  Smile,
  Award,
  Globe,
  Recycle
} from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Product images
const PRODUCT_IMAGES = [
  "https://customer-assets.emergentagent.com/job_modern-launch-1/artifacts/uj96fyvf_Cleanergizer%20Product%201.jpg",
  "https://customer-assets.emergentagent.com/job_modern-launch-1/artifacts/pahgdcb7_Cleanergizer%20Product%202.jpg",
  "https://customer-assets.emergentagent.com/job_modern-launch-1/artifacts/3koa12cc_Cleanergizer%20Product%203.jpg",
  "https://customer-assets.emergentagent.com/job_modern-launch-1/artifacts/lulsekvi_Cleanergizer%20Product%204.jpg",
  "https://customer-assets.emergentagent.com/job_modern-launch-1/artifacts/nc9yv6ao_Cleanergizer%20Product%205.jpg"
];

function App() {
  const [productInfo, setProductInfo] = useState(null);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const videoRef = useRef(null);

  const [orderForm, setOrderForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    quantity: 1,
    message: ""
  });

  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  useEffect(() => {
    fetchProductInfo();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % PRODUCT_IMAGES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const fetchProductInfo = async () => {
    try {
      const response = await axios.get(`${API}/product`);
      setProductInfo(response.data);
    } catch (error) {
      console.error("Error fetching product info:", error);
      toast.error("Failed to load product information");
    }
  };

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(`${API}/orders`, orderForm);
      toast.success("Order inquiry submitted successfully! We'll contact you soon.");
      setOrderForm({
        name: "",
        email: "",
        phone: "",
        address: "",
        quantity: 1,
        message: ""
      });
      setShowOrderForm(false);
    } catch (error) {
      console.error("Error submitting order:", error);
      toast.error("Failed to submit order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(`${API}/contact`, contactForm);
      toast.success("Message sent successfully! We'll respond soon.");
      setContactForm({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
      setShowContactForm(false);
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % PRODUCT_IMAGES.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + PRODUCT_IMAGES.length) % PRODUCT_IMAGES.length);
  };

  if (!productInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="text-center">
          <Droplets className="w-16 h-16 text-blue-600 animate-pulse mx-auto mb-4" />
          <p className="text-xl text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <Toaster position="top-center" richColors />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="relative animate-float">
                <Droplets className="w-8 h-8 text-blue-600" />
                <Sparkles className="w-4 h-4 text-cyan-400 absolute -top-1 -right-1 animate-pulse" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">
                  <span className="text-gray-600">Control</span>
                  <span className="text-blue-700"> Change</span>
                </h1>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Productions</p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('health-benefits')} className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Health Benefits
              </button>
              <button onClick={() => scrollToSection('features')} className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Features
              </button>
              <button onClick={() => scrollToSection('gallery')} className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Gallery
              </button>
              <Button 
                onClick={() => setShowOrderForm(true)} 
                data-testid="nav-order-btn"
                className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-6 shadow-lg hover:shadow-xl transition-all"
              >
                Order Now
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section with Product Images */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden" data-testid="hero-section">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-cyan-50 -z-10"></div>
        <div className="absolute top-20 right-10 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-1/3 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 animate-fade-in-up">
              <div className="inline-block">
                <span className="inline-flex items-center px-5 py-2 rounded-full bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 text-sm font-semibold shadow-sm animate-pulse-slow">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Science-Backed Holistic Wellness
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Drink Water That
                <span className="block mt-2 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-500 bg-clip-text text-transparent animate-gradient">
                  Heals & Energizes
                </span>
              </h1>
              
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                Cleanergizer transforms ordinary drinking water into a powerful wellness elixir. In just 3 minutes, unlock enhanced cellular health, natural energy boost, improved digestion, and mental clarity through structured, revitalized water.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button 
                  onClick={() => setShowOrderForm(true)} 
                  data-testid="hero-order-btn"
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-10 py-7 text-lg group shadow-xl hover:shadow-2xl transition-all animate-bounce-in"
                >
                  Order Now <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </Button>
                <Button 
                  onClick={() => setIsVideoModalOpen(true)} 
                  data-testid="watch-video-btn"
                  variant="outline" 
                  size="lg"
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-10 py-7 text-lg group shadow-lg hover:shadow-xl transition-all"
                >
                  <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" /> Watch Video
                </Button>
              </div>
              
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center animate-fade-in" style={{animationDelay: '0.2s'}}>
                  <div className="text-3xl font-bold text-blue-600">3min</div>
                  <p className="text-sm text-gray-600 mt-1">Quick Process</p>
                </div>
                <div className="text-center animate-fade-in" style={{animationDelay: '0.4s'}}>
                  <div className="text-3xl font-bold text-blue-600">3+</div>
                  <p className="text-sm text-gray-600 mt-1">Years Warranty</p>
                </div>
                <div className="text-center animate-fade-in" style={{animationDelay: '0.6s'}}>
                  <div className="text-3xl font-bold text-blue-600">100%</div>
                  <p className="text-sm text-gray-600 mt-1">Natural</p>
                </div>
              </div>
            </div>
            
            <div className="relative animate-fade-in-right">
              <div className="relative z-10">
                <div className="bg-white/50 backdrop-blur-2xl rounded-3xl p-4 shadow-2xl border border-white/50 overflow-hidden">
                  <div className="relative h-[500px] rounded-2xl overflow-hidden group">
                    <img 
                      src={PRODUCT_IMAGES[currentImageIndex]}
                      alt="Cleanergizer Product" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Navigation Arrows */}
                    <button 
                      onClick={prevImage}
                      data-testid="prev-image-btn"
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all hover:scale-110 opacity-0 group-hover:opacity-100"
                    >
                      <ChevronLeft className="w-6 h-6 text-blue-600" />
                    </button>
                    <button 
                      onClick={nextImage}
                      data-testid="next-image-btn"
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all hover:scale-110 opacity-0 group-hover:opacity-100"
                    >
                      <ChevronRight className="w-6 h-6 text-blue-600" />
                    </button>
                    
                    {/* Image Indicators */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {PRODUCT_IMAGES.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentImageIndex(idx)}
                          className={`w-2 h-2 rounded-full transition-all ${
                            idx === currentImageIndex 
                              ? 'w-8 bg-white' 
                              : 'bg-white/50 hover:bg-white/75'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <div className="mt-6 flex items-center justify-between px-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Special Launch Price</p>
                      <div className="flex items-center gap-2">
                        <IndianRupee className="w-6 h-6 text-blue-700" />
                        <span className="text-4xl font-bold text-blue-700">{productInfo.price.toLocaleString()}</span>
                      </div>
                      <p className="text-sm text-green-600 mt-1 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Free Pan-India Shipping
                      </p>
                    </div>
                    <Button 
                      onClick={() => setShowOrderForm(true)} 
                      data-testid="price-order-btn"
                      className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-8 py-6 shadow-lg hover:shadow-xl transition-all"
                    >
                      Buy Now
                    </Button>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-full h-full bg-gradient-to-br from-blue-200 to-cyan-200 rounded-3xl -z-10 animate-pulse-slow"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Holistic Health Benefits Section */}
      <section id="health-benefits" className="py-24 px-4 bg-gradient-to-br from-white via-blue-50 to-cyan-50" data-testid="health-benefits-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
              Holistic Wellness
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Your Journey to <span className="text-blue-600">Cellular Health</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Cleanergizer doesn't just hydrate—it revitalizes water at the molecular level, supporting your body's natural healing and wellness processes
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {
              [
                {
                  icon: Activity,
                  title: "Enhanced Cellular Hydration",
                  desc: "Structured water molecules penetrate cells more efficiently, improving nutrient absorption and cellular function for optimal health.",
                  color: "from-blue-500 to-cyan-500"
                },
                {
                  icon: Zap,
                  title: "Natural Energy Boost",
                  desc: "Experience sustained energy throughout the day as your body's cells receive better hydration and oxygenation naturally.",
                  color: "from-cyan-500 to-blue-500"
                },
                {
                  icon: Heart,
                  title: "Improved Digestion",
                  desc: "Support your digestive system with water that enhances nutrient breakdown and promotes natural detoxification processes.",
                  color: "from-blue-600 to-purple-500"
                },
                {
                  icon: Brain,
                  title: "Mental Clarity & Focus",
                  desc: "Better hydration supports cognitive function, helping you maintain sharp focus, memory, and mental performance.",
                  color: "from-purple-500 to-blue-500"
                },
                {
                  icon: Smile,
                  title: "Mind-Body Balance",
                  desc: "Achieve emotional stability and inner calm through water that supports your body's natural energy flow and balance.",
                  color: "from-cyan-500 to-teal-500"
                },
                {
                  icon: Target,
                  title: "Optimal Wellness",
                  desc: "Safe for all ages—from children to elders—supporting lifelong health, vitality, and a stronger immune system.",
                  color: "from-teal-500 to-blue-500"
                }
              ].map((benefit, idx) => (
                <Card key={idx} className="group bg-white hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-blue-200 animate-fade-in-up" style={{animationDelay: `${idx * 0.1}s`}}>
                  <CardContent className="p-8">
                    <div className={`w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <benefit.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors">{benefit.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{benefit.desc}</p>
                  </CardContent>
                </Card>
              ))
            }
          </div>

          {/* Additional Health Info */}
          <div className="mt-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl p-12 text-white text-center shadow-2xl animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <Heart className="w-16 h-16 mx-auto mb-6 animate-float" />
            <h3 className="text-3xl font-bold mb-4">Your Daily Dose of Wellness</h3>
            <p className="text-xl max-w-3xl mx-auto opacity-95 leading-relaxed">
              Every glass of Cleanergizer water is a step toward better health. Feel the difference as naturally structured water nourishes your cells, boosts your immunity, supports detoxification, and brings balance to your body and mind. This isn't just water—it's wellness you can drink.
            </p>
          </div>
          
          {/* Health Statistics */}
          <div className="mt-16 grid md:grid-cols-4 gap-8">
            {[
              { number: "70%", label: "Of Your Body is Water", desc: "Make every drop count for your health" },
              { number: "90%", label: "Brain Function", desc: "Depends on proper hydration" },
              { number: "3min", label: "Quick Transform", desc: "From ordinary to extraordinary water" },
              { number: "100%", label: "Natural Process", desc: "No chemicals, just pure wellness" }
            ].map((stat, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-all animate-fade-in-up" style={{animationDelay: `${0.7 + idx * 0.1}s`}}>
                <div className="text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-lg font-semibold text-gray-800 mb-1">{stat.label}</div>
                <div className="text-sm text-gray-600">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4 bg-white" data-testid="how-it-works-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <span className="inline-block px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full text-sm font-semibold mb-4">
              Simple 3-Minute Process
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Your Path to <span className="text-blue-600">Healthier Hydration</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Transform ordinary drinking water into a wellness powerhouse in just three simple steps
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-24 left-1/4 right-1/4 h-1 bg-gradient-to-r from-blue-300 via-cyan-300 to-blue-300"></div>
            
            {
              [
                {
                  icon: Droplets,
                  step: "01",
                  title: "Place Device",
                  desc: "Simply place the Cleanergizer device in your glass, bottle, or jug of water—works with RO, filtered, or bottled water"
                },
                {
                  icon: Clock,
                  step: "02",
                  title: "Wait 3 Minutes",
                  desc: "Natural energy resonance restructures water molecules at the cellular level, creating structured water that your body can absorb more efficiently"
                },
                {
                  icon: Sparkles,
                  step: "03",
                  title: "Drink & Feel the Difference",
                  desc: "Remove device and drink your wellness water. Feel increased energy, better digestion, mental clarity, and optimal cellular hydration throughout the day"
                }
              ].map((item, idx) => (
                <Card key={idx} className="relative border-2 hover:border-blue-300 hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-white to-blue-50 animate-fade-in-up" style={{animationDelay: `${idx * 0.2}s`}}>
                  <CardContent className="p-10 text-center relative z-10">
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                      {item.step}
                    </div>
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                      <item.icon className="w-10 h-10 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                  </CardContent>
                </Card>
              ))
            }
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 bg-gradient-to-br from-blue-50 to-cyan-50" data-testid="features-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
              Premium Quality
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Powerful <span className="text-blue-600">Features</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              German engineering meets ancient wisdom for modern wellness
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Clock, title: "3 Minutes Only", desc: "Quick transformation", color: "from-blue-500 to-cyan-500" },
              { icon: Leaf, title: "100% Natural", desc: "Chemical-free solution", color: "from-green-500 to-emerald-500" },
              { icon: Zap, title: "No Electricity", desc: "Zero energy needed", color: "from-yellow-500 to-orange-500" },
              { icon: Shield, title: "3+ Years Life", desc: "German durability", color: "from-purple-500 to-pink-500" },
              { icon: Droplets, title: "All Water Types", desc: "RO, filtered, bottled", color: "from-cyan-500 to-blue-500" },
              { icon: Heart, title: "Food-Safe", desc: "Premium materials", color: "from-red-500 to-rose-500" },
              { icon: Sparkles, title: "Zero Maintenance", desc: "Set and forget", color: "from-indigo-500 to-purple-500" },
              { icon: Award, title: "Lab Tested", desc: "Scientifically verified", color: "from-amber-500 to-yellow-500" }
            ].map((feature, idx) => (
              <Card key={idx} className="group bg-white/80 backdrop-blur-sm border-2 border-white hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-fade-in-up" style={{animationDelay: `${idx * 0.05}s`}}>
                <CardContent className="p-8 text-center">
                  <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform shadow-lg`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-2 group-hover:text-blue-600 transition-colors">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Environmental Impact */}
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {
              [
                {
                  icon: Globe,
                  title: "Eco-Friendly",
                  desc: "Reduce plastic waste and chemical usage for a greener planet"
                },
                {
                  icon: Recycle,
                  title: "Sustainable",
                  desc: "Reusable for years, eliminating need for disposable filters"
                },
                {
                  icon: Leaf,
                  title: "Chemical-Free",
                  desc: "No additives, no filters—just natural water enhancement"
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-all animate-fade-in-up" style={{animationDelay: `${idx * 0.15}s`}}>
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))
            }
          </div>
        </div>
      </section>

      {/* Drinking Water Health Focus */}
      <section className="py-24 px-4 bg-gradient-to-br from-cyan-50 via-blue-50 to-white" data-testid="drinking-health-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
              The Cleanergizer Difference
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Not Just Water — <span className="text-blue-600">Wellness in Every Sip</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Discover how Cleanergizer-enhanced drinking water supports your body's natural healing processes and elevates your daily wellness routine
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6 animate-fade-in-up">
              <h3 className="text-3xl font-bold text-gray-900">What Happens When You Drink Cleanergizer Water Daily?</h3>
              <div className="space-y-4">
                {[
                  {
                    day: "Day 1-3",
                    title: "Immediate Hydration Boost",
                    desc: "Notice smoother, lighter water that your body absorbs more efficiently. Feel refreshed and energized."
                  },
                  {
                    day: "Week 1",
                    title: "Increased Energy & Clarity",
                    desc: "Experience sustained energy throughout the day, improved mental focus, and better sleep quality."
                  },
                  {
                    day: "Week 2-4",
                    title: "Digestive & Cellular Wellness",
                    desc: "Notice improved digestion, natural detoxification, healthier skin, and enhanced immune function."
                  },
                  {
                    day: "Long-term",
                    title: "Holistic Health Transformation",
                    desc: "Support optimal cellular function, emotional balance, vitality, and overall mind-body wellness."
                  }
                ].map((phase, idx) => (
                  <div key={idx} className="flex gap-4 p-5 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center text-white font-bold">
                        {idx + 1}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-blue-600 mb-1">{phase.day}</div>
                      <h4 className="font-bold text-lg mb-1">{phase.title}</h4>
                      <p className="text-gray-600 text-sm">{phase.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl p-10 text-white shadow-2xl">
                <Heart className="w-12 h-12 mb-4" />
                <h3 className="text-2xl font-bold mb-4">Why Drinking Water Quality Matters</h3>
                <p className="text-lg leading-relaxed opacity-95 mb-6">
                  Your body is 70% water. Every cell, tissue, and organ depends on water to function. When you drink structured, revitalized water, you're not just hydrating—you're giving your body the foundation it needs to heal, thrive, and maintain optimal health.
                </p>
                <ul className="space-y-3">
                  {[
                    "Better nutrient absorption at cellular level",
                    "Enhanced oxygen delivery to tissues",
                    "Improved waste elimination & detox",
                    "Balanced pH levels for optimal health",
                    "Stronger immune system response"
                  ].map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                    <Leaf className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">Safe for Everyone</h4>
                    <p className="text-gray-600 text-sm">From infants to elders</p>
                  </div>
                </div>
                <p className="text-gray-700">
                  100% natural process means Cleanergizer water is safe and beneficial for all ages—children, adults, pregnant women, and seniors can all enjoy enhanced hydration and wellness.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Gallery */}
      <section id="gallery" className="py-24 px-4 bg-white" data-testid="gallery-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <span className="inline-block px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full text-sm font-semibold mb-4">
              Product Gallery
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              See <span className="text-blue-600">Cleanergizer</span> in Action
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              High-quality images showcasing the elegant design and premium build
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCT_IMAGES.map((img, idx) => (
              <div key={idx} className="group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 animate-fade-in-up" style={{animationDelay: `${idx * 0.1}s`}}>
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={img}
                    alt={`Cleanergizer Product ${idx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-blue-600/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8">
                  <span className="text-white font-semibold text-lg">View {idx + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why India Needs This */}
      <section id="why-india" className="py-24 px-4 bg-gradient-to-br from-blue-600 via-cyan-600 to-blue-700 text-white relative overflow-hidden" data-testid="why-india-section">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-300 rounded-full filter blur-3xl"></div>
        </div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="animate-fade-in-up">
            <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold mb-6">
              Ancient Wisdom Meets Modern Science
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mb-8">
              Reclaim Your Water's Healing Power
            </h2>
            <div className="space-y-6 text-lg leading-relaxed">
              <p className="text-xl">
                Every day, millions of Indians drink RO, bottled, or filtered water that is <strong>safe</strong>, but often <strong>dead</strong>—stripped of its natural vitality and healing properties.
              </p>
              <p>
                Modern purification removes contaminants, but it also removes life. You're left with water that hydrates but doesn't heal, that quenches but doesn't energize, that fills but doesn't nourish at the cellular level.
              </p>
              <p>
                Ancient Indian wisdom recognized water as <strong>"Jal" – the carrier of Prana (life force)</strong>. The Vedas teach that water is not merely H₂O, but a living, conscious element that holds energy, memory, and the power to transform health from within.
              </p>
              <div className="pt-8 pb-4">
                <div className="inline-block bg-white/20 backdrop-blur-sm rounded-2xl px-8 py-6">
                  <p className="text-2xl sm:text-3xl font-bold">
                    Cleanergizer revives water's natural healing intelligence.
                  </p>
                </div>
              </div>
              <p className="text-xl pt-4">
                Drink water that supports your body's innate wisdom. Experience hydration that heals, energizes, and brings you back into balance—the way nature always intended.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Details */}
      <section className="py-24 px-4 bg-gradient-to-br from-gray-50 to-white" data-testid="product-details-section">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
              Complete Package
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              What's <span className="text-blue-600">Included</span>
            </h2>
          </div>
          
          <Card className="border-2 border-blue-200 shadow-2xl animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <CardContent className="p-10">
              <div className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between pb-8 border-b-2 border-gray-200">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-800 mb-2">Cleanergizer – Water Enhancing Device</h3>
                    <p className="text-gray-600 text-lg">German Engineering | 3-Year Warranty | Lab Tested</p>
                  </div>
                  <div className="text-left md:text-right mt-4 md:mt-0">
                    <div className="flex items-center gap-2 justify-start md:justify-end">
                      <IndianRupee className="w-10 h-10 text-blue-700" />
                      <span className="text-5xl font-bold text-blue-700">{productInfo.price.toLocaleString()}</span>
                    </div>
                    <p className="text-lg text-green-600 mt-2 font-semibold flex items-center gap-2 justify-start md:justify-end">
                      <CheckCircle2 className="w-5 h-5" /> Free Pan-India Shipping
                    </p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-bold text-2xl mb-4 text-blue-600">Package Includes:</h4>
                  <ul className="grid md:grid-cols-2 gap-4">
                    {productInfo.specs.package_includes.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-3 bg-blue-50 p-4 rounded-xl">
                        <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700 font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6 pt-6">
                  <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl">
                    <p className="font-bold text-lg text-gray-800 mb-2">Material</p>
                    <p className="text-gray-700">{productInfo.specs.material}</p>
                  </div>
                  <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl">
                    <p className="font-bold text-lg text-gray-800 mb-2">Technology</p>
                    <p className="text-gray-700">{productInfo.specs.technology}</p>
                  </div>
                  <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl">
                    <p className="font-bold text-lg text-gray-800 mb-2">Lifespan</p>
                    <p className="text-gray-700">{productInfo.specs.lifespan}</p>
                  </div>
                  <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl">
                    <p className="font-bold text-lg text-gray-800 mb-2">Maintenance</p>
                    <p className="text-gray-700">{productInfo.specs.maintenance}</p>
                  </div>
                </div>
                
                <div className="pt-6">
                  <Button 
                    onClick={() => setShowOrderForm(true)} 
                    data-testid="details-order-btn"
                    size="lg" 
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white py-8 text-xl shadow-xl hover:shadow-2xl transition-all"
                  >
                    <Sparkles className="mr-3 w-6 h-6" />
                    Order Your Cleanergizer Now
                    <ArrowRight className="ml-3 w-6 h-6" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact/Footer */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white" data-testid="footer-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <Droplets className="w-10 h-10 text-cyan-400 animate-float" />
                <div>
                  <h3 className="text-2xl font-bold">
                    <span className="text-gray-300">Control</span>
                    <span className="text-cyan-400"> Change</span>
                  </h3>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">Productions</p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed text-lg mb-6">
                Drink wellness, not just water. Experience the transformative power of naturally structured water that heals, energizes, and restores balance to your body and mind.
              </p>
              <div className="flex gap-4">
                <Button 
                  onClick={() => setShowOrderForm(true)}
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white"
                >
                  Order Now
                </Button>
                <Button 
                  onClick={() => setShowContactForm(true)}
                  variant="outline"
                  className="border-cyan-400 text-cyan-400 hover:bg-cyan-400/10"
                >
                  Contact Us
                </Button>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6 text-cyan-400">Quick Links</h4>
              <ul className="space-y-3">
                <li>
                  <button onClick={() => scrollToSection('health-benefits')} className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                    <ArrowRight className="w-4 h-4" /> Health Benefits
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('features')} className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                    <ArrowRight className="w-4 h-4" /> Features
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('gallery')} className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                    <ArrowRight className="w-4 h-4" /> Gallery
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('why-india')} className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                    <ArrowRight className="w-4 h-4" /> Why India
                  </button>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6 text-cyan-400">Get In Touch</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                  <span className="text-gray-400">info@controlchangeproducts.com</span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                  <span className="text-gray-400">+91-9829012621</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                  <span className="text-gray-400">Pan India Delivery Available</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Control Change Productions. All rights reserved.</p>
            <p className="mt-4 md:mt-0">Manufactured in Germany | 3-Year Warranty</p>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4" data-testid="video-modal" onClick={() => setIsVideoModalOpen(false)}>
          <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setIsVideoModalOpen(false)} 
              data-testid="close-video-modal-btn"
              className="absolute -top-12 right-0 z-10 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all shadow-lg"
            >
              <span className="text-3xl text-gray-700">×</span>
            </button>
            <div className="aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src="https://drive.google.com/file/d/1R2AZSEJSUTKVsH6CnEIo3h7jrwuaXFCB/preview"
                className="w-full h-full"
                allow="autoplay"
                allowFullScreen
                title="Cleanergizer Product Video"
              />
            </div>
            <p className="text-white text-center mt-4 text-lg">Cleanergizer - Transform Your Water, Transform Your Health</p>
          </div>
        </div>
      )}

      {/* Order Form Modal */}
      {showOrderForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" data-testid="order-modal">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardContent className="p-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-blue-600">Order Cleanergizer</h2>
                  <p className="text-gray-600 mt-1">Transform your water, transform your health</p>
                </div>
                <button 
                  onClick={() => setShowOrderForm(false)} 
                  data-testid="close-order-modal-btn"
                  className="text-gray-500 hover:text-gray-700 text-3xl w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-all"
                >
                  ×
                </button>
              </div>
              
              <form onSubmit={handleOrderSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold mb-2">Full Name *</label>
                  <Input 
                    data-testid="order-name-input"
                    required
                    value={orderForm.name}
                    onChange={(e) => setOrderForm({...orderForm, name: e.target.value})}
                    placeholder="Enter your full name"
                    className="h-12"
                  />
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email *</label>
                    <Input 
                      data-testid="order-email-input"
                      type="email"
                      required
                      value={orderForm.email}
                      onChange={(e) => setOrderForm({...orderForm, email: e.target.value})}
                      placeholder="your.email@example.com"
                      className="h-12"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone Number *</label>
                    <Input 
                      data-testid="order-phone-input"
                      type="tel"
                      required
                      value={orderForm.phone}
                      onChange={(e) => setOrderForm({...orderForm, phone: e.target.value})}
                      placeholder="+91 XXXXX XXXXX"
                      className="h-12"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold mb-2">Delivery Address *</label>
                  <Textarea 
                    data-testid="order-address-input"
                    required
                    rows={3}
                    value={orderForm.address}
                    onChange={(e) => setOrderForm({...orderForm, address: e.target.value})}
                    placeholder="Enter your complete delivery address with pincode"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold mb-2">Quantity</label>
                  <Input 
                    data-testid="order-quantity-input"
                    type="number"
                    min="1"
                    value={orderForm.quantity}
                    onChange={(e) => setOrderForm({...orderForm, quantity: parseInt(e.target.value)})}
                    className="h-12"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold mb-2">Additional Message (Optional)</label>
                  <Textarea 
                    data-testid="order-message-input"
                    rows={3}
                    value={orderForm.message}
                    onChange={(e) => setOrderForm({...orderForm, message: e.target.value})}
                    placeholder="Any special instructions or questions?"
                  />
                </div>
                
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-2xl border-2 border-blue-200">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-lg">Total Amount:</span>
                    <div className="flex items-center gap-2">
                      <IndianRupee className="w-7 h-7 text-blue-700" />
                      <span className="text-3xl font-bold text-blue-700">
                        {(productInfo.price * orderForm.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Quantity: {orderForm.quantity}</span>
                    <span className="text-green-600 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> Free Shipping
                    </span>
                  </div>
                </div>
                
                <Button 
                  data-testid="submit-order-btn"
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white py-7 text-lg shadow-xl hover:shadow-2xl transition-all"
                >
                  {loading ? "Submitting..." : "Submit Order Inquiry"}
                </Button>
                
                <p className="text-sm text-gray-500 text-center">
                  We'll contact you within 24 hours to confirm your order and payment details
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" data-testid="contact-modal">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardContent className="p-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-blue-600">Contact Us</h2>
                  <p className="text-gray-600 mt-1">We'd love to hear from you</p>
                </div>
                <button 
                  onClick={() => setShowContactForm(false)} 
                  data-testid="close-contact-modal-btn"
                  className="text-gray-500 hover:text-gray-700 text-3xl w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-all"
                >
                  ×
                </button>
              </div>
              
              <form onSubmit={handleContactSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Full Name *</label>
                    <Input 
                      data-testid="contact-name-input"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                      placeholder="Enter your full name"
                      className="h-12"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email *</label>
                    <Input 
                      data-testid="contact-email-input"
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                      placeholder="your.email@example.com"
                      className="h-12"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold mb-2">Subject *</label>
                  <Input 
                    data-testid="contact-subject-input"
                    required
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                    placeholder="What is this regarding?"
                    className="h-12"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold mb-2">Message *</label>
                  <Textarea 
                    data-testid="contact-message-input"
                    required
                    rows={6}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                    placeholder="Enter your message..."
                  />
                </div>
                
                <Button 
                  data-testid="submit-contact-btn"
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white py-7 text-lg shadow-xl hover:shadow-2xl transition-all"
                >
                  {loading ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

export default App;