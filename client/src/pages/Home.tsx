import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MessageCircle, Zap, MapPin, Clock, Star, ChevronRight, Menu, X } from "lucide-react";
import { useState } from "react";

/**
 * RapidSite Studio - Portfolio Website
 * Design Philosophy: Dynamic Energy with Dark Gradient Sophistication
 * Colors: Dark navy (#0F0F1E), Red (#FF3333), Blue (#0066FF), White (#FFFFFF)
 * Typography: Sora for headings (modern, geometric), Inter for body (readable)
 */

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "" });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Hi RapidSite Studio! I'm interested in your services. My name is ${formData.name} and my phone is ${formData.phone}`;
    const whatsappLink = `https://wa.me/919003279815?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappLink, "_blank");
  };

  const portfolioItems = [
    {
      id: 1,
      name: "PowerFit Gym",
      category: "Fitness",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663487810974/VGi3kyRPP5vjRsLxz8h7MQ/gym-demo-nxAXUtWmUyftdUkx2hwkGL.webp",
      description: "Modern gym website with class schedules, membership plans, and WhatsApp integration",
      liveUrl: "https://gym2-omega.vercel.app/"
    },
    {
      id: 2,
      name: "Savora Restaurant",
      category: "Restaurant",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663487810974/VGi3kyRPP5vjRsLxz8h7MQ/restaurant-demo-FKZDwhzToMzqpysJXDgrVi.webp",
      description: "Elegant restaurant website with menu, reservations, and online ordering via WhatsApp",
      liveUrl: "https://blushberry-in.vercel.app/"
    },
    {
      id: 3,
      name: "Luxe Beauty Salon",
      category: "Salon",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663487810974/VGi3kyRPP5vjRsLxz8h7MQ/salon-demo-jJTb9UyybkodjrxZWcVU8o.webp",
      description: "Premium salon website with services, stylist gallery, and booking system",
      liveUrl: "https://blushberry-in.vercel.app/"
    }
  ];

  const services = [
    {
      icon: "🌐",
      title: "Business Website Creation",
      description: "Custom-built websites tailored to your business needs with modern design and fast performance"
    },
    {
      icon: "💬",
      title: "WhatsApp Integration",
      description: "Direct WhatsApp buttons and chat integration for instant customer communication"
    },
    {
      icon: "📍",
      title: "Google Maps Integration",
      description: "Embedded maps, location details, and directions for easy customer navigation"
    },
    {
      icon: "⚡",
      title: "Fast Delivery",
      description: "Get your website live in just 2-3 days with zero compromises on quality"
    }
  ];

  const pricingPlans = [
    {
      name: "Basic",
      price: "₹999",
      features: ["5 Pages", "Mobile Responsive", "Contact Form", "Basic SEO", "1 Month Support"]
    },
    {
      name: "Standard",
      price: "₹1999",
      features: ["10 Pages", "Mobile Responsive", "WhatsApp Integration", "Google Maps", "Advanced SEO", "3 Months Support"],
      popular: true
    },
    {
      name: "Premium",
      price: "₹2999",
      features: ["Unlimited Pages", "Mobile Responsive", "WhatsApp Integration", "Google Maps", "Advanced SEO", "Online Booking", "6 Months Support"]
    }
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      business: "FitZone Gym",
      text: "RapidSite Studio built my gym website in just 3 days! The WhatsApp integration has increased my inquiries by 40%. Highly recommended!",
      rating: 5
    },
    {
      name: "Priya Sharma",
      business: "The Spice Route Restaurant",
      text: "Amazing work! My restaurant website looks premium and professional. The online ordering system via WhatsApp is a game-changer.",
      rating: 5
    },
    {
      name: "Neha Patel",
      business: "Glamour Salon",
      text: "Best investment for my salon! The booking system and portfolio showcase have brought in so many new clients. Worth every penny!",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-[#0F0F1E] text-[#E0E0E0]">
      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919003279815?text=Hi%20RapidSite%20Studio%21%20I%27m%20interested%20in%20your%20services"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-50"
      >
        <MessageCircle className="w-8 h-8 text-white" />
      </a>

      {/* Navigation */}
      <nav className="sticky top-0 bg-[rgba(15,15,30,0.95)] backdrop-blur-md z-40 border-b border-[rgba(255,51,51,0.1)]">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img
              src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663487810974/HYpUuRlBMDDYLxFp.webp"
              alt="RapidSite Studio Logo"
              className="w-14 h-14"
            />
            <span className="font-bold text-xl text-white hidden sm:inline">RapidSite Studio</span>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#FF3333]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 items-center">
            <a href="#services" className="hover:text-[#FF3333] transition-colors">Services</a>
            <a href="#portfolio" className="hover:text-[#FF3333] transition-colors">Portfolio</a>
            <a href="#pricing" className="hover:text-[#FF3333] transition-colors">Pricing</a>
            <a href="#contact" className="hover:text-[#FF3333] transition-colors">Contact</a>
            <a
              href="https://wa.me/919003279815?text=Hi%20RapidSite%20Studio%21%20I%27m%20interested%20in%20your%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#FF3333] text-white px-6 py-2 rounded-lg hover:bg-[#FF6666] transition-colors"
            >
              Contact on WhatsApp
            </a>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#1A1A2E] border-t border-[#2A2A3E] p-4 space-y-4">
            <a href="#services" className="block hover:text-[#FF3333] transition-colors">Services</a>
            <a href="#portfolio" className="block hover:text-[#FF3333] transition-colors">Portfolio</a>
            <a href="#pricing" className="block hover:text-[#FF3333] transition-colors">Pricing</a>
            <a href="#contact" className="block hover:text-[#FF3333] transition-colors">Contact</a>
            <a
              href="https://wa.me/919003279815?text=Hi%20RapidSite%20Studio%21%20I%27m%20interested%20in%20your%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-[#FF3333] text-white px-6 py-2 rounded-lg hover:bg-[#FF6666] transition-colors text-center"
            >
              Contact on WhatsApp
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663487810974/VGi3kyRPP5vjRsLxz8h7MQ/hero-bg-WUVSxBwgVutxk4yFnpkAuh.webp')"
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              We Build Websites That Bring You Customers
            </h1>
            <p className="text-lg md:text-xl text-[#A0A0B0] mb-8">
              Helping local businesses grow online with modern, mobile-friendly websites. Fast delivery, WhatsApp integration, and proven results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#portfolio"
                className="bg-[#8d2a2a] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#a63333] transition-all hover:shadow-lg hover:-translate-y-1"
              >
                View Demo
              </a>
              <a
                href="https://wa.me/919003279815?text=Hi%20RapidSite%20Studio%21%20I%27m%20interested%20in%20your%20services"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#20BA5A] transition-all hover:shadow-lg hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} />
                Contact on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24 bg-[#1A1A2E]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">About RapidSite Studio</h2>
            <div className="text-[#A0A0B0] mb-4 text-lg space-y-3">
              <p>RapidSite Studio</p>
              <p>A student-led web development team focused on creating powerful, visually stunning websites for startups and small businesses.</p>
              <p>We turn ideas into professional digital experiences that drive growth.</p>
              <p>⚡ Fast | 🎯 Strategic | 💼 Professional</p>
              <p>Let's build your online presence</p>
            </div>
            <p className="text-[#A0A0B0] text-lg">
              My focus is on results, not just beautiful designs. Every website I build is optimized for lead generation, customer engagement, and business growth. Fast delivery, transparent pricing, and dedicated support are my promises to you.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Services</h2>
            <div className="w-16 h-1 bg-[#FF3333] mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-[#1A1A2E] border border-[#2A2A3E] rounded-lg p-8 hover:border-[#FF3333] transition-all hover:shadow-lg hover:-translate-y-1 group"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-[#A0A0B0]">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-16 md:py-24 bg-[#1A1A2E]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Portfolio</h2>
            <p className="text-[#A0A0B0] mb-4">Check out these demo websites I've built for local businesses</p>
            <div className="w-16 h-1 bg-[#FF3333] mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {portfolioItems.map((item) => (
              <div
                key={item.id}
                className="bg-[#0F0F1E] border border-[#2A2A3E] rounded-lg overflow-hidden hover:border-[#FF3333] transition-all hover:shadow-lg hover:-translate-y-2 group"
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <span className="text-[#FF3333] text-sm font-semibold">{item.category}</span>
                  <h3 className="text-xl font-bold text-white mt-2 mb-2">{item.name}</h3>
                  <p className="text-[#A0A0B0] text-sm mb-4">{item.description}</p>
                  <a
                    href={item.liveUrl}
                    target={item.liveUrl !== "#" ? "_blank" : undefined}
                    rel={item.liveUrl !== "#" ? "noopener noreferrer" : undefined}
                    className="text-[#FF3333] font-semibold flex items-center gap-2 hover:gap-3 transition-all"
                  >
                    View Live <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
            <p className="text-[#A0A0B0] mb-4">Choose the perfect plan for your business</p>
            <div className="w-16 h-1 bg-[#FF3333] mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`rounded-lg p-8 transition-all ${
                  plan.popular
                    ? "bg-[#FF3333] text-white border-2 border-[#FF3333] transform scale-105"
                    : "bg-[#1A1A2E] border border-[#2A2A3E] text-[#E0E0E0] hover:border-[#FF3333]"
                }`}
              >
                {plan.popular && (
                  <span className="bg-white text-[#FF3333] px-3 py-1 rounded-full text-sm font-bold mb-4 inline-block">
                    Most Popular
                  </span>
                )}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold mb-6">{plan.price}</div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className={plan.popular ? "text-white" : "text-[#FF3333]"}>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="https://wa.me/919003279815?text=Hi%20RapidSite%20Studio%21%20I%27m%20interested%20in%20your%20services"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3 rounded-lg font-semibold transition-all text-center block ${
                    plan.popular
                      ? "bg-white text-[#FF3333] hover:bg-gray-100"
                      : "bg-[#FF3333] text-white hover:bg-[#FF6666]"
                  }`}
                >
                  Get Started
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-[#1A1A2E]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What Clients Say</h2>
            <div className="w-16 h-1 bg-[#FF3333] mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-[#0F0F1E] border border-[#2A2A3E] rounded-lg p-8 hover:border-[#FF3333] transition-all"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-[#FF3333] text-[#FF3333]" />
                  ))}
                </div>
                <p className="text-[#A0A0B0] mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-white">{testimonial.name}</p>
                  <p className="text-[#FF3333] text-sm">{testimonial.business}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Grow Your Business?</h2>
              <p className="text-[#A0A0B0]">Get in touch with us today. We'll respond within 2 hours.</p>
            </div>

            <div className="bg-[#1A1A2E] border border-[#2A2A3E] rounded-lg p-8 mb-8">
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label className="block text-white font-semibold mb-2">Your Name</label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    placeholder="Enter your name"
                    required
                    className="bg-[#0F0F1E] border-[#2A2A3E] text-white placeholder-[#404060]"
                  />
                </div>
                <div>
                  <label className="block text-white font-semibold mb-2">Your Phone</label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    placeholder="Enter your phone number"
                    required
                    className="bg-[#0F0F1E] border-[#2A2A3E] text-white placeholder-[#404060]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#FF3333] text-white py-3 rounded-lg font-semibold hover:bg-[#FF6666] transition-all hover:shadow-lg"
                >
                  Send Message on WhatsApp
                </button>
              </form>
            </div>

            <div className="grid md:grid-cols-2 gap-8 text-center">
              <div>
                <div className="text-[#FF3333] mb-2">
                  <MessageCircle size={32} className="mx-auto" />
                </div>
                <p className="font-semibold text-white mb-2">WhatsApp</p>
                <a
                  href="https://wa.me/919003279815"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A0A0B0] hover:text-[#FF3333] transition-colors"
                >
                  +91 9003279815
                </a>
              </div>
              <div>
                <div className="text-[#FF3333] mb-2">
                  <MessageCircle size={32} className="mx-auto" />
                </div>
                <p className="font-semibold text-white mb-2">Email</p>
                <a
                  href="mailto:srathish575@gmail.com"
                  className="text-[#A0A0B0] hover:text-[#FF3333] transition-colors"
                >
                  srathish575@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A2E] border-t border-[#2A2A3E] py-8">
        <div className="container mx-auto px-4 text-center text-[#A0A0B0]">
          <p>&copy; 2024 RapidSite Studio. All rights reserved.</p>
          <p className="text-sm mt-2">Building websites that bring you customers</p>
        </div>
      </footer>
    </div>
  );
}
