"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const stats = [
    { number: "500+", label: "Cars Sold", icon: "🚗", color: "red" },
    { number: "50+", label: "Car Models", icon: "🏎️", color: "blue" },
    { number: "1000+", label: "Happy Clients", icon: "😊", color: "green" },
    { number: "24/7", label: "Customer Support", icon: "🛠️", color: "purple" },
    { number: "10+", label: "Years Experience", icon: "🏆", color: "yellow" },
    { number: "100%", label: "Satisfaction", icon: "⭐", color: "pink" },
  ];

  const features = [
    { title: "Premium Quality Cars", desc: "Only the best luxury and sports cars from top brands", icon: "⭐" },
    { title: "Best Price Guarantee", desc: "Competitive prices with easy EMI options available", icon: "💰" },
    { title: "Free Test Drive", desc: "Experience the thrill before you make a decision", icon: "🏁" },
    { title: "Extended Warranty", desc: "Comprehensive warranty on all our vehicles", icon: "🔧" },
    { title: "Free Insurance", desc: "1 year free insurance on every purchase", icon: "🛡️" },
    { title: "24/7 Roadside Assistance", desc: "We're always there when you need us", icon: "🚨" },
  ];

  const teamMembers = [
    { name: "James Carter", role: "CEO & Founder", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop", desc: "10+ years experience in auto industry" },
    { name: "Sarah Mitchell", role: "Sales Director", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop", desc: "Expert in luxury car sales" },
    { name: "Michael Torres", role: "Head Mechanic", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop", desc: "Certified automotive engineer" },
  ];

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1 bg-red-500/20 rounded-full text-red-400 text-sm font-semibold mb-4">
              ⭐ About SpeedZone ⭐
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-red-500 via-blue-500 to-red-500 bg-clip-text text-transparent">
                Welcome to SpeedZone
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-blue-500 mx-auto rounded-full mb-6"></div>
            <p className="text-gray-300 max-w-3xl mx-auto text-lg">
              Pakistan's most trusted luxury car dealership with over 10 years of excellence
            </p>
          </motion.div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Left Side - Image & Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/Luxury.png"
                alt="Luxury Car Showroom"
                width={700}
                height={400}
                className="object-cover rounded-xl mx-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-bold text-xl">Luxury Car Showroom</p>
                <p className="text-gray-300">Karachi, Pakistan</p>
              </div>
            </div>
            
            <div className="bg-gray-800/50 rounded-2xl p-6 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-white mb-3">Our Story</h3>
              <p className="text-gray-300 leading-relaxed">
                Founded in 2014, SpeedZone has grown from a small dealership to Pakistan's 
                premier destination for luxury and sports cars. We're passionate about cars 
                and even more passionate about our customers.
              </p>
            </div>
          </motion.div>

          {/* Right Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-r from-red-600/20 to-blue-600/20 rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-white mb-4">Why Choose SpeedZone?</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                We don't just sell cars — we deliver dreams. Every vehicle in our inventory 
                undergoes rigorous quality checks to ensure you get nothing but the best.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Our team of automotive experts is here to guide you through every step, 
                from selection to financing to after-sales support.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + idx * 0.05 }}
                  whileHover={{ scale: 1.05, y: -3 }}
                  className="bg-gray-800 rounded-xl p-4 cursor-pointer"
                >
                  <div className="text-3xl mb-2">{feature.icon}</div>
                  <h4 className="text-white font-semibold mb-1">{feature.title}</h4>
                  <p className="text-gray-400 text-sm">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-center text-white mb-10">Our Achievements</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ scale: 0 }}
                animate={isVisible ? { scale: 1 } : {}}
                transition={{ delay: 0.6 + idx * 0.05, type: "spring" }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-5 text-center border border-white/10"
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-white mb-1">{stat.number}</div>
                <div className="text-gray-400 text-xs">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-red-900/30 to-gray-900 rounded-2xl p-8"
          >
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-2xl font-bold text-white mb-3">Our Mission</h3>
            <p className="text-gray-300 leading-relaxed">
              To provide the highest quality luxury vehicles with transparent pricing, 
              exceptional customer service, and a buying experience that exceeds expectations.
            </p>
            <ul className="mt-4 space-y-2">
              <li className="text-gray-300">✓ 100% Transparency</li>
              <li className="text-gray-300">✓ Best Customer Service</li>
              <li className="text-gray-300">✓ Quality Assurance</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-blue-900/30 to-gray-900 rounded-2xl p-8"
          >
            <div className="text-5xl mb-4">👁️</div>
            <h3 className="text-2xl font-bold text-white mb-3">Our Vision</h3>
            <p className="text-gray-300 leading-relaxed">
              To become Pakistan's most trusted and preferred luxury car dealership, 
              known for integrity, excellence, and creating unforgettable driving experiences.
            </p>
            <ul className="mt-4 space-y-2">
              <li className="text-gray-300">✓ Market Leader by 2026</li>
              <li className="text-gray-300">✓ 5 New Showrooms</li>
              <li className="text-gray-300">✓ Digital Transformation</li>
            </ul>
          </motion.div>
        </div>

        {/* Team Section - with images instead of icons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-center text-white mb-10">Meet Our Team</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1 + idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-gray-800 rounded-2xl p-6 text-center"
              >
                <div className="flex justify-center mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full object-cover border-4 border-red-500/50 shadow-lg"
                  />
                </div>
                <h4 className="text-xl font-bold text-white mb-1">{member.name}</h4>
                <p className="text-red-400 mb-3">{member.role}</p>
                <p className="text-gray-400 text-sm">{member.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.1 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-red-600/20 to-blue-600/20 rounded-3xl p-8 md:p-12">
            <h3 className="text-3xl font-bold text-white mb-4">Ready to Drive Your Dream Car?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Visit our showroom or book a test drive today. Our team is ready to help you find the perfect car.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-red-600 text-white px-8 py-3 rounded-full font-semibold"
              >
                Book Test Drive 🏁
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-blue-500 text-blue-400 px-8 py-3 rounded-full font-semibold hover:bg-blue-500/10"
              >
                Contact Us 📞
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}