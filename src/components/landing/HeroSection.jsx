import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Arches } from "@/components/brand/Logo";

const promises = [
  "You approve every post",
  "Clear naira prices",
  "Reports in plain numbers",
];

export default function HeroSection() {
  const [region, setRegion] = useState("your region");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const detectRegion = async () => {
      const cachedRegion = sessionStorage.getItem("user-region");
      if (cachedRegion) { setRegion(cachedRegion); return; }
      try {
        const response = await fetch("https://api.country.is/", { signal: AbortSignal.timeout(3000) });
        const data = await response.json();
        if (data?.country) {
          setRegion(data.country);
          sessionStorage.setItem("user-region", data.country);
        }
      } catch {
        setRegion("worldwide");
      }
    };
    detectRegion();
  }, []);

  return (
    <section className="on-brown relative min-h-[85vh] md:min-h-screen flex items-center pt-20 overflow-hidden">

      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt=""
          className="w-full h-full object-cover object-center"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-panel/90 via-panel/85 to-panel" />
      </div>

      {/* ── Main content ── */}
      <div className="site-container relative z-10 w-full py-12 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-7"
          >
            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-brand text-xs sm:text-sm font-semibold uppercase tracking-widest"
            >
              Serving clients in {region} and beyond
            </motion.p>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-[2.2rem] sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.15]"
            >
              Your Brand
              <br />
              <span className="relative inline-block">
                Deserves More
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-brand rounded-full" />
              </span>
              .
            </motion.h1>

            {/* Body */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl"
            >
              NeedMo Consult is a strategic social media agency helping
              businesses, creators, and brands turn their online presence into
              real growth — with content that performs, strategies that work,
              and results you can measure.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link to={createPageUrl("Contact")} className="block">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-brand hover:bg-brand-hover active:scale-[0.98] text-onbrand font-semibold px-8 py-4 text-base sm:text-lg transition-all min-h-[52px] btn-ripple"
                >
                  Book a Free Strategy Call
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to={createPageUrl("Services")} className="block">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-2 border-white/70 bg-transparent text-white hover:bg-white hover:text-ink active:scale-[0.98] font-semibold px-8 py-4 text-base sm:text-lg transition-all min-h-[52px]"
                >
                  See Our Services
                </Button>
              </Link>
            </motion.div>

            {/* What every client gets */}
            <motion.ul
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row sm:flex-wrap gap-x-7 gap-y-2.5 pt-2"
            >
              {promises.map((promise) => (
                <li key={promise} className="flex items-center gap-2 text-sm text-white/90 font-medium">
                  <Check className="w-4 h-4 text-brand flex-shrink-0" />
                  {promise}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Right visual — desktop only */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="relative z-10 hidden lg:block"
          >
            <div className="relative w-full aspect-square">

              {/* The two arches from the logo: need, then more */}
              <Arches rise className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[88%] w-auto text-sand" />

              {/* Post card */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.75 }}
                className="absolute bottom-20 right-0 bg-white dark:bg-night-2 rounded-2xl shadow-2xl p-6 light-card w-64"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand to-brand" />
                  <div>
                    <p className="font-semibold text-ink dark:text-white text-sm">@needmoconsult</p>
                    <p className="text-xs text-neutral-500">Just now</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-2 bg-neutral-200 dark:bg-neutral-700 rounded-full w-full" />
                  <div className="h-2 bg-neutral-200 dark:bg-neutral-700 rounded-full w-3/4" />
                </div>
                <p className="mt-4 text-neutral-500 text-xs">Approved and ready to post</p>
              </motion.div>

              {/* Monthly steps card */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1.25 }}
                className="absolute top-10 left-0 bg-white dark:bg-night-2 rounded-2xl shadow-2xl p-5 light-card w-48"
              >
                <p className="text-xs text-neutral-500 mb-3">Your month</p>
                <ul className="space-y-2">
                  {["Plan", "Create", "Approve", "Post"].map((step) => (
                    <li key={step} className="flex items-center gap-2 text-sm font-semibold text-ink dark:text-white">
                      <Check className="w-4 h-4 text-brand" />
                      {step}
                    </li>
                  ))}
                </ul>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: scrolled ? 0 : 1 }}
        transition={{ duration: 0.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-xs text-white/80 font-medium tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2"
        >
          <div className="w-1 h-2 bg-brand rounded-full" />
        </motion.div>
      </motion.div>

    </section>
  );
}
