"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function CarRepairSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const [animatedPrices, setAnimatedPrices] = useState([0, 0, 0, 0, 0, 0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const targets = [49, 79, 149, 99, 59, 299];
      const duration = 1500;
      const stepTime = 20;
      const steps = duration / stepTime;
      let current = [0, 0, 0, 0, 0, 0];
      const increments = targets.map(t => Math.ceil(t / steps));
      const interval = setInterval(() => {
        current = current.map((c, i) => Math.min(c + increments[i], targets[i]));
        setAnimatedPrices([...current]);
        if (current.every((c, i) => c >= targets[i])) clearInterval(interval);
      }, stepTime);
      return () => clearInterval(interval);
    }
  }, [isVisible]);

  const repairServices = [
    { name: "Engine Diagnostics", price: 49, icon: "🔍", duration: "30 min" },
    { name: "Oil Change", price: 79, icon: "🛢️", duration: "30 min" },
    { name: "Brake Service", price: 149, icon: "🛞", duration: "1.5 hrs" },
    { name: "AC Recharge", price: 99, icon: "❄️", duration: "1 hr" },
    { name: "Battery Replacement", price: 59, icon: "🔋", duration: "20 min" },
    { name: "Transmission", price: 299, icon: "⚙️", duration: "3 hrs" },
  ];

  return (
    <section ref={sectionRef} className="relative py-24 px-4 bg-gradient-to-br from-red-950/80 via-gray-900 to-red-950/80 overflow-hidden">
      {/* Dark + Red gradient background overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-red-950/30" />

      {/* Floating glow orbs - red theme */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.4, 1], x: [0, 120, 0], y: [0, -60, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 w-80 h-80 bg-red-600/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], x: [0, -100, 0], y: [0, 80, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 right-10 w-80 h-80 bg-orange-600/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 bg-red-500/30 rounded-full text-red-300 text-sm font-mono mb-4 backdrop-blur-sm">
            // PRECISION REPAIR
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Expert Car <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">Repair</span>
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-red-400 to-orange-500 mx-auto mt-4 mb-6" />
          <p className="text-gray-300 max-w-xl mx-auto">
            Factory-trained technicians, genuine parts, and 12-month warranty.
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left side – Services list */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-red-500 rounded-full" /> Our Services
            </h3>
            <div className="space-y-3">
              {repairServices.map((service, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + idx * 0.07 }}
                  whileHover={{ x: 5 }}
                  className="group flex items-center justify-between bg-black/40 backdrop-blur-sm rounded-xl p-3 border border-white/10 hover:border-red-500/60 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{service.icon}</div>
                    <div>
                      <div className="font-medium text-white text-sm">{service.name}</div>
                      <div className="text-xs text-gray-400">{service.duration}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-lg font-bold text-red-400">${animatedPrices[idx]}</div>
                    <div className="w-0 group-hover:w-6 overflow-hidden transition-all duration-300 text-red-400">→</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 mt-6 pt-4 border-t border-white/10">
              {["✓ Certified Techs", "✓ 12-Month Warranty", "✓ Free Inspection", "✓ OEM Parts"].map((badge, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.6 + i * 0.05 }}
                  className="text-xs px-3 py-1 bg-white/5 rounded-full text-gray-300"
                >
                  {badge}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Right side – Booking form with image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative"
          >
            <div className="relative bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-red-500/30 shadow-2xl">
              {/* Decorative image */}
              <div className="relative h-32 md:h-40 rounded-xl overflow-hidden mb-6">
                <img
                  src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=600&h=200&fit=crop"
                  alt="Car repair shop"
                  className="w-full h-full object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).src = "https://placehold.co/600x200/333/red?text=Car+Repair"; }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
                <div className="absolute bottom-3 left-4">
                  <div className="text-white font-bold text-lg">Book a Repair</div>
                  <div className="text-gray-200 text-xs">Quick & easy – we'll get back within 1 hour</div>
                </div>
              </div>

              {/* Form */}
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Your full name"
                  className="w-full bg-black/60 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-400 focus:outline-none focus:border-red-500 transition"
                />
                <input
                  type="tel"
                  placeholder="Phone number"
                  className="w-full bg-black/60 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-400 focus:outline-none focus:border-red-500 transition"
                />
                <div className="flex gap-3">
                  <select className="flex-1 bg-black/60 border border-white/20 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-red-500">
                    <option>Select service</option>
                    {repairServices.map((s, idx) => (
                      <option key={idx}>{s.name}</option>
                    ))}
                  </select>
                  <input type="date" className="flex-1 bg-black/60 border border-white/20 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-red-500" />
                </div>
                <textarea
                  placeholder="Additional info (car model, issue, etc.)"
                  rows={3}
                  className="w-full bg-black/60 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-400 focus:outline-none focus:border-red-500"
                />
                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(239,68,68,0.5)" }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-red-600 to-orange-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 mt-2"
                >
                  <span>📅</span> Request Appointment
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}