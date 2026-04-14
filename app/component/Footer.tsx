"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const footer = document.getElementById("footer");
    if (footer) observer.observe(footer);

    return () => {
      if (footer) observer.unobserve(footer);
    };
  }, []);

  const quickLinks = [
    { name: "Home", link: "/" },
    { name: "Cars", link: "/cars" },
    { name: "About Us", link: "/about" },
    { name: "Contact", link: "/contact" },
    { name: "FAQ", link: "/faq" },
  ];

  const services = [
    "Car Repair",
    "Car Wash",
    "Oil Change",
    "Tire Service",
    "AC Repair",
    "Paint & Body",
  ];

  const contactInfo = [
    { icon: "📍", text: "123 Main Street, Karachi, Pakistan" },
    { icon: "📞", text: "+92 3244634990" },
    { icon: "✉️", text: "info@speedzone.com" },
    { icon: "⏰", text: "Mon-Sat: 9AM - 8PM | Sun: 11AM - 5PM" },
  ];

  const socialLinks = [
    { name: "Facebook", icon: "📘", link: "#", color: "hover:bg-blue-600" },
    { name: "Instagram", icon: "📷", link: "#", color: "hover:bg-pink-600" },
    { name: "Twitter", icon: "🐦", link: "#", color: "hover:bg-sky-600" },
    { name: "YouTube", icon: "▶️", link: "#", color: "hover:bg-red-600" },
    { name: "WhatsApp", icon: "💬", link: "#", color: "hover:bg-green-600" },
    { name: "LinkedIn", icon: "🔗", link: "#", color: "hover:bg-blue-700" },
  ];

  const paymentMethods = ["💳 Visa", "💳 Mastercard", "📱 EasyPaisa", "📱 JazzCash", "🏦 Bank Transfer"];

  return (
    <footer id="footer" className="bg-gradient-to-b from-gray-900 to-black text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-3xl font-extrabold mb-4"
            >
              <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
                🏎️ SpeedZone
              </span>
            </motion.div>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Pakistan's most trusted luxury car dealership. Drive your dream car with SpeedZone.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.link}
                  initial={{ scale: 0 }}
                  animate={isVisible ? { scale: 1 } : {}}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className={`w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-xl transition-colors ${social.color}`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-xl font-bold mb-5 relative inline-block">
              Quick Links
              <motion.span
                initial={{ width: 0 }}
                animate={isVisible ? { width: "100%" } : {}}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="absolute -bottom-2 left-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-500"
              />
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + idx * 0.03 }}
                  whileHover={{ x: 5 }}
                >
                  <Link href={link.link} className="text-gray-400 hover:text-red-400 transition">
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-xl font-bold mb-5 relative inline-block">
              Our Services
              <motion.span
                initial={{ width: 0 }}
                animate={isVisible ? { width: "100%" } : {}}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="absolute -bottom-2 left-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-500"
              />
            </h3>
            <ul className="space-y-2">
              {services.map((service, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + idx * 0.03 }}
                  whileHover={{ x: 5 }}
                  className="text-gray-400"
                >
                  {service}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-xl font-bold mb-5 relative inline-block">
              Get in Touch
              <motion.span
                initial={{ width: 0 }}
                animate={isVisible ? { width: "100%" } : {}}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute -bottom-2 left-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-500"
              />
            </h3>
            <ul className="space-y-3">
              {contactInfo.map((info, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + idx * 0.05 }}
                  className="flex items-start gap-3 text-gray-400"
                >
                  <span className="text-xl">{info.icon}</span>
                  <span>{info.text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="border-t border-b border-gray-800 py-8 mb-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">Subscribe to Our Newsletter</h3>
              <p className="text-gray-400">Get latest offers, new arrivals & exclusive deals</p>
            </div>
            <div className="flex w-full md:w-auto gap-3">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 md:w-80 px-4 py-3 rounded-full bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-red-500"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 rounded-full font-semibold"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Payment Methods & Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-3"
          >
            {paymentMethods.map((method, idx) => (
              <motion.span
                key={idx}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-300"
              >
                {method}
              </motion.span>
            ))}
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ delay: 0.7 }}
            className="text-gray-500 text-sm text-center"
          >
            &copy; {new Date().getFullYear()} SpeedZone. All rights reserved. | Designed with 🏎️
          </motion.div>
        </div>
      </div>
    </footer>
  );
}