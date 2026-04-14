"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function TeamSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    setIsMounted(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const teamMembers = [
    {
      id: 1,
      name: "James Carter",
      role: "CEO & Founder",
      bio: "20+ years in luxury automotive industry. Former Ferrari certified specialist.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop",
      social: { linkedin: "#", twitter: "#", instagram: "#" },
    },
    {
      id: 2,
      name: "Sarah Mitchell",
      role: "Co-Founder & Sales Director",
      bio: "Excellence in customer relations. Has sold over 500 luxury cars.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop",
      social: { linkedin: "#", twitter: "#", instagram: "#" },
    },
    {
      id: 3,
      name: "Michael Torres",
      role: "Head Mechanic",
      bio: "Certified master technician with 15 years experience in exotic cars.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop",
      social: { linkedin: "#", twitter: "#", instagram: "#" },
    },
    {
      id: 4,
      name: "Emily Clarke",
      role: "Customer Relations Manager",
      bio: "Dedicated to providing exceptional after-sales support.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop",
      social: { linkedin: "#", twitter: "#", instagram: "#" },
    },
    {
      id: 5,
      name: "David Kim",
      role: "Finance & Leasing Director",
      bio: "Helps customers find best financing options with ease.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop",
      social: { linkedin: "#", twitter: "#", instagram: "#" },
    },
    {
      id: 6,
      name: "Olivia Bennett",
      role: "Marketing & Events Head",
      bio: "Creates unforgettable car launch events and brand experiences.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop",
      social: { linkedin: "#", twitter: "#", instagram: "#" },
    },
  ];

  // 3D Tilt Card Component
  const TiltCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useTransform(y, [-100, 100], [10, -10]);
    const rotateY = useTransform(x, [-100, 100], [-10, 10]);
    const springConfig = { damping: 25, stiffness: 300 };
    const rotateXSpring = useSpring(rotateX, springConfig);
    const rotateYSpring = useSpring(rotateY, springConfig);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      x.set(e.clientX - centerX);
      y.set(e.clientY - centerY);
    };

    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
    };

    return (
      <motion.div
        style={{ rotateX: rotateXSpring, rotateY: rotateYSpring, transformStyle: "preserve-3d" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={className}
      >
        {children}
      </motion.div>
    );
  };

  return (
    <section ref={sectionRef} className="relative py-28 px-4 bg-gradient-to-b from-gray-900 to-black overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, 100, 0], y: [0, -50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 w-80 h-80 bg-red-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], x: [0, -80, 0], y: [0, 50, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 right-10 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-red-500/5 to-orange-500/5 rounded-full blur-3xl"
        />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {isMounted && [...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-red-500/40 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, -60, 60],
              x: [null, Math.random() * 60 - 30, Math.random() * 60 - 30],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 5 + Math.random() * 7,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={isVisible ? { scale: 1 } : {}}
              transition={{ delay: 0.1, type: "spring" }}
              className="inline-flex items-center gap-2 px-5 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 mb-6"
            >
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-red-400 text-sm font-mono tracking-wider">// OUR LEADERSHIP</span>
            </motion.div>
            <h2 className="text-5xl md:text-6xl font-bold mb-5">
              <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
                Meet Our Team
              </span>
            </h2>
            <div className="relative inline-block">
              <div className="w-32 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto rounded-full" />
              <motion.div
                animate={{ scaleX: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-3 bg-red-500 rounded-full blur-sm"
              />
            </div>
            <p className="text-gray-300 max-w-2xl mx-auto text-lg mt-6">
              Passionate experts dedicated to giving you the best car buying experience.
            </p>
          </motion.div>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, idx) => (
            <TiltCard key={member.id}>
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + idx * 0.08, type: "spring", stiffness: 100 }}
                className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 hover:border-red-500/50 transition-all duration-300"
              >
                <div className="relative h-72 overflow-hidden">
                  <motion.img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <h3 className="text-2xl font-bold text-white">{member.name}</h3>
                    <p className="text-red-400 text-sm font-semibold">{member.role}</p>
                  </div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute top-5 right-5 flex gap-2"
                  >
                    <a href={member.social.linkedin} className="w-8 h-8 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition">🔗</a>
                    <a href={member.social.twitter} className="w-8 h-8 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-sky-600 transition">🐦</a>
                    <a href={member.social.instagram} className="w-8 h-8 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-pink-600 transition">📷</a>
                  </motion.div>
                </div>
                <div className="p-5">
                  <p className="text-gray-300 text-sm leading-relaxed">{member.bio}</p>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    className="h-0.5 bg-gradient-to-r from-red-500 to-orange-500 mt-4 rounded-full"
                  />
                </div>
                <motion.div
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.8 }}
                  className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 pointer-events-none"
                />
              </motion.div>
            </TiltCard>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9, type: "spring" }}
          className="text-center mt-16"
        >
          <motion.div whileHover={{ scale: 1.05 }} className="inline-block">
            <p className="text-gray-400">
              Want to join our team?{" "}
              <a href="#" className="text-red-400 hover:text-red-300 transition relative group">
                View careers
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-400 group-hover:w-full transition-all duration-300" />
              </a>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}