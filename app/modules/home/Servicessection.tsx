"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const [counters, setCounters] = useState([0, 0, 0, 0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Counter animation
  useEffect(() => {
    if (isVisible) {
      const targets = [12500, 99, 24, 12];
      const duration = 2000;
      const stepTime = 20;
      const steps = duration / stepTime;
      let current = [0, 0, 0, 0];
      const increments = targets.map(t => Math.ceil(t / steps));
      const interval = setInterval(() => {
        current = current.map((c, i) => Math.min(c + increments[i], targets[i]));
        setCounters([...current]);
        if (current.every((c, i) => c >= targets[i])) clearInterval(interval);
      }, stepTime);
      return () => clearInterval(interval);
    }
  }, [isVisible]);

  const services = [
    { id: 1, icon: "🔧", title: "Engine Diagnostics", tag: "Popular", desc: "Full engine scan & fault detection", price: "$49", duration: "30 min" },
    { id: 2, icon: "⚙️", title: "Oil Change", tag: "Essential", desc: "Synthetic oil + filter replacement", price: "$79", duration: "45 min" },
    { id: 3, icon: "🛞", title: "Brake Repair", tag: "Safety", desc: "Pads, rotors & calipers service", price: "$149", duration: "1.5 hrs" },
    { id: 4, icon: "❄️", title: "AC Service", tag: "Seasonal", desc: "Gas refill & leak fix", price: "$99", duration: "1 hr" },
    { id: 5, icon: "🔋", title: "Battery Check", tag: "Free", desc: "Test & replacement", price: "$59", duration: "20 min" },
    { id: 6, icon: "🎨", title: "Detailing", tag: "Luxury", desc: "Interior + exterior deep clean", price: "$129", duration: "2 hrs" },
    { id: 7, icon: "🚗", title: "Transmission", tag: "Expert", desc: "Fluid change & repair", price: "$299", duration: "3 hrs" },
    { id: 8, icon: "📋", title: "Inspection", tag: "Pre-purchase", desc: "128-point vehicle check", price: "$49", duration: "1 hr" },
  ];

  const stats = [
    { label: "Cars Serviced", suffix: "+", value: 12500 },
    { label: "Satisfaction", suffix: "%", value: 99 },
    { label: "Support", suffix: "/7", value: 24 },
    { label: "Warranty", suffix: "mo", value: 12 },
  ];

  return (
    <section ref={sectionRef} className="relative py-28 px-4 bg-black overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(255,50,50,0.08),transparent)]" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.3, 1], x: [0, 120, 0], y: [0, -80, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 w-80 h-80 bg-red-500/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, -100, 0], y: [0, 80, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 right-10 w-80 h-80 bg-orange-500/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-red-500/5 to-orange-500/5 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header with Image */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, type: "spring" }}
            className="flex-1"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 mb-5"
            >
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-red-400 text-sm font-mono tracking-wider">// PREMIUM SERVICES</span>
            </motion.div>
            <h2 className="text-5xl md:text-6xl font-bold text-white leading-tight">
              What We<br />
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
                  Offer for You
                </span>
                <motion.span
                  initial={{ width: 0 }}
                  animate={isVisible ? { width: "100%" } : {}}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="absolute -bottom-2 left-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 rounded-full"
                />
              </span>
            </h2>
          </motion.div>

          {/* High Quality Image with Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 30 }}
            animate={isVisible ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
            className="flex-1 flex justify-end"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl blur-lg opacity-30 group-hover:opacity-70 transition duration-500" />
              <div className="relative w-72 h-36 md:w-96 md:h-44 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=600&h=300&fit=crop"
                  alt="Luxury car mechanic working"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <motion.div
                  animate={{ x: ["0%", "100%"] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                  className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Row with Bounce */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-28"
        >
          {stats.map((s, idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0 }}
              animate={isVisible ? { scale: 1 } : {}}
              transition={{ delay: 0.35 + idx * 0.08, type: "spring", bounce: 0.5 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative group bg-white/5 backdrop-blur-md rounded-2xl p-6 text-center border border-white/10 hover:border-red-500/40 transition-all duration-300 overflow-hidden"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-10 -right-10 w-24 h-24 bg-red-500/10 rounded-full blur-xl"
              />
              <div className="relative z-10">
                <div className="text-4xl md:text-5xl font-bold text-white">
                  {s.value <= 100 ? counters[idx] : (counters[idx] / 1000).toFixed(1) + "k"}
                  {s.suffix}
                </div>
                <div className="text-gray-400 text-sm mt-2 uppercase tracking-wide">{s.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Services Grid – Full Animations */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7 mb-32">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + idx * 0.07, type: "spring", stiffness: 100 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-red-500/50 transition-all duration-300 overflow-hidden cursor-pointer"
            >
              {/* Animated Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/5 to-orange-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-red-500 to-orange-500 scale-y-0 group-hover:scale-y-100 transition-transform duration-400 origin-top" />
              
              <div className="flex justify-between items-start mb-4">
                <motion.div
                  whileHover={{ rotate: [0, -15, 15, -10, 10, 0], scale: 1.2 }}
                  transition={{ duration: 0.5 }}
                  className="text-5xl"
                >
                  {service.icon}
                </motion.div>
                <motion.span
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={isVisible ? { scale: 1, opacity: 1 } : {}}
                  transition={{ delay: 0.55 + idx * 0.07 }}
                  className="text-xs px-2.5 py-1 bg-red-500/20 text-red-400 rounded-full font-medium"
                >
                  {service.tag}
                </motion.span>
              </div>
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-red-400 transition-colors">{service.title}</h3>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">{service.desc}</p>
              <div className="flex justify-between items-center mt-4 pt-3 border-t border-white/10">
                <div>
                  <span className="text-red-400 font-bold text-lg">{service.price}</span>
                  <span className="text-gray-500 text-xs ml-1">/ {service.duration}</span>
                </div>
                <motion.button
                  whileHover={{ x: 6 }}
                  className="text-white text-sm opacity-0 group-hover:opacity-100 transition flex items-center gap-1"
                >
                  Book <span className="text-red-400">→</span>
                </motion.button>
              </div>
              {/* Shimmer Effect */}
              <motion.div
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.8 }}
                className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 pointer-events-none"
              />
            </motion.div>
          ))}
        </div>

        {/* CTA Banner with Floating Animation */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, type: "spring", bounce: 0.3 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-red-900/30 via-orange-900/30 to-yellow-900/30 p-10 text-center backdrop-blur-sm border border-white/10"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-4 right-4 text-4xl"
          >
            🚨
          </motion.div>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Need Emergency Repair?</h3>
          <p className="text-gray-200 mb-5">24/7 roadside assistance & same-day service available.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(239,68,68,0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-red-600 to-orange-600 text-white px-7 py-2.5 rounded-full font-semibold"
            >
              📞 Call Now: +92 324 4634990
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
              whileTap={{ scale: 0.95 }}
              className="border border-white/30 text-white px-7 py-2.5 rounded-full font-semibold backdrop-blur-sm"
            >
              📅 Book Online
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}