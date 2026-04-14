"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const menuItems = [
    { name: "🏠 Home", link: "/" },
    { name: "🚗 Cars", link: "/cars" },
    { name: "⭐ Reviews", link: "/reviews" },
    { name: "📞 Contact", link: "/contact" },
    { name: "ℹ️ About", link: "/about" },
  ];

  const isActive = (link: string) => {
    if (link === "/") return pathname === link;
    return pathname.startsWith(link);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, type: "spring", stiffness: 100, damping: 20 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-black/95 backdrop-blur-xl shadow-[0_10px_30px_-10px_rgba(220,38,38,0.4)] border-b border-red-600/40"
            : "bg-black/90 backdrop-blur-md border-b border-red-600/20"
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/10 via-transparent to-red-900/10 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex justify-between items-center h-16 md:h-20">

            {/* Logo - richer red gradient */}
            <motion.div
              whileHover={{ scale: 1.05, rotateY: 10 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.3, type: "spring", stiffness: 400 }}
              className="relative group"
            >
              <Link href="/">
                <motion.span
                  className="text-2xl md:text-3xl font-extrabold cursor-pointer relative inline-block"
                  animate={{
                    textShadow: [
                      "0 0 0px rgba(220,38,38,0)",
                      "0 0 10px rgba(220,38,38,0.6)",
                      "0 0 0px rgba(220,38,38,0)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  <span className="bg-gradient-to-r from-red-500 via-red-500 to-red-700 bg-clip-text text-transparent">
                    🏎️ SpeedZone
                  </span>
                </motion.span>
                <motion.span
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-red-700 rounded-full"
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex space-x-7 items-center">
              {menuItems.map((item, idx) => {
                const active = isActive(item.link);
                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.08, type: "spring" }}
                    whileHover={{ y: -2 }}
                    className="relative group"
                  >
                    <Link
                      href={item.link}
                      className={`text-white font-medium transition-all duration-300 relative block py-2 ${
                        active
                          ? "text-red-500 drop-shadow-[0_0_6px_rgba(239,68,68,0.6)]"
                          : "hover:text-red-400"
                      }`}
                    >
                      {item.name}
                      <motion.span
                        className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-red-500 to-red-700 rounded-full transition-all duration-300 ${
                          active ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                        whileHover={{ width: "100%" }}
                        transition={{ duration: 0.3 }}
                      />
                      {!active && (
                        <motion.span
                          className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          style={{
                            background: "radial-gradient(circle at center, rgba(220,38,38,0.2) 0%, transparent 70%)",
                          }}
                        />
                      )}
                    </Link>
                  </motion.div>
                );
              })}

              {/* Search Bar - darker red border */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative group"
              >
                <input
                  type="text"
                  placeholder="🔍 Search cars..."
                  className="bg-white/5 border border-red-600/30 rounded-full px-4 py-2 text-white placeholder:text-gray-400 focus:outline-none focus:border-red-500 transition-all duration-300 w-44 focus:w-56 focus:ring-2 focus:ring-red-500/20"
                />
                <motion.div
                  className="absolute inset-0 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ boxShadow: "0 0 12px rgba(220,38,38,0.5)" }}
                />
              </motion.div>

              {/* CTA Button - richer red gradient */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="relative"
              >
                <motion.button
                  animate={{
                    boxShadow: [
                      "0 0 0px rgba(220,38,38,0)",
                      "0 0 15px rgba(220,38,38,0.7)",
                      "0 0 0px rgba(220,38,38,0)",
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 1,
                  }}
                  className="relative overflow-hidden bg-gradient-to-r from-red-600 to-red-800 text-white px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 group"
                  onClick={() => alert("🚀 Test drive booking coming soon!")}
                >
                  <span className="relative z-10">🏁 Book Test Drive</span>
                  <motion.span
                    className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                </motion.button>
              </motion.div>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="relative text-white p-2 rounded-xl bg-white/5 backdrop-blur border border-red-600/30 hover:border-red-500/50 transition-colors"
              >
                <div className="relative w-6 h-6">
                  <motion.span
                    className="absolute h-0.5 bg-red-500 rounded-full"
                    animate={mobileMenuOpen ? { rotate: 45, y: 0, width: "100%" } : { rotate: 0, y: -6, width: "100%" }}
                    transition={{ duration: 0.3 }}
                    style={{ top: "50%", left: 0, transformOrigin: "center" }}
                  />
                  <motion.span
                    className="absolute h-0.5 bg-red-500 rounded-full"
                    animate={mobileMenuOpen ? { opacity: 0, width: 0 } : { opacity: 1, width: "100%" }}
                    transition={{ duration: 0.3 }}
                    style={{ top: "50%", left: 0 }}
                  />
                  <motion.span
                    className="absolute h-0.5 bg-red-500 rounded-full"
                    animate={mobileMenuOpen ? { rotate: -45, y: 0, width: "100%" } : { rotate: 0, y: 6, width: "100%" }}
                    transition={{ duration: 0.3 }}
                    style={{ top: "50%", left: 0, transformOrigin: "center" }}
                  />
                </div>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
              className="lg:hidden overflow-hidden bg-gradient-to-b from-black/95 via-black/95 to-red-950/30 backdrop-blur-xl border-t border-red-600/30"
            >
              <div className="px-6 pt-4 pb-8 space-y-4">
                {menuItems.map((item, idx) => {
                  const active = isActive(item.link);
                  return (
                    <motion.div
                      key={item.name}
                      initial={{ x: -30, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: idx * 0.07, type: "spring", stiffness: 300 }}
                      whileHover={{ x: 8 }}
                    >
                      <Link
                        href={item.link}
                        className={`block text-lg font-medium transition-all duration-200 py-2 px-3 rounded-xl ${
                          active
                            ? "text-red-500 bg-red-500/10 border-l-4 border-red-500"
                            : "text-gray-200 hover:text-red-400 hover:bg-white/5"
                        }`}
                      >
                        {item.name}
                      </Link>
                    </motion.div>
                  );
                })}

                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.35 }}
                  className="pt-2"
                >
                  <input
                    type="text"
                    placeholder="🔍 Search cars..."
                    className="w-full bg-white/10 border border-red-600/30 rounded-xl px-5 py-3 text-white placeholder:text-gray-400 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all"
                  />
                </motion.div>

                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.45 }}
                >
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    className="relative w-full overflow-hidden bg-gradient-to-r from-red-600 to-red-800 text-white px-6 py-3 rounded-xl font-semibold mt-2 group"
                    onClick={() => alert("🚀 Test drive booking coming soon!")}
                  >
                    <span className="relative z-10">🏁 Book Test Drive</span>
                    <motion.span
                      className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    />
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll progress bar - pure red */}
        {scrolled && (
          <motion.div
            className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-red-600 to-red-800"
            initial={{ width: "0%" }}
            animate={{ width: `${(window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100}%` }}
            transition={{ duration: 0.1 }}
          />
        )}
      </motion.header>

      <div className="h-16 md:h-20" />
    </>
  );
}