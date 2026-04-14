"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState, type SyntheticEvent } from "react";

type Car = {
  id: number;
  name: string;
  price: string;
  pricePkr: string;
  engine: string;
  horsepower: string;
  topSpeed: string;
  acceleration: string;
  image: string;
  color: string;
  year: string;
  type: string;
};

export default function CarSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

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

  const handleImageError = (event: SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.src = "/Ferrari_SF90_Stradale.jpg";
  };

  const cars: Car[] = [
    {
      id: 1,
      name: "Ferrari SF90 Stradale",
      price: "$524,815",
      pricePkr: "PKR 14.5 Crore",
      engine: "4.0L V8 Hybrid",
      horsepower: "986 HP",
      topSpeed: "340 km/h",
      acceleration: "0-100 km/h in 2.5s",
      image: "/Ferrari_SF90_Stradale.jpg",
      color: "Red",
      year: "2024",
      type: "Supercar",
    },
    {
      id: 2,
      name: "Lamborghini Huracán EVO",
      price: "$327,838",
      pricePkr: "PKR 9.2 Crore",
      engine: "5.2L V10",
      horsepower: "631 HP",
      topSpeed: "325 km/h",
      acceleration: "0-100 km/h in 3.2s",
      image: "/Lamborghini_Huracán_EVO.jpg",
      color: "Green",
      year: "2024",
      type: "Supercar",
    },
    {
      id: 3,
      name: "Porsche 911 Turbo S",
      price: "$203,500",
      pricePkr: "PKR 5.8 Crore",
      engine: "3.8L Flat-6",
      horsepower: "640 HP",
      topSpeed: "330 km/h",
      acceleration: "0-100 km/h in 2.6s",
      image: "/Porsche_911_Turbo_S.jpg",
      color: "Silver",
      year: "2024",
      type: "Sports",
    },
    {
      id: 4,
      name: "McLaren 720S",
      price: "$299,000",
      pricePkr: "PKR 8.4 Crore",
      engine: "4.0L V8",
      horsepower: "710 HP",
      topSpeed: "341 km/h",
      acceleration: "0-100 km/h in 2.7s",
      image: "/McLaren_720S.jpg",
      color: "Orange",
      year: "2024",
      type: "Supercar",
    },
    {
      id: 5,
      name: "Audi R8 V10 Performance",
      price: "$196,800",
      pricePkr: "PKR 5.5 Crore",
      engine: "5.2L V10",
      horsepower: "602 HP",
      topSpeed: "330 km/h",
      acceleration: "0-100 km/h in 3.1s",
      image: "/Audi_R8_V10_Performance.png",
      color: "Blue",
      year: "2024",
      type: "Sports",
    },
    {
      id: 6,
      name: "Mercedes-AMG GT",
      price: "$134,900",
      pricePkr: "PKR 3.8 Crore",
      engine: "4.0L V8",
      horsepower: "577 HP",
      topSpeed: "315 km/h",
      acceleration: "0-100 km/h in 3.5s",
      image: "/Mercedes-AMG-GT.png",
      color: "Black",
      year: "2024",
      type: "Sports",
    },
    {
      id: 7,
      name: "BMW M8 Competition",
      price: "$130,000",
      pricePkr: "PKR 3.7 Crore",
      engine: "4.4L V8 Twin-Turbo",
      horsepower: "617 HP",
      topSpeed: "305 km/h",
      acceleration: "0-100 km/h in 3.2s",
      image: "/BMW_M8_Competition.png",
      color: "Blue",
      year: "2024",
      type: "Luxury",
    },
    {
      id: 8,
      name: "Rolls-Royce Ghost",
      price: "$332,500",
      pricePkr: "PKR 9.5 Crore",
      engine: "6.75L V12",
      horsepower: "563 HP",
      topSpeed: "250 km/h",
      acceleration: "0-100 km/h in 4.8s",
      image: "/Rolls-Royce-Ghost.png",
      color: "White",
      year: "2024",
      type: "Luxury",
    },
    {
      id: 9,
      name: "Tesla Model S Plaid",
      price: "$89,990",
      pricePkr: "PKR 2.5 Crore",
      engine: "Tri-Motor Electric",
      horsepower: "1,020 HP",
      topSpeed: "322 km/h",
      acceleration: "0-100 km/h in 1.99s",
      image: "/Tesla_Model_S_Plaid.png",
      color: "Red",
      year: "2024",
      type: "Electric",
    },
  ];

  const carCategories = ["All", "Supercar", "Sports", "Luxury", "Electric"];
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedCarId, setSelectedCarId] = useState<number | null>(null);

  const selectedCar = cars.find((car) => car.id === selectedCarId);

  const handlePickCar = (carId: number) => {
    setSelectedCarId(carId);
  };

  const filteredCars =
    activeCategory === "All"
      ? cars
      : cars.filter((car) => car.type === activeCategory);

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1 bg-red-500/20 rounded-full text-red-400 text-sm font-semibold mb-4">
              🏎️ Our Premium Collection 🏎️
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
                Featured Cars
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto rounded-full mb-6"></div>
            <p className="text-gray-300 max-w-2xl mx-auto text-lg">
              Explore our handpicked selection of the world's most exciting vehicles
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {carCategories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-lg"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {selectedCar && (
          <div className="mb-10 text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/15 text-emerald-200 border border-emerald-500/30">
              Picked Car: <strong className="text-white">{selectedCar.name}</strong>
            </span>
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCars.map((car, idx) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-red-500/50 transition-all duration-300"
            >
              <div className="relative overflow-hidden h-56 bg-gray-700">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover"
                  onError={handleImageError}
                />
                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-white">
                  {car.year}
                </div>
                {selectedCarId === car.id && (
                  <div className="absolute top-4 left-4 bg-emerald-500 px-3 py-1 rounded-full text-xs font-semibold text-white shadow-lg">
                    Picked
                  </div>
                )}
                <div className="absolute bottom-4 left-4 bg-red-600 px-3 py-1 rounded-full text-xs font-bold text-white">
                  {car.color}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{car.name}</h3>
                <div className="flex justify-between items-baseline mb-4">
                  <span className="text-2xl font-bold text-red-500">{car.price}</span>
                  <span className="text-gray-400 text-sm">{car.pricePkr}</span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="flex items-center gap-2 text-gray-300 text-sm">
                    <span className="text-red-400">⚡</span> {car.engine}
                  </div>
                  <div className="flex items-center gap-2 text-gray-300 text-sm">
                    <span className="text-red-400">🐎</span> {car.horsepower}
                  </div>
                  <div className="flex items-center gap-2 text-gray-300 text-sm">
                    <span className="text-red-400">🏁</span> {car.topSpeed}
                  </div>
                  <div className="flex items-center gap-2 text-gray-300 text-sm">
                    <span className="text-red-400">⏱️</span> {car.acceleration}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handlePickCar(car.id)}
                    className={`flex-1 py-2 rounded-lg font-semibold transition ${
                      selectedCarId === car.id
                        ? "bg-emerald-500 text-white shadow-lg"
                        : "bg-gradient-to-r from-red-600 to-orange-600 text-white hover:shadow-lg"
                    }`}
                  >
                    {selectedCarId === car.id ? "Picked" : "Pick This Car"}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:border-red-500 hover:text-red-400 transition"
                  >
                    Details
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredCars.length === 0 && (
          <div className="text-center text-gray-400 py-10">
            No cars found in this category.
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(239,68,68,0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-transparent border-2 border-red-500 text-red-500 px-8 py-3 rounded-full font-semibold hover:bg-red-500 hover:text-white transition-all"
          >
            View All Cars →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}