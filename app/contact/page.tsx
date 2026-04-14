"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export default function ContactSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! We will contact you soon.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const contactInfo = [
    { icon: "📍", title: "Visit Us", detail: "123 Main Street, Karachi, Pakistan", link: null },
    { icon: "📞", title: "Call Us", detail: "+92 324 4634990", link: "tel:+923244634990" },
    { icon: "✉️", title: "Email Us", detail: "info@speedzone.com", link: "mailto:info@speedzone.com" },
    { icon: "⏰", title: "Working Hours", detail: "Mon-Sat: 9AM - 8PM | Sun: 11AM - 5PM", link: null },
  ];

  const socialLinks = [
    { name: "Facebook", icon: "📘", link: "#", color: "from-blue-600 to-blue-800" },
    { name: "Instagram", icon: "📷", link: "#", color: "from-pink-500 to-purple-600" },
    { name: "Twitter", icon: "🐦", link: "#", color: "from-sky-500 to-blue-700" },
    { name: "YouTube", icon: "▶️", link: "#", color: "from-red-600 to-red-800" },
    { name: "WhatsApp", icon: "💬", link: "#", color: "from-green-500 to-green-700" },
    { name: "LinkedIn", icon: "🔗", link: "#", color: "from-blue-700 to-blue-900" },
  ];

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1 bg-blue-500/20 rounded-full text-blue-400 text-sm font-semibold mb-4">
              📞 Get In Touch 📞
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-500 via-red-500 to-blue-500 bg-clip-text text-transparent">
                Contact Us
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-red-500 mx-auto rounded-full mb-6"></div>
            <p className="text-gray-300 max-w-2xl mx-auto text-lg">
              We'd love to hear from you. Reach out for any inquiries or to book a test drive.
            </p>
          </motion.div>
        </div>

        {/* Main Grid: Form + Info */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-gray-300 mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
                  placeholder="Nawazish Ali"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
                  placeholder="nawazish@example.com"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
                  placeholder="+92 324 4634990"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
                  placeholder="Tell us about your car needs..."
                ></textarea>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-red-600 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition"
              >
                Send Message ✨
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-8"
          >
            {/* Contact Cards */}
            <div className="grid sm:grid-cols-2 gap-5">
              {contactInfo.map((info, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-5 border border-white/10"
                >
                  <div className="text-3xl mb-2">{info.icon}</div>
                  <h4 className="text-white font-bold text-lg mb-1">{info.title}</h4>
                  {info.link ? (
                    <a href={info.link} className="text-gray-300 text-sm hover:text-blue-400 transition">
                      {info.detail}
                    </a>
                  ) : (
                    <p className="text-gray-300 text-sm">{info.detail}</p>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Google Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-5 border border-white/10"
            >
              <h4 className="text-white font-bold text-lg mb-3">Find Us Here</h4>
              <div className="rounded-xl overflow-hidden h-64 bg-gray-900 flex items-center justify-center">
                <iframe
                  title="map"
                  className="w-full h-full"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3618.5!2d67.0011!3d24.8607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e066f5f0f0f%3A0x1234567890abcdef!2sKarachi%2C%20Pakistan!5e0!3m2!1sen!2s!4v1234567890!5m2!1sen!2s"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Social Links Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="text-center mb-16"
        >
          <h3 className="text-2xl font-bold text-white mb-6">Follow Us on Social Media</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {socialLinks.map((social, idx) => (
              <motion.a
                key={idx}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ scale: 0 }}
                animate={isVisible ? { scale: 1 } : {}}
                transition={{ delay: 0.8 + idx * 0.05, type: "spring" }}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className={`bg-gradient-to-r ${social.color} p-4 rounded-full text-2xl shadow-lg hover:shadow-xl transition`}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* FAQ / Additional CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9 }}
          className="bg-gradient-to-r from-blue-600/20 to-red-600/20 rounded-3xl p-8 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-3">Frequently Asked Questions</h3>
          <p className="text-gray-300 mb-5">Need quick answers? Check our FAQ page.</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-transparent border border-blue-500 text-blue-400 px-6 py-2 rounded-full font-semibold hover:bg-blue-500/10"
          >
            View FAQ ❓
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}