import React from "react";
import { Search, ShoppingCart } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="relative z-50 flex items-center justify-between mb-16 p-6">
      <div className="text-2xl font-serif font-bold tracking-tighter text-elvara-charcoal">
        ELVARA
      </div>

      <div className="hidden md:flex gap-8 font-montserrat text-sm uppercase tracking-widest text-elvara-charcoal/70">
        <a href="#" className="hover:text-elvara-primary transition-colors">
          Home
        </a>
        <a href="#" className="hover:text-elvara-primary transition-colors">
          Shop
        </a>
        <a href="#" className="hover:text-elvara-primary transition-colors">
          About
        </a>
        <a href="#" className="hover:text-elvara-primary transition-colors">
          Contact
        </a>
      </div>

      <div className="flex gap-4">
        <button className="p-2">
          <Search />
        </button>
        <button className="relative p-2">
          <ShoppingCart />
          <span className="absolute top-0 right-0 w-2 h-2 bg-elvara-primary rounded-full"></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
