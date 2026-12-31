import React from "react";
import SEO from "@/components/ui/SEO";
import { motion } from "framer-motion";
import {
  Target,
  TrendingUp,
  Heart,
  Award,
  Zap,
  Shield,
} from "lucide-react";
import ContactCTA from "@/components/landing/ContactCTA";

const values = [
  {
    icon: Target,
    title: "Results Over Vanity",
    description:
      "We measure success by outcomes that matter — not likes for the sake of likes.",
  },
  {
    icon: Zap,
    title: "Strategic Creativity",
    description:
      "Every piece of content serves a purpose in your larger growth strategy.",
  },
  {
    icon: Heart,
    title: "Client Partnership",
    description:
      "We treat your brand like our own, because your success is our success.",
  },
  {
    icon: Shield,
    title: "Transparency",
    description:
      "Clear communication, honest reporting, and no hidden surprises.",
  },
];

const promises = [
  { title: "You approve", label: "every post before it goes out" },
  { title: "You own", label: "your accounts, videos and content" },
  { title: "You see", label: "plain reports on what worked" },
  { title: "You know", label: "the price before we start" },
];

export default function About() {
  return (
    <main className="pt-20">
      <SEO
        title="About Us | NeedMo Consult"
        description="NeedMo Consult is a results-driven social media agency built for brands that refuse to settle. Learn about our mission, values, and founder."
        url="https://needmoconsult.com/About"
      />
      {/* Hero */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-white to-sand-light dark:from-night dark:to-night-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <p className="text-brand text-sm font-semibold uppercase tracking-widest mb-4">
                About Us
              </p>
              <h1 className="text-4xl md:text-5xl font-bold text-ink dark:text-white mb-6 leading-tight">
                Built for Brands That Refuse to Settle
              </h1>
              <p className="text-lg text-ink-soft dark:text-neutral-400 leading-relaxed mb-6">
                NeedMo Consult is a results-driven social media agency for
                businesses, creators, and brands that know they deserve more. We
                don't believe in vanity metrics. We believe in strategy,
                creativity, and consistency — and we measure success by the
                results we deliver.
              </p>
              <p className="text-lg text-ink-soft dark:text-neutral-400 leading-relaxed">
                Whether you're a local business building your first social
                presence or an established brand scaling to new platforms, we're
                here to help you show up online with confidence, clarity, and
                content that actually converts.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                {promises.map((promise, index) => (
                  <motion.div
                    key={promise.title}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                    className="bg-white dark:bg-night-2 rounded-2xl p-6 text-center shadow-lg"
                  >
                    <p className="text-xl sm:text-2xl font-bold text-brand">
                      {promise.title}
                    </p>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                      {promise.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-panel on-brown dark:bg-night-2">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Award className="w-12 h-12 text-brand mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-neutral-300 leading-relaxed">
              To empower businesses and creators with strategic, creative, and
              results-driven social media solutions that build real connections
              and drive measurable growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white dark:bg-night">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-brand text-sm font-semibold uppercase tracking-widest mb-4">
              What We Stand For
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white">
              Our Core Values
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand/10 flex items-center justify-center mx-auto mb-5">
                  <value.icon className="w-7 h-7 text-brand" />
                </div>
                <h3 className="text-lg font-bold text-ink dark:text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-ink-soft dark:text-neutral-400 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="py-20 bg-sand-light dark:bg-night-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-brand text-sm font-semibold uppercase tracking-widest mb-4">
              Meet The Founder
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mb-4">
              Christopher Ibok
            </h2>
            <p className="text-lg text-ink-soft dark:text-neutral-400 max-w-2xl mx-auto">
              Christopher is a music producer, audio engineer and video editor
              with a degree in music. He has worked in television, and he leads
              the work on every account himself.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-20 bg-white dark:bg-night">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-brand text-sm font-semibold uppercase tracking-widest mb-4">
                Why Choose Us
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mb-6">
                What Sets NEEDMO Apart
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: "Results-First Approach",
                    desc: "Every decision ties back to your business goals, not vanity metrics.",
                  },
                  {
                    title: "Transparent Partnership",
                    desc: "Regular reporting, open communication, and no hidden fees.",
                  },
                  {
                    title: "Flexible Solutions",
                    desc: "Two clear plans, and a custom one if you need it.",
                  },
                  {
                    title: "Dedicated Support",
                    desc: "You work directly with our founder, who knows your brand.",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 hover:bg-brand/10 transition-colors">
                      <TrendingUp className="w-4 h-4 text-brand" />
                    </div>
                    <div>
                      <h3 className="font-bold text-ink dark:text-white mb-1">
                        {item.title}
                      </h3>
                      <p className="text-ink-soft dark:text-neutral-400 text-sm">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=500&fit=crop"
                alt=""
                className="rounded-2xl shadow-2xl"
                loading="lazy"
                width="600"
                height="500"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </main>
  );
}
