import { useState, useEffect } from "react";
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
  IndianRupee
} from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function App() {
  const [productInfo, setProductInfo] = useState(null);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [loading, setLoading] = useState(false);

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
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Droplets className="w-8 h-8 text-blue-600" />
                <Sparkles className="w-4 h-4 text-cyan-400 absolute -top-1 -right-1" />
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
              <button onClick={() => scrollToSection('features')} className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Features
              </button>
              <button onClick={() => scrollToSection('benefits')} className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Benefits
              </button>
              <button onClick={() => scrollToSection('why-india')} className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Why India
              </button>
              <Button 
                onClick={() => setShowOrderForm(true)} 
                data-testid="nav-order-btn"
                className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-6"
              >
                Order Now
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden" data-testid="hero-section">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-cyan-50 -z-10"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-block">
                <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Science-Backed Natural Solution
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Transform Your Water,
                <span className="block bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  Transform Your Life
                </span>
              </h1>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                Cleanergizer brings your water back to life – naturally. In just 3 minutes, restore your water's natural structure, balance, and vitality for better hydration, energy, and wellness.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button 
                  onClick={() => setShowOrderForm(true)} 
                  data-testid="hero-order-btn"
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-8 py-6 text-lg group"
                >
                  Order Now <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  onClick={() => scrollToSection('features')} 
                  data-testid="learn-more-btn"
                  variant="outline" 
                  size="lg"
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg"
                >
                  Learn More
                </Button>
              </div>
              
              <div className="flex items-center gap-8 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-gray-600">1-Year Warranty</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-gray-600">Free Shipping</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-gray-600">3+ Years Life</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative z-10">
                <div className="bg-white/40 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/50">
                  <img 
                    src="https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&q=80" 
                    alt="Cleanergizer Water Device" 
                    className="w-full rounded-2xl shadow-lg"
                  />
                  <div className="mt-6 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Special Launch Price</p>
                      <div className="flex items-center gap-2">
                        <IndianRupee className="w-6 h-6 text-blue-700" />
                        <span className="text-4xl font-bold text-blue-700">{productInfo.price.toLocaleString()}</span>
                      </div>
                    </div>
                    <Button 
                      onClick={() => setShowOrderForm(true)} 
                      data-testid="price-order-btn"
                      className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white"
                    >
                      Buy Now
                    </Button>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-gradient-to-br from-blue-200 to-cyan-200 rounded-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-white" data-testid="how-it-works-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              How <span className="text-blue-600">It Works</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Simple, natural, and effective – just 3 minutes to transform your water
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-blue-300 hover:shadow-xl transition-all">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Droplets className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">Step 1: Place</h3>
                <p className="text-gray-600">
                  Place the Cleanergizer device in your glass, bottle, or jug of water
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-2 hover:border-blue-300 hover:shadow-xl transition-all">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">Step 2: Wait</h3>
                <p className="text-gray-600">
                  Let it sit for just 3 minutes while natural energy resonance works its magic
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-2 hover:border-blue-300 hover:shadow-xl transition-all">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">Step 3: Enjoy</h3>
                <p className="text-gray-600">
                  Remove the device and enjoy naturally restructured, revitalized water
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-gradient-to-br from-blue-50 to-cyan-50" data-testid="features-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Powerful <span className="text-blue-600">Features</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Designed with nature and science for your wellness
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Clock, title: "3 Minutes Only", desc: "Quick and convenient" },
              { icon: Leaf, title: "100% Natural", desc: "Chemical-free solution" },
              { icon: Zap, title: "No Electricity", desc: "Zero energy consumption" },
              { icon: Shield, title: "3+ Years Life", desc: "Long-lasting durability" },
              { icon: Droplets, title: "All Water Types", desc: "RO, filtered, bottled" },
              { icon: Heart, title: "Food-Safe", desc: "Premium grade materials" },
              { icon: Sparkles, title: "Zero Maintenance", desc: "Set it and forget it" },
              { icon: CheckCircle2, title: "1-Year Warranty", desc: "Quality guaranteed" }
            ].map((feature, idx) => (
              <Card key={idx} className="bg-white/70 backdrop-blur-sm border-white hover:shadow-xl transition-all">
                <CardContent className="p-6">
                  <feature.icon className="w-10 h-10 text-blue-600 mb-4" />
                  <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 px-4 bg-white" data-testid="benefits-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Life-Changing <span className="text-blue-600">Benefits</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the transformation in your daily wellness
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {productInfo.benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-white hover:shadow-lg transition-all">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-lg font-medium text-gray-800">{benefit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why India Needs This */}
      <section id="why-india" className="py-20 px-4 bg-gradient-to-br from-blue-600 to-cyan-500 text-white" data-testid="why-india-section">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8">
            Why India Needs Cleanergizer
          </h2>
          <div className="space-y-6 text-lg leading-relaxed">
            <p>
              Every day, millions of Indians drink RO, bottled, or filtered water that is <strong>safe</strong>, but often <strong>lifeless</strong>.
            </p>
            <p>
              When water passes through multiple stages of purification, it loses its natural mineral balance and energetic structure. You're left with water that quenches thirst but doesn't truly nourish.
            </p>
            <p>
              Ancient Indian wisdom has always known water as <strong>"Jal" – the carrier of Prana (life force)</strong>. The Vedas speak of water not just as H₂O, but as a living element that holds memory, energy, and vitality.
            </p>
            <p className="text-2xl font-bold pt-4">
              Cleanergizer restores what modern processing takes away.
            </p>
          </div>
        </div>
      </section>

      {/* Product Details */}
      <section className="py-20 px-4 bg-white" data-testid="product-details-section">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What's <span className="text-blue-600">Included</span>
            </h2>
          </div>
          
          <Card className="border-2 border-blue-200">
            <CardContent className="p-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-6 border-b">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800">Cleanergizer – Water Enhancing Device</h3>
                    <p className="text-gray-600 mt-2">Complete Package with Everything You Need</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 justify-end">
                      <IndianRupee className="w-8 h-8 text-blue-700" />
                      <span className="text-4xl font-bold text-blue-700">{productInfo.price.toLocaleString()}</span>
                    </div>
                    <p className="text-sm text-green-600 mt-1">Free Shipping Pan-India</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-bold text-lg mb-3">Package Includes:</h4>
                  <ul className="space-y-2">
                    {productInfo.specs.package_includes.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4 pt-6">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="font-semibold text-gray-800">Material</p>
                    <p className="text-sm text-gray-600 mt-1">{productInfo.specs.material}</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="font-semibold text-gray-800">Technology</p>
                    <p className="text-sm text-gray-600 mt-1">{productInfo.specs.technology}</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="font-semibold text-gray-800">Lifespan</p>
                    <p className="text-sm text-gray-600 mt-1">{productInfo.specs.lifespan}</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="font-semibold text-gray-800">Maintenance</p>
                    <p className="text-sm text-gray-600 mt-1">{productInfo.specs.maintenance}</p>
                  </div>
                </div>
                
                <div className="pt-6">
                  <Button 
                    onClick={() => setShowOrderForm(true)} 
                    data-testid="details-order-btn"
                    size="lg" 
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white py-6 text-lg"
                  >
                    Order Your Cleanergizer Now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact/Footer */}
      <section className="py-16 px-4 bg-gradient-to-br from-gray-900 to-gray-800 text-white" data-testid="footer-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Droplets className="w-8 h-8 text-cyan-400" />
                <div>
                  <h3 className="text-xl font-bold">
                    <span className="text-gray-300">Control</span>
                    <span className="text-cyan-400"> Change</span>
                  </h3>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">Productions</p>
                </div>
              </div>
              <p className="text-gray-400">
                Transform your water, transform your life. Experience the power of naturally structured water.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => scrollToSection('features')} className="text-gray-400 hover:text-white transition-colors">
                    Features
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('benefits')} className="text-gray-400 hover:text-white transition-colors">
                    Benefits
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('why-india')} className="text-gray-400 hover:text-white transition-colors">
                    Why India
                  </button>
                </li>
                <li>
                  <button onClick={() => setShowContactForm(true)} className="text-gray-400 hover:text-white transition-colors">
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Get In Touch</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-cyan-400" />
                  <span className="text-gray-400">info@controlchangeproductions.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-cyan-400" />
                  <span className="text-gray-400">+91 XXXXX XXXXX</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-cyan-400" />
                  <span className="text-gray-400">Pan India Delivery</span>
                </div>
              </div>
              <Button 
                onClick={() => setShowContactForm(true)} 
                data-testid="footer-contact-btn"
                className="mt-6 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white"
              >
                Contact Us
              </Button>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Control Change Productions. All rights reserved.</p>
          </div>
        </div>
      </section>

      {/* Order Form Modal */}
      {showOrderForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" data-testid="order-modal">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardContent className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Order Cleanergizer</h2>
                <button 
                  onClick={() => setShowOrderForm(false)} 
                  data-testid="close-order-modal-btn"
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              
              <form onSubmit={handleOrderSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name *</label>
                  <Input 
                    data-testid="order-name-input"
                    required
                    value={orderForm.name}
                    onChange={(e) => setOrderForm({...orderForm, name: e.target.value})}
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <Input 
                    data-testid="order-email-input"
                    type="email"
                    required
                    value={orderForm.email}
                    onChange={(e) => setOrderForm({...orderForm, email: e.target.value})}
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number *</label>
                  <Input 
                    data-testid="order-phone-input"
                    type="tel"
                    required
                    value={orderForm.phone}
                    onChange={(e) => setOrderForm({...orderForm, phone: e.target.value})}
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Delivery Address *</label>
                  <Textarea 
                    data-testid="order-address-input"
                    required
                    rows={3}
                    value={orderForm.address}
                    onChange={(e) => setOrderForm({...orderForm, address: e.target.value})}
                    placeholder="Enter your complete delivery address"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Quantity</label>
                  <Input 
                    data-testid="order-quantity-input"
                    type="number"
                    min="1"
                    value={orderForm.quantity}
                    onChange={(e) => setOrderForm({...orderForm, quantity: parseInt(e.target.value)})}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Additional Message (Optional)</label>
                  <Textarea 
                    data-testid="order-message-input"
                    rows={3}
                    value={orderForm.message}
                    onChange={(e) => setOrderForm({...orderForm, message: e.target.value})}
                    placeholder="Any special instructions or questions?"
                  />
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Total Amount:</span>
                    <div className="flex items-center gap-2">
                      <IndianRupee className="w-6 h-6 text-blue-700" />
                      <span className="text-2xl font-bold text-blue-700">
                        {(productInfo.price * orderForm.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">+ Free Shipping Pan-India</p>
                </div>
                
                <Button 
                  data-testid="submit-order-btn"
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white py-6 text-lg"
                >
                  {loading ? "Submitting..." : "Submit Order Inquiry"}
                </Button>
                
                <p className="text-sm text-gray-500 text-center">
                  We'll contact you within 24 hours to confirm your order
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" data-testid="contact-modal">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardContent className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Contact Us</h2>
                <button 
                  onClick={() => setShowContactForm(false)} 
                  data-testid="close-contact-modal-btn"
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name *</label>
                  <Input 
                    data-testid="contact-name-input"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <Input 
                    data-testid="contact-email-input"
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Subject *</label>
                  <Input 
                    data-testid="contact-subject-input"
                    required
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                    placeholder="What is this regarding?"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Message *</label>
                  <Textarea 
                    data-testid="contact-message-input"
                    required
                    rows={5}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                    placeholder="Enter your message..."
                  />
                </div>
                
                <Button 
                  data-testid="submit-contact-btn"
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white py-6 text-lg"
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