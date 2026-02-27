"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import CircularText from "./ui/CircularText";

const Hero = () => {
  return (
    <section className="relative w-full min-h-[90vh] overflow-hidden flex flex-col lg:grid lg:grid-cols-12 max-w-[100vw]">
      {/* ── LEFT / CONTENT COLUMN ── */}
      <div className="lg:col-span-7 flex flex-col justify-end px-5 md:px-10 lg:px-14 pb-2 lg:pb-20 z-10 w-full mb-auto lg:mb-0">
        {/* Eyebrow tagline */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-7"
        >
          <span className="block h-px w-10 bg-elvara-gold" />
          <p className="font-montserrat text-[0.6rem] uppercase tracking-[0.35em] text-elvara-charcoal/60 font-semibold">
            African-Inspired, Made in Nigeria
          </p>
        </motion.div>

        {/* Hero headline */}
        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif leading-[0.85] tracking-tight text-elvara-charcoal mb-8"
          style={{ fontSize: "clamp(4.5rem, 11vw, 10.5rem)" }}
        >
          Everyday
          <br />
          <span className="relative inline-block">
            Elegance
            {/* Gold underline accent */}
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                delay: 0.7,
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute left-0 -bottom-2 h-[3px] w-full bg-elvara-gold origin-left block -z-10"
            />
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="max-w-[360px] font-montserrat text-[0.875rem] text-elvara-charcoal/65 leading-[1.8] mb-12"
        >
          Rooted in culture and comfort. High-end pieces crafted to order in
          10–12 business days, delivering Nigerian heritage to the world.
        </motion.p>

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="flex flex-wrap items-center gap-6 mb-2 md:mb-8"
        >
          {/* Primary button */}
          <button className="group relative bg-elvara-charcoal text-elvara-secondary font-montserrat uppercase tracking-[0.2em] text-[0.65rem] px-10 py-[1.1rem] rounded-full overflow-hidden flex items-center gap-3 transition-all duration-500 hover:bg-elvara-primary">
            <span className="relative z-10 flex items-center gap-3">
              Start Shopping
              <span className="group-hover:translate-x-1 transition-transform duration-300">
                <ShoppingBag size={14} />
              </span>
            </span>
          </button>

          {/* Stats */}
          <div className="flex items-center gap-5">
            <div className="w-px h-10 bg-elvara-charcoal/15" />
            <div className="flex flex-col">
              <span className="font-serif text-[1.75rem] leading-none text-elvara-gold">
                800<sup className="text-base font-montserrat">+</sup>
              </span>
              <span className="font-montserrat text-[0.6rem] uppercase tracking-[0.25em] text-elvara-charcoal/50 mt-1">
                Happy Customers
              </span>
            </div>
          </div>
        </motion.div>

        {/* Ornamental footer rule */}
        {/* <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="flex items-center gap-4"
        >
          <span className="block h-px flex-1 bg-elvara-charcoal/10" />
          <span className="font-montserrat text-[0.55rem] uppercase tracking-[0.4em] text-elvara-charcoal/30">
            Est. 2023 · Lagos, Nigeria
          </span>
          <span className="block h-px w-6 bg-elvara-charcoal/10" />
        </motion.div> */}
      </div>

      {/* ── RIGHT / IMAGE COLUMN ── */}
      {/* Desktop: absolute panel flush right */}
      <div className="hidden lg:block lg:col-span-5 absolute right-0 top-0 h-[90vh] w-[45%] max-w-[50vw] overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-full w-full -top-10"
          style={{ rotate: "2deg", transformOrigin: "bottom center" }}
        >
          <Image
            src="/elvara_main_sticker.png"
            alt="Elvara African wear"
            fill
            className="object-cover object-top"
            priority
          />

          {/* Circular text badge — top-left of image */}
          <div className="absolute top-24 left-8 z-20 opacity-70">
            <CircularText
              text="EVERYDAY·ELEGANCE·"
              onHover="speedUp"
              spinDuration={28}
              className="circular-text--hero"
            />
          </div>
        </motion.div>

        {/* Gold shimmer edge on left side of image */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-elvara-secondary to-transparent pointer-events-none z-10" />
      </div>

      {/* Mobile image — below content */}
      <div className="lg:hidden relative w-full h-[50vh] min-h-[350px] mt-2">
        <Image
          src="/elvara_main_sticker.png"
          alt="Elvara African wear"
          fill
          className="object-cover object-top"
          priority
        />
        {/* Fade top edge into page background */}
        {/* <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-elvara-secondary to-transparent pointer-events-none" /> */}
      </div>
    </section>
  );
};

export default Hero;
