"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function HeroSection() {
  const [currentCarIndex, setCurrentCarIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [selectedCarId, setSelectedCarId] = useState<number | null>(null);

  const cars = [
    {
      id: 1,
      name: "Ferrari SF90 Stradale",
      tagline: "Unleash the Hybrid Beast",
      price: "$524,815",
      image: "/Ferrari_SF90_Stradale.jpg",
      features: ["986 HP", "0-100 in 2.5s", "340 km/h", "V8 Hybrid"],
      color: "red",
    },
    {
      id: 2,
      name: "Lamborghini Huracán EVO",
      tagline: "Experience the Raging Bull",
      price: "$327,838",
      image: "/Lamborghini_Huracán_EVO.jpg",
      features: ["631 HP", "0-100 in 3.2s", "325 km/h", "V10 Engine"],
      color: "green",
    },
    {
      id: 3,
      name: "Porsche 911 Turbo S",
      tagline: "Precision Engineered",
      price: "$203,500",
      image: "/Porsche_911_Turbo_S.jpg",
      features: ["640 HP", "0-100 in 2.6s", "330 km/h", "Flat-6"],
      color: "silver",
    },
  ];

  const nextCar = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentCarIndex((prev) => (prev + 1) % cars.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevCar = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentCarIndex((prev) => (prev - 1 + cars.length) % cars.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextCar();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const currentCar = cars[currentCarIndex];
  const selectedCar = cars.find((car) => car.id === selectedCarId);

  const handlePickCar = (carId: number) => {
    setSelectedCarId(carId);
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-red-500/20 rounded-full"
            initial={{
              x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1600),
              y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 900),
            }}
            animate={{
              y: [null, -100, 100],
              x: [null, Math.random() * 100 - 50, Math.random() * 100 - 50],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full py-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1 bg-red-500/20 rounded-full text-red-400 text-sm font-semibold mb-6"
            >
              🏆 Premium Luxury Cars
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold mb-4 leading-tight"
            >
              Drive Your
              <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent block">
                Dream Car
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-gray-300 text-lg mb-8 leading-relaxed"
            >
              Experience the thrill of luxury and performance. Choose from our curated collection
              of the world's most exotic vehicles.
            </motion.p>

            {selectedCar && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/15 text-emerald-200 border border-emerald-500/30"
              >
                Picked Car: <strong className="text-white">{selectedCar.name}</strong>
              </motion.div>
            )}

            {/* Animated Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex gap-8 mb-10"
            >
              <div>
                <div className="text-3xl font-bold text-red-500">500+</div>
                <div className="text-gray-400 text-sm">Happy Clients</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-red-500">50+</div>
                <div className="text-gray-400 text-sm">Car Models</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-red-500">10+</div>
                <div className="text-gray-400 text-sm">Years Experience</div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(239,68,68,0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-red-600 to-orange-600 text-white px-8 py-3 rounded-full font-semibold"
              >
                Explore Cars 🚗
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-white/30 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10"
              >
                Book Test Drive 🏁
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Side - Car Picker */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Car Image with Animation */}
            <div className="relative bg-gradient-to-br from-gray-800/30 to-gray-900/30 rounded-2xl p-6 backdrop-blur-sm">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCar.id}
                  initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                  transition={{ duration: 0.5 }}
                  className="relative"
                >
                  <img
                    src={currentCar.image}
                    alt={currentCar.name}
                    className="w-full h-auto rounded-xl shadow-2xl"
                  />
                  <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-white">
                    {currentCar.color.toUpperCase()}
                  </div>
                  {selectedCarId === currentCar.id && (
                    <div className="absolute top-4 right-4 bg-emerald-500 px-3 py-1 rounded-full text-xs font-semibold text-white shadow-lg">
                      Picked
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Car Details Overlay */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCar.id + "-info"}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                  className="mt-6 text-center"
                >
                  <h2 className="text-2xl font-bold text-white">{currentCar.name}</h2>
                  <p className="text-red-400 text-sm">{currentCar.tagline}</p>
                  <div className="flex justify-center gap-4 mt-3">
                    {currentCar.features.map((feature, idx) => (
                      <span key={idx} className="text-xs bg-gray-800 px-2 py-1 rounded-full text-gray-300">
                        {feature}
                      </span>
                    ))}
                  </div>
                  <div className="text-2xl font-bold text-red-500 mt-3">{currentCar.price}</div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handlePickCar(currentCar.id)}
                    className={`mt-4 px-6 py-2 rounded-full font-semibold transition ${
                      selectedCarId === currentCar.id
                        ? "bg-emerald-500 text-white shadow-lg"
                        : "bg-gradient-to-r from-red-600 to-orange-600 text-white hover:shadow-lg"
                    }`}
                  >
                    {selectedCarId === currentCar.id ? "Picked" : "Pick This Car"}
                  </motion.button>
                </motion.div>
              </AnimatePresence>

              {/* Car Picker Controls */}
              <div className="flex flex-col items-center gap-4 mt-6">
                <div className="flex justify-center gap-4">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={prevCar}
                    className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white text-xl"
                  >
                    ◀
                  </motion.button>
                  <div className="flex gap-2 items-center">
                    {cars.map((car, idx) => (
                      <button
                        key={car.id}
                        onClick={() => {
                          if (!isAnimating) {
                            setIsAnimating(true);
                            setCurrentCarIndex(idx);
                            setTimeout(() => setIsAnimating(false), 500);
                          }
                        }}
                        className={`w-3 h-3 rounded-full transition-all ${
                          currentCarIndex === idx ? "w-6 bg-red-500" : "bg-gray-500"
                        }`}
                        aria-label={`Select ${car.name}`}
                      />
                    ))}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={nextCar}
                    className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white text-xl"
                  >
                    ▶
                  </motion.button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full">
                  {cars.map((car, idx) => (
                    <button
                      key={car.id}
                      onClick={() => {
                        if (!isAnimating) {
                          setIsAnimating(true);
                          setCurrentCarIndex(idx);
                          setTimeout(() => setIsAnimating(false), 500);
                        }
                        handlePickCar(car.id);
                      }}
                      className={`rounded-full px-3 py-2 text-sm font-semibold transition text-left w-full ${
                        selectedCarId === car.id
                          ? "bg-emerald-500 text-white shadow-lg"
                          : "bg-gray-800 text-gray-200 hover:bg-gray-700"
                      }`}
                    >
                      {car.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-5 -right-5 bg-gradient-to-r from-red-600 to-orange-600 rounded-full p-4 shadow-xl"
            >
              <div className="text-center">
                <div className="text-2xl font-bold">🔥</div>
                <div className="text-xs">Limited</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white text-center"
      >
        <div className="text-sm">Scroll Down</div>
        <div className="text-2xl">▼</div>
      </motion.div>
    </section>
  );
}