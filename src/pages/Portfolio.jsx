import React, { useState } from "react";
import SEO from "@/components/ui/SEO";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Play, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import VideoModal from "@/components/portfolio/VideoModal";
import ContactCTA from "@/components/landing/ContactCTA";

const R2 = "https://assets.needmoconsult.com";

// orientation: "vertical" | "horizontal"
// For R2 files use: `${R2}/filename.mp4` or `${R2}/filename.jpg`
// For YouTube use videoId. For self-hosted use videoSrc.
const portfolioItems = [
  {
    id: 1, type: "self", orientation: "vertical",
    client: "Test project on Upwork", project: "Real Estate Video",
    description: "A fast-paced real estate video edited for TikTok and Instagram.",
    src: "https://assets.needmoconsult.com/Kafeel-Amed-Reall-Estate-Test-Clip.mp4"
  },
  {
    id: 3, type: "self", orientation: "vertical",
    client: "Eunice Thomas", project: "Birthday Celebration Video",
    description: "A birthday video with creative editing.",
    src: "https://assets.needmoconsult.com/HAPPY%20BIRTHDAY%20EUNICE%20THOMAS.mp4"
  },
  {
    id: 4, type: "self", orientation: "vertical",
    client: "Nik Shevchenko", project: "Content Creation & Management",
    description: "AI Omni Necklace | Product Launch Promo.",
    src: "https://assets.needmoconsult.com/Omi-Neklace.mp4"
  },
  {
    id: 5, type: "self", orientation: "horizontal",
    client: "Nova", project: "Brand Showreel",
    description: "Landscape showreel showcasing brand highlights and creative direction.",
    src: "https://assets.needmoconsult.com/Nova%201.mp4"
  },
  {
    id: 6, type: "self", orientation: "vertical",
    client: "Upwork client", project: "8 Creatives - Month One",
    description: "A completed Upwork job: 8 creatives in month one.",
    src: "https://assets.needmoconsult.com/8Creatives-Month-One.mp4"
  },
  {
    id: 7, type: "self", orientation: "vertical",
    client: "Summer Campaign", project: "June in 45 Seconds",
    description: "A vertical video showcasing summer highlights in a fast-paced 45-second format.",
    src: "https://assets.needmoconsult.com/June-in-45sec.mp4"
  },
];

export default function Portfolio() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <main className="pt-20">
      <SEO
        title="Portfolio"
        description="See videos we have edited: promos, showreels, real estate and celebration videos."
        type="website"
        tags={["portfolio","video editing","content creation"]}
      />

      {/* Hero */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-sand-light to-white dark:from-night dark:to-night-2">
        <div className="site-container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
            <p className="text-brand text-sm font-semibold uppercase tracking-widest mb-4">Our Work</p>
            <h1 className="text-4xl md:text-5xl font-bold text-ink dark:text-white mb-6">See Our Work</h1>
            <p className="text-lg text-ink-mute dark:text-neutral-400">A few of the videos we have edited. Press play and judge for yourself.</p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 bg-sand-light dark:bg-night-2">
        <div className="site-container">
           {/* Masonry-style grid: all items take square aspect */}
           <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
             <AnimatePresence>
               {portfolioItems.map((item, index) => {
                 const aspectClass = "aspect-[1/1]";

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="group break-inside-avoid bg-white dark:bg-night-2 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                  >
                    {/* Thumbnail */}
                    <div className={`relative ${aspectClass} overflow-hidden`}>
                      {item.thumbnail ? (
                        <img
                          src={item.thumbnail.startsWith("http") ? item.thumbnail : `${R2}/${item.thumbnail}`}
                          alt={`${item.project} - ${item.client}`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      ) : (
                        <video
                          src={`${item.src}#t=0.1`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          muted
                          playsInline
                          preload="metadata"
                        />
                      )}
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-panel/90 via-panel/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                        <p className="text-white/90 text-sm mb-3 line-clamp-2">{item.description}</p>
                      </div>
                      {/* Play button */}
                      {(item.type === "video" || item.type === "self") && (
                        <button
                          onClick={() => setSelectedItem(item)}
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-brand rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110"
                        >
                          <Play className="w-6 h-6 text-white fill-white ml-1" />
                        </button>
                      )}
                      {/* Orientation tag */}
                        {(item.type === "video" || item.type === "self") && (
                         <span className="absolute bottom-4 left-4 text-[10px] bg-black/50 text-white px-2 py-0.5 rounded-full uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                           {item.orientation === "vertical" ? "Vertical" : "Horizontal"}
                         </span>
                       )}
                    </div>

                    {/* Card footer */}
                    <div className="p-5">
                      <p className="text-sm text-brand font-medium mb-1">{item.client}</p>
                      <h3 className="text-base font-bold text-ink dark:text-white">{item.project}</h3>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white dark:bg-night">
        <div className="site-container max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mb-4">Ready to See Your Brand Here?</h2>
            <p className="text-lg text-ink-mute dark:text-neutral-400 mb-8">Tell us what you are working on and we will show you how we can help.</p>
            <Link to={createPageUrl("Contact")}>
              <Button size="lg" className="bg-brand hover:bg-brand-hover text-onbrand font-semibold px-8">
                Start Your Project <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <ContactCTA />
      <VideoModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </main>
  );
}
