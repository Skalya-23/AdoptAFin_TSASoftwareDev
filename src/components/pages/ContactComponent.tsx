"use client"

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Anchor, Shell, Fish, ChevronRight, Waves, Heart } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    quote: "As a marine biologist, partnering with this initiative has opened my eyes to the incredible impact community-driven conservation can have on our oceans.",
    author: "Dr. Peter Girguis",
    role: "Marine Biologist, Harvard University",
    year: "2024",
    image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    quote: "The dedication to marine conservation here is inspiring. Every day, we're making real progress in protecting these amazing creatures.",
    author: "Abed S.",
    role: "University of Washington, Seattle",
    year: "2024",
    image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    quote: "The passion and commitment I've witnessed in this community gives me hope for the future of our oceans.",
    author: "Kavini R.",
    role: "University of Alabama & Cascadia Professor",
    year: "2024",
    image: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400"
  }
];

const partnerships = [
  {
    name: "NOAA",
    logo: "https://upload.wikimedia.org/wikipedia/commons/7/79/NOAA_logo.svg",
    description: "National Oceanic and Atmospheric Administration",
    url: "https://www.noaa.gov/"
  },
  {
    name: "Marine Stewardship Council",
    logo: "https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=200",
    description: "Global Certification for Sustainable Fishing",
    url: "https://www.msc.org/"
  }
];

