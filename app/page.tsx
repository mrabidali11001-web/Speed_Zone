 "use client";

import dynamic from "next/dynamic";

// Lazy load heavy components for better performance
const Herosection = dynamic(() => import("./modules/home/Herosection"), {
  loading: () => <div className="h-screen bg-black animate-pulse" />,
});
const ServicesSection = dynamic(() => import("./modules/home/Servicessection"), {
  loading: () => <div className="h-96 bg-black animate-pulse" />,
});
const Teamsection = dynamic(() => import("./modules/home/Teamsection"), {
  loading: () => <div className="h-96 bg-black animate-pulse" />,
});
const Carrepairsection = dynamic(() => import("./modules/home/Carrepairsection"), {
  loading: () => <div className="h-96 bg-black animate-pulse" />,
});

export default function Home() {
  return (
    <main className="bg-black">
      <Herosection />
      <ServicesSection />
      <Teamsection />
      <Carrepairsection />
    </main>
  );
}