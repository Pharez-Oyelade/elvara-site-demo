import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Heritage from "./components/Heritage";

const page = () => {
  return (
    <div>
      <div className="relative min-h-screen w-full overflow-hidden bg-elvara-secondary">
        {/* background gradient */}
        <div className="absolute top-0 right-0 h-[600px] w-[600px] bg-elvara-primary/50 blur-[120px] rounded-full -mr-40 -mt-20" />
        <Navbar />
        <Hero />
      </div>

      <Heritage />
    </div>
  );
};

export default page;