function ContactComponent() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const contactSectionRef = useRef<HTMLDivElement | null>(null);
  const [isHighlighted, setIsHighlighted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.location.href = `mailto:contact@adoptafin.org?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(formData.message)}`;
  };

  const scrollToContact = () => {
    if (contactSectionRef.current) {
      contactSectionRef.current.scrollIntoView({
        behavior: 'smooth', 
        block: 'start' 
      });
      
      setIsHighlighted(true);
      setTimeout(() => setIsHighlighted(false), 1500);
    }
  };

  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const
      }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-cyan-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute w-full h-full opacity-20"
          style={{
            backgroundImage: 'url("https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=1920")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-blue-900/70 to-cyan-900/60" />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute left-10 top-1/4"
        >
          <Shell className="w-16 h-16 text-cyan-300/30" />
        </motion.div>
        
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -15, 0],
            rotate: [0, -10, 10, 0]
          }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute right-20 top-1/3"
        >
          <Fish className="w-20 h-20 text-blue-300/25" />
        </motion.div>
        
        <motion.div
          animate={{
            y: [0, 25, 0],
            rotate: [0, 15, -15, 0]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute left-1/4 bottom-1/4"
        >
          <Anchor className="w-14 h-14 text-slate-300/20" />
        </motion.div>
        
        <motion.div
          animate={{
            x: [0, -25, 0],
            y: [0, 20, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute right-1/3 bottom-1/3"
        >
          <Waves className="w-18 h-18 text-cyan-400/30" />
        </motion.div>
      </div>

      <div className="relative z-10 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          
          {/* Hero Section */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center mb-20"
          >
            <motion.div
              variants={fadeInUpVariants}
              className="mb-6"
            >
              <Heart className="w-16 h-16 text-cyan-400 mx-auto mb-4" />
            </motion.div>
            <motion.h1
              variants={fadeInUpVariants}
              className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight"
            >
              Voices of Our 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                {" "}Advocates
              </span>
            </motion.h1>
            <motion.p
              variants={fadeInUpVariants}
              className="text-xl text-cyan-100 max-w-3xl mx-auto leading-relaxed"
            >
              Join our community of marine conservation champions working together to protect our ocean&apos;s most magnificent creatures
            </motion.p>
          </motion.div>

          {/* Testimonials Grid */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeInUpVariants}
                whileHover={{ 
                  y: -10,
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500"
              >
                <div className="flex flex-col h-full">
                  <motion.div 
                    className="mb-6 mx-auto"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-20 h-20 rounded-full overflow-hidden border-3 border-cyan-400 shadow-lg">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.author}
                        className="w-full h-full object-cover"
                        width={80}
                        height={80}
                      />
                    </div>
                  </motion.div>
                  <div className="flex-grow">
                    <p className="text-white/90 italic mb-6 text-lg leading-relaxed">
                      &apos;{testimonial.quote}&apos;
                    </p>
                  </div>
                  <div className="mt-auto">
                    <p className="text-cyan-400 font-semibold">
                      {testimonial.author}
                    </p>
                    <p className="text-cyan-300/80 text-sm">
                      {testimonial.role} • {testimonial.year}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Partnerships Section */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            className="mb-24"
          >
            <motion.h2
              variants={fadeInUpVariants}
              className="text-4xl md:text-5xl font-bold text-white mb-12 text-center"
            >
              Our Trusted
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                {" "}Partners
              </span>
            </motion.h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {partnerships.map((partner, index) => (
                <motion.a
                  key={index}
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={fadeInUpVariants}
                  whileHover={{ 
                    y: -8,
                    scale: 1.03,
                    transition: { duration: 0.3 }
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-2xl hover:shadow-cyan-500/30 transition-all duration-500 group cursor-pointer"
                >
                  <div className="flex items-center gap-6">
                    <motion.div 
                      className="w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden bg-white/20 p-2"
                      whileHover={{ rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Image
                        src={partner.logo}
                        alt={partner.name}
                        className="w-full h-full object-contain"
                        width={80}
                        height={80}
                      />
                    </motion.div>
                    <div className="flex-grow">
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors duration-300">
                        {partner.name}
                      </h3>
                      <p className="text-white/80 group-hover:text-white transition-colors duration-300">
                        {partner.description}
                      </p>
                      <div className="mt-3 flex items-center text-cyan-400 transition-opacity duration-300">
                        <span className="mr-2">Visit website</span>
                        <motion.div
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1.5 }}
                        >
                          <ChevronRight size={16} />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Volunteer Section */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            className="mb-32"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                variants={fadeInUpVariants}
                className="order-2 lg:order-1"
              >
                <motion.h2
                  variants={fadeInUpVariants}
                  className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight"
                >
                  Ready to Make a
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                    {" "}Difference?
                  </span>
                </motion.h2>
                <motion.p
                  variants={fadeInUpVariants}
                  className="text-xl text-cyan-100 mb-10 leading-relaxed"
                >
                  Join our dedicated team of marine conservation volunteers and help us protect the ocean&apos;s most vulnerable species. Together, we can create lasting change for future generations.
                </motion.p>
                <motion.button
                  onClick={scrollToContact}
                  variants={fadeInUpVariants}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 20px 40px rgba(34, 211, 238, 0.4)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full text-xl font-bold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 shadow-2xl"
                >
                  <Heart className="mr-3 h-6 w-6" />
                  Volunteer Now!
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="ml-3"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </motion.div>
                </motion.button>
              </motion.div>
              <motion.div 
                variants={fadeInUpVariants}
                className="order-1 lg:order-2 relative"
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.5 }}
                  className="relative h-[400px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl"
                >
                  <Image
                    src="https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Marine Conservation Volunteer"
                    className="w-full h-full object-cover"
                    width={800}
                    height={600}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="absolute bottom-6 left-6 right-6"
                  >
                    <p className="text-white text-lg font-semibold">
                      Join our mission to protect marine life
                    </p>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
          
          {/* Contact Section */}
          <motion.div 
            ref={contactSectionRef}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className={`rounded-3xl p-8 transition-all duration-500 ${isHighlighted ? 'ring-4 ring-cyan-400 shadow-2xl shadow-cyan-400/50' : ''}`}
            id="contact"
          >
            <div className="text-center mb-16">
              <motion.h2 
                variants={fadeInUpVariants}
                className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-6"
              >
                Get in Touch
              </motion.h2>
              <motion.p 
                variants={fadeInUpVariants}
                className="text-xl text-cyan-100 max-w-3xl mx-auto leading-relaxed"
              >
                Have questions about marine conservation or want to learn more about our adoption program? 
                We&apos;d love to hear from you and welcome you to our community!
              </motion.p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 max-w-6xl mx-auto">
              <motion.div 
                variants={fadeInUpVariants}
                whileHover={{ y: -5 }}
                className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500"
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-white font-semibold mb-3">Name</label>
                      <input
                        type="text"
                        id="name"
                        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-white font-semibold mb-3">Email</label>
                      <input
                        type="email"
                        id="email"
                        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-white font-semibold mb-3">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                      placeholder="What's this about?"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-white font-semibold mb-3">Message</label>
                    <textarea
                      id="message"
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300 resize-none"
                      placeholder="Tell us about your interest in marine conservation..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: "0 15px 30px rgba(34, 211, 238, 0.4)"
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-4 px-8 rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 shadow-xl"
                  >
                    <span className="flex items-center justify-center gap-3 text-lg">
                      <Send size={20} />
                      Send Message
                    </span>
                  </motion.button>
                </form>
              </motion.div>

              <motion.div 
                variants={fadeInUpVariants}
                className="space-y-8"
              >
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500"
                >
                  <h3 className="text-3xl text-white font-bold mb-8">Contact Information</h3>
                  <div className="space-y-6">
                    <motion.div 
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-all duration-300"
                    >
                      <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-3 rounded-full">
                        <Mail className="text-white" size={24} />
                      </div>
                      <div>
                        <p className="text-white font-semibold">Email</p>
                        <a href="mailto:contact@adoptafin.org" className="text-cyan-300 hover:text-cyan-400 transition-colors text-lg">
                          contact@adoptafin.org
                        </a>
                      </div>
                    </motion.div>
                    <motion.div 
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-all duration-300"
                    >
                      <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-3 rounded-full">
                        <Phone className="text-white" size={24} />
                      </div>
                      <div>
                        <p className="text-white font-semibold">Phone</p>
                        <a href="tel:+14253548582" className="text-cyan-300 hover:text-cyan-400 transition-colors text-lg">
                          +1 (425) 354-8582
                        </a>
                      </div>
                    </motion.div>
                    <motion.div 
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-all duration-300"
                    >
                      <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-3 rounded-full">
                        <MapPin className="text-white" size={24} />
                      </div>
                      <div>
                        <p className="text-white font-semibold">Location</p>
                        <p className="text-cyan-100 text-lg">
                          4430 Strumme Rd, Bothell
                          <br />Washington, 98012
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -5 }}
                  className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500"
                >
                  <h3 className="text-2xl text-white font-bold mb-6">Office Hours</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-cyan-100">Monday - Friday</span>
                      <span className="text-cyan-300 font-semibold">9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-cyan-100">Saturday</span>
                      <span className="text-cyan-300 font-semibold">10:00 AM - 4:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center text-white/60">
                      <span>Sunday</span>
                      <span>Closed</span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default ContactComponent;