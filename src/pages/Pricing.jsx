import React from "react";
import SEO from "@/components/ui/SEO";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Star, HelpCircle, ArrowRight } from "lucide-react";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import ContactCTA from "@/components/landing/ContactCTA";

const packages = [
  {
    name: "Starter",
    target: "Keeping your pages active",
    price: "₦200,000",
    features: ["4 original videos a month","8 posts a month","TikTok and Instagram managed","Editing and posting","Your own content plan","A clean-up of your pages","One report a month"],
    notIncluded: ["Replies to comments and messages","Paid ads"],
  },
  {
    name: "Growth",
    target: "Growing your audience",
    price: "₦450,000",
    recommended: true,
    features: ["12 original videos a month","36 posts a month","TikTok, Instagram and YouTube managed","Editing and posting","Your own content plan","A clean-up of your pages","Replies to comments and messages","A report every two weeks","Basic paid ads support"],
    notIncluded: [],
  },
];

const faqs = [
  { question: "What platforms do you manage?", answer: "Starter covers TikTok and Instagram. Growth covers TikTok, Instagram and YouTube. We can add other platforms, and we agree the cost with you first." },
  { question: "How long are your contracts?", answer: "The first agreement is for 3 months. After that you continue month by month. Payment is due at the start of each month." },
  { question: "What if I need something not included in a package?", answer: "We're happy to create custom packages! Contact us to discuss your specific needs and we'll build a solution that fits." },
  { question: "How do you measure results?", answer: "We record where your accounts stand in the first week, then report views, reach, shares, saves and followers against that. We do not promise follower numbers, because nobody honestly can." },
  { question: "What costs extra?", answer: "Money spent on ads, travel for filming, extra platforms and any tax that applies. We agree all of these with you first." },
  { question: "Can I upgrade or downgrade my package?", answer: "Yes. You can move up from Starter to Growth at the start of any month. After the first 3 months, you can also move down." },
  { question: "Do you require access to our accounts?", answer: "Yes, through each platform's own team settings. Please never send us passwords. You can remove our access at any time." },
];

export default function Pricing() {
  return (
    <main className="pt-20">
      <SEO
        title="Pricing & Packages"
        description="Social media management from ₦200,000 a month. Growth is ₦450,000 a month with 12 original videos and 36 posts. Custom packages available."
        type="website"
        tags={["pricing","social media packages","content management","Nigeria","digital marketing"]}
      />

      {/* Hero */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-sand-light to-white dark:from-night dark:to-night-2">
        <div className="site-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <p className="text-brand text-sm font-semibold uppercase tracking-widest mb-4">Transparent Pricing</p>
            <h1 className="text-4xl md:text-5xl font-bold text-ink dark:text-white mb-6">Simple, Flexible Pricing</h1>
            <p className="text-lg text-ink-mute dark:text-neutral-400 mb-4">Two clear plans. You know what you get and what it costs before we start.</p>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">All prices are in Nigerian naira.</p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-sand-light dark:bg-night">
        <div className="site-container">
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className={`relative bg-white dark:bg-night-2 rounded-2xl p-4 sm:p-6 border-2 transition-all duration-300 hover:border-brand ${
                  pkg.recommended
                    ? "border-brand scale-[1.02] shadow-xl"
                    : "border-neutral-200 dark:border-night-3 overflow-hidden"
                }`}
              >
                {pkg.recommended && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand text-onbrand font-semibold px-4 py-1 whitespace-nowrap">
                    <Star className="w-3 h-3 mr-1 fill-current" />
                    Recommended
                  </Badge>
                )}

                <div className="text-center mb-4 sm:mb-6 pt-2">
                  <h3 className="text-lg sm:text-xl font-bold text-ink dark:text-white mb-1 sm:mb-2">{pkg.name}</h3>
                  <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 italic mb-3 sm:mb-4">{pkg.target}</p>
                  <div>
                    <span className="text-3xl sm:text-4xl font-bold text-ink dark:text-white">{pkg.price}</span>
                    <span className="text-neutral-500 dark:text-neutral-400 text-sm">/mo</span>
                  </div>
                </div>

                <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
                  <div>
                    <p className="text-[10px] sm:text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase mb-2 sm:mb-3">What's Included</p>
                    <ul className="space-y-1.5 sm:space-y-2">
                      {pkg.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand flex-shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm text-ink-soft dark:text-neutral-300 leading-tight">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {pkg.notIncluded.length > 0 && (
                    <div>
                      <p className="text-[10px] sm:text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase mb-2 sm:mb-3">Not Included</p>
                      <ul className="space-y-1.5 sm:space-y-2">
                        {pkg.notIncluded.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="w-1.5 h-0.5 bg-neutral-300 dark:bg-neutral-600 rounded" />
                            </span>
                            <span className="text-xs sm:text-sm text-neutral-400 leading-tight">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <Link to={createPageUrl("Contact")} className="block">
                  <Button className={`w-full font-semibold transition-all hover:scale-[1.02] text-sm sm:text-base ${
                    pkg.recommended
                      ? "bg-brand hover:bg-brand-hover text-onbrand"
                      : "bg-panel hover:bg-panel-hover text-white dark:bg-white dark:text-ink dark:hover:bg-neutral-100"
                  }`}>
                    Get Started
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-ink-mute dark:text-neutral-400 mb-2">Need something custom? Let's build a package that fits your exact needs.</p>
            <Link to={createPageUrl("Contact")} className="text-brand font-medium hover:underline inline-flex items-center gap-1">
              Contact us for custom pricing <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white dark:bg-night-2">
        <div className="site-container max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <HelpCircle className="w-10 h-10 text-brand mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mb-4">Frequently Asked Questions</h2>
          </motion.div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <AccordionItem value={`item-${index}`} className="bg-sand-light dark:bg-night-2 rounded-xl px-6 border-none shadow-sm">
                  <AccordionTrigger className="text-left font-semibold text-ink dark:text-white hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-ink-mute dark:text-neutral-400 pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </section>

      <ContactCTA />
    </main>
  );
}
