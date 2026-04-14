"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function ReviewsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeReview, setActiveReview] = useState(0);
  const [selectedCar, setSelectedCar] = useState("All");
  const [selectedRating, setSelectedRating] = useState("All");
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

  const reviews = [
    {
      id: 1,
      name: "James Carter",
      location: "Karachi, Pakistan",
      rating: 5,
      date: "March 2024",
      review: "Absolutely amazing experience! The team at SpeedZone helped me find my dream Ferrari. The test drive was smooth and the paperwork was handled professionally. Highly recommended!",
      car: "Ferrari SF90 Stradale",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop",
      verified: true,
    },
    {
      id: 2,
      name: "Sarah Mitchell",
      location: "Lahore, Pakistan",
      rating: 5,
      date: "February 2024",
      review: "Best car dealership in Pakistan! I bought a Porsche 911 and the service was exceptional. They delivered the car to my doorstep with full documentation. Will definitely buy again.",
      car: "Porsche 911 Turbo S",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop",
      verified: true,
    },
    {
      id: 3,
      name: "Michael Torres",
      location: "Islamabad, Pakistan",
      rating: 4,
      date: "January 2024",
      review: "Great selection of luxury cars. I got my Lamborghini Huracan at a competitive price. The after-sales support is excellent. Minor delay in delivery but overall satisfied.",
      car: "Lamborghini Huracán EVO",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop",
      verified: true,
    },
    {
      id: 4,
      name: "Emily Clarke",
      location: "Rawalpindi, Pakistan",
      rating: 5,
      date: "December 2023",
      review: "Incredible customer service! They guided me through every step and even arranged financing. My Mercedes AMG GT is a beast. Thank you SpeedZone!",
      car: "Mercedes-AMG GT",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop",
      verified: true,
    },
    {
      id: 5,
      name: "David Kim",
      location: "Karachi, Pakistan",
      rating: 5,
      date: "November 2023",
      review: "Professional, transparent, and trustworthy. I was skeptical at first but they exceeded my expectations. The car was in pristine condition. 10/10 experience.",
      car: "Audi R8 V10",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop",
      verified: true,
    },
    {
      id: 6,
      name: "Olivia Bennett",
      location: "Multan, Pakistan",
      rating: 5,
      date: "October 2023",
      review: "Love my new BMW M8! The team was very helpful and patient with all my questions. They even gave me a free car care kit. Highly recommended!",
      car: "BMW M8 Competition",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop",
      verified: true,
    },
  ];

  // Get unique car models for filter picker
  const carModels = ["All", ...new Set(reviews.map(r => r.car))];
  const ratingOptions = ["All", "5★", "4★", "3★"];

  // Filter reviews based on selected car and rating
  const filteredReviews = reviews.filter(review => {
    if (selectedCar !== "All" && review.car !== selectedCar) return false;
    if (selectedRating !== "All") {
      const ratingValue = parseInt(selectedRating);
      if (review.rating !== ratingValue) return false;
    }
    return true;
  });

  // Reset carousel index when filter changes
  useEffect(() => {
    setActiveReview(0);
  }, [selectedCar, selectedRating]);

  const nextReview = () => {
    setActiveReview((prev) => (prev + 1) % filteredReviews.length);
  };

  const prevReview = () => {
    setActiveReview((prev) => (prev - 1 + filteredReviews.length) % filteredReviews.length);
  };

  const averageRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);
  const totalReviews = reviews.length;

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1 bg-yellow-500/20 rounded-full text-yellow-400 text-sm font-semibold mb-4">
              ⭐ Customer Reviews ⭐
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
                What Our Clients Say
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-red-500 mx-auto rounded-full mb-6"></div>
            <p className="text-gray-300 max-w-2xl mx-auto text-lg">
              Real experiences from our happy customers across Pakistan
            </p>
          </motion.div>
        </div>

        {/* Rating Summary */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-8 mb-12 text-center border border-white/10"
        >
          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
            <div>
              <div className="text-6xl font-bold text-yellow-500">{averageRating}</div>
              <div className="flex gap-1 mt-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-2xl text-yellow-500">★</span>
                ))}
              </div>
              <div className="text-gray-400 text-sm mt-1">Based on {totalReviews} reviews</div>
            </div>
            <div className="h-12 w-px bg-gray-700 hidden md:block"></div>
            <div className="text-left">
              <div className="text-white font-semibold mb-2">Why customers love us:</div>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2 text-green-400 text-sm">✓ Quality cars</div>
                <div className="flex items-center gap-2 text-green-400 text-sm">✓ Best prices</div>
                <div className="flex items-center gap-2 text-green-400 text-sm">✓ Fast delivery</div>
                <div className="flex items-center gap-2 text-green-400 text-sm">✓ Excellent support</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Filter Pickers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.25 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {/* Car Model Picker */}
          <div className="relative">
            <select
              value={selectedCar}
              onChange={(e) => setSelectedCar(e.target.value)}
              className="appearance-none bg-gray-800 border border-gray-700 rounded-full px-5 py-2 pr-10 text-white focus:outline-none focus:border-yellow-500 cursor-pointer"
            >
              {carModels.map(car => (
                <option key={car} value={car}>{car === "All" ? "🚗 All Cars" : `🏎️ ${car}`}</option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-yellow-500 pointer-events-none">▼</div>
          </div>

          {/* Rating Picker */}
          <div className="relative">
            <select
              value={selectedRating}
              onChange={(e) => setSelectedRating(e.target.value)}
              className="appearance-none bg-gray-800 border border-gray-700 rounded-full px-5 py-2 pr-10 text-white focus:outline-none focus:border-yellow-500 cursor-pointer"
            >
              {ratingOptions.map(rate => (
                <option key={rate} value={rate}>{rate === "All" ? "⭐ All Ratings" : rate}</option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-yellow-500 pointer-events-none">▼</div>
          </div>
        </motion.div>

        {/* Featured Review Carousel - Only if filtered reviews exist */}
        {filteredReviews.length > 0 ? (
          <div className="mb-16">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="text-center md:text-left">
                    <img src={filteredReviews[activeReview].avatar} alt={filteredReviews[activeReview].name} className="w-32 h-32 rounded-full mb-3 mx-auto md:mx-0 object-cover border-2 border-yellow-500" />
                    <h3 className="text-xl font-bold text-white">{filteredReviews[activeReview].name}</h3>
                    <p className="text-gray-400 text-sm">{filteredReviews[activeReview].location}</p>
                    <div className="flex justify-center md:justify-start gap-1 mt-2">
                      {[...Array(filteredReviews[activeReview].rating)].map((_, i) => (
                        <span key={i} className="text-yellow-500">★</span>
                      ))}
                    </div>
                    {filteredReviews[activeReview].verified && (
                      <div className="inline-block mt-2 px-2 py-1 bg-green-500/20 rounded-full text-green-400 text-xs">
                        ✓ Verified Purchase
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-gray-400 text-sm">Reviewed on {filteredReviews[activeReview].date}</span>
                      <div className="text-red-400 text-sm font-semibold bg-red-500/20 px-3 py-1 rounded-full">
                        {filteredReviews[activeReview].car}
                      </div>
                    </div>
                    <p className="text-gray-300 text-lg italic leading-relaxed">
                      "{filteredReviews[activeReview].review}"
                    </p>
                  </div>
                </div>

                {/* Carousel Controls */}
                <div className="flex justify-center gap-4 mt-8">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={prevReview}
                    className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white text-xl"
                  >
                    ◀
                  </motion.button>
                  <div className="flex gap-2">
                    {filteredReviews.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveReview(idx)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          activeReview === idx ? "w-6 bg-yellow-500" : "bg-gray-500"
                        }`}
                      />
                    ))}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={nextReview}
                    className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white text-xl"
                  >
                    ▶
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center text-gray-400 py-10">No reviews match your filter.</div>
        )}

        {/* All Reviews Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredReviews.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5 + idx * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-white/5 hover:border-yellow-500/30 transition"
            >
              <div className="flex items-center gap-3 mb-3">
                <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover border border-yellow-500" />
                <div>
                  <h4 className="text-white font-semibold">{review.name}</h4>
                  <p className="text-gray-400 text-xs">{review.location}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-2">
                {[...Array(review.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-500 text-sm">★</span>
                ))}
              </div>
              <p className="text-gray-300 text-sm line-clamp-3">{review.review}</p>
              <div className="mt-3 text-red-400 text-xs font-semibold">{review.car}</div>
              {review.verified && (
                <div className="mt-2 text-green-400 text-xs flex items-center gap-1">
                  ✓ Verified
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Write a Review CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <div className="bg-gradient-to-r from-yellow-500/20 to-red-500/20 rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-white mb-2">Share Your Experience</h3>
            <p className="text-gray-300 mb-4">Have you driven with SpeedZone? We'd love to hear from you!</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-8 py-3 rounded-full font-semibold"
            >
              Write a Review ⭐
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}