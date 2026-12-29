import React from "react";
import { motion } from "framer-motion";
import {
  LogoHorizontal,
  LogoStacked,
  LogoBadge,
  NMIcon,
  LogoFooter,
} from "@/components/brand/Logo";

function Swatch({ hex, name, role }) {
  return (
    <div className="flex flex-col gap-2">
      <div
        className="h-20 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-sm"
        style={{ backgroundColor: hex }}
      />
      <p className="font-semibold text-ink dark:text-white text-sm">
        {name}
      </p>
      <p className="text-xs text-neutral-500 font-mono">{hex}</p>
      <p className="text-xs text-neutral-400">{role}</p>
    </div>
  );
}

function Card({ label, bg = "bg-white dark:bg-night-2", children }) {
  return (
    <div
      className={`rounded-2xl border border-neutral-200 dark:border-neutral-700 overflow-hidden ${bg}`}
    >
      <div className="p-6">{children}</div>
      <div className="px-6 py-3 bg-neutral-50 dark:bg-night-2 border-t border-neutral-200 dark:border-neutral-700">
        <p className="text-xs text-neutral-500 font-mono">{label}</p>
      </div>
    </div>
  );
}

export default function BrandKit() {
  return (
    <main className="pt-20 min-h-screen bg-sand-light dark:bg-night">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <p className="text-brand text-sm font-semibold uppercase tracking-widest mb-3">
            Brand Assets
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-ink dark:text-white mb-4">
            NeedMo Consult Brand Kit
          </h1>
          <p className="text-lg text-ink-soft dark:text-neutral-400 max-w-2xl">
            Official logo variations, color palette, typography, and usage
            guidelines for the NeedMo Consult brand.
          </p>
        </motion.div>

        {/* ── SECTION 1: Logo Variations ── */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold text-ink dark:text-white mb-2">
            Logo Variations
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-8">
            Use the horizontal version in the header. The stacked version works
            for square placements.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Horizontal — Light */}
            <Card label="Wide · On white">
              <div className="flex items-center justify-center py-8 bg-white rounded-xl">
                <LogoHorizontal forceLight size="md" />
              </div>
            </Card>

            {/* Horizontal — Dark */}
            <Card label="Wide · On brown" bg="bg-panel">
              <div className="flex items-center justify-center py-8 bg-panel on-brown rounded-xl">
                <LogoHorizontal forceDark size="md" />
              </div>
            </Card>

            {/* Horizontal — Large */}
            <Card label="Wide · Large">
              <div className="flex items-center justify-center py-8 rounded-xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-night-2 dark:to-night">
                <LogoHorizontal size="lg" />
              </div>
            </Card>

            {/* Stacked — Light */}
            <Card label="Stacked · On white">
              <div className="flex items-center justify-center py-10 bg-white rounded-xl">
                <LogoStacked forceLight size="md" />
              </div>
            </Card>

            {/* Stacked — Dark */}
            <Card label="Stacked · On brown" bg="bg-panel">
              <div className="flex items-center justify-center py-10 bg-panel on-brown rounded-xl">
                <LogoStacked forceDark size="md" />
              </div>
            </Card>

            {/* Stacked — Large */}
            <Card label="Stacked · Large">
              <div className="flex items-center justify-center py-10 rounded-xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-night-2 dark:to-night">
                <LogoStacked size="lg" />
              </div>
            </Card>

            {/* Footer version */}
            <Card label="Footer" bg="bg-panel">
              <div className="flex items-center justify-center py-8 bg-panel on-brown rounded-xl">
                <LogoFooter />
              </div>
            </Card>

            {/* Social Badge */}
            <Card label="Profile picture">
              <div className="flex items-center justify-center py-6 rounded-xl bg-neutral-100 dark:bg-night">
                <LogoBadge size={140} />
              </div>
            </Card>

            {/* Icon only — various sizes */}
            <Card label="Icon sizes">
              <div className="flex items-end justify-center gap-5 py-6">
                <div className="flex flex-col items-center gap-2">
                  <NMIcon size={16} />
                  <span className="text-xs text-neutral-400">16px</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <NMIcon size={24} />
                  <span className="text-xs text-neutral-400">24px</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <NMIcon size={32} />
                  <span className="text-xs text-neutral-400">32px</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <NMIcon size={48} />
                  <span className="text-xs text-neutral-400">48px</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <NMIcon size={64} />
                  <span className="text-xs text-neutral-400">64px</span>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* ── SECTION 2: Logo on Backgrounds ── */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold text-ink dark:text-white mb-2">
            Logo on Various Backgrounds
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-8">
            Approved background pairings to maintain legibility and brand
            consistency.
          </p>

          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { bg: "#FFFFFF", label: "White", dark: false },
              { bg: "#E8D9B5", label: "Sand", dark: false },
              { bg: "#94663F", label: "Brown", dark: true },
            ].map(({ bg, label, dark }) => (
              <div
                key={label}
                className="rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-700"
              >
                <div
                  className="flex items-center justify-center py-8 px-4"
                  style={{ background: bg }}
                >
                  {dark ? (
                    <LogoHorizontal forceDark size="sm" />
                  ) : (
                    <LogoHorizontal forceLight size="sm" />
                  )}
                </div>
                <div className="px-4 py-2.5 bg-white dark:bg-night-2">
                  <p className="text-xs text-neutral-500 font-mono">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── SECTION 3: Color Palette ── */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold text-ink dark:text-white mb-2">
            Color Palette
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-8">
            Brand colors and their intended use cases.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <Swatch hex="#94663F" name="Brown" role="Lead color" />
            <Swatch hex="#E8D9B5" name="Sand" role="Backgrounds and fine lines" />
            <Swatch hex="#FFFFFF" name="White" role="Space, and words on brown" />
            <Swatch hex="#2A211B" name="Ink" role="Text only" />
          </div>
        </section>

        {/* ── SECTION 4: Typography ── */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold text-ink dark:text-white mb-2">
            Typography Scale
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-8">
            Font family: Figtree for headings and body (minimalist sans-serif)
          </p>

          <div className="bg-white dark:bg-night-2 rounded-2xl border border-neutral-200 dark:border-neutral-700 p-8 space-y-6">
            {[
              {
                label: "H1 Display",
                size: "text-5xl",
                weight: "font-black",
                text: "Your Brand Deserves More.",
              },
              {
                label: "H2 Section",
                size: "text-4xl",
                weight: "font-bold",
                text: "Our Services",
              },
              {
                label: "H3 Card",
                size: "text-2xl",
                weight: "font-bold",
                text: "Content Creation",
              },
              {
                label: "H4 Sub",
                size: "text-xl",
                weight: "font-semibold",
                text: "Strategy-Led Approach",
              },
              {
                label: "Body Large",
                size: "text-lg",
                weight: "font-normal",
                text: "We help businesses grow their social presence with content that converts.",
              },
              {
                label: "Body Base",
                size: "text-base",
                weight: "font-normal",
                text: "Results-driven strategy tailored to your goals, audience, and platform.",
              },
              {
                label: "Caption",
                size: "text-sm",
                weight: "font-normal",
                text: "WHAT WE DO  ·  TRANSPARENT PRICING  ·  CLIENT SUCCESS",
              },
              {
                label: "Accent Label",
                size: "text-xs",
                weight: "font-semibold",
                text: "UPPERCASE TRACKING LABEL",
                accent: true,
              },
            ].map(({ label, size, weight, text, accent }) => (
              <div
                key={label}
                className="flex items-baseline gap-6 border-b border-neutral-100 dark:border-neutral-700 pb-6 last:border-0 last:pb-0"
              >
                <span className="w-28 text-xs text-neutral-400 font-mono flex-shrink-0">
                  {label}
                </span>
                <span
                  className={`${size} ${weight} ${
                    accent
                      ? "tracking-widest text-brand"
                      : "text-ink dark:text-white"
                  } leading-tight`}
                >
                  {text}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ── SECTION 5: Logo Usage Rules ── */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold text-ink dark:text-white mb-2">
            Logo Usage Rules
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-8">
            Keep the logo clear and consistent across all touchpoints.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Do */}
            <div className="bg-white dark:bg-night-2 rounded-2xl border border-green-200 dark:border-green-900 p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <h3 className="font-bold text-ink dark:text-white">Do</h3>
              </div>
              <ul className="space-y-3 text-sm text-ink-soft dark:text-neutral-300">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 font-bold mt-0.5">✓</span>
                  Use the brown logo on white and sand
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 font-bold mt-0.5">✓</span>
                  Keep clear space of a one leg of the m on every side
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 font-bold mt-0.5">✓</span>
                  Use the white logo on brown
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 font-bold mt-0.5">✓</span>
                  Scale it evenly. Never stretch or squash it
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 font-bold mt-0.5">✓</span>
                  Use the round m on brown for social media profile photos
                </li>
              </ul>
            </div>

            {/* Don't */}
            <div className="bg-white dark:bg-night-2 rounded-2xl border border-red-200 dark:border-red-900 p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✕</span>
                </div>
                <h3 className="font-bold text-ink dark:text-white">
                  Don't
                </h3>
              </div>
              <ul className="space-y-3 text-sm text-ink-soft dark:text-neutral-300">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold mt-0.5">✕</span>
                  Change the font, letter spacing or capitals of needmo CONSULT
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold mt-0.5">✕</span>
                  Put the brown logo on dark or busy backgrounds
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold mt-0.5">✕</span>
                  Rotate, flip, or add effects (shadows, outlines) to the logo
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold mt-0.5">✕</span>
                  Change the shape of the arches or close the gap between them
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold mt-0.5">✕</span>
                  Color one arch differently from the other
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── SECTION 6: Favicon Spec ── */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold text-ink dark:text-white mb-2">
            Favicon &amp; App Icon
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-8">
            The white m on brown is used for browser tabs and app icons. At small sizes the arches are joined so they stay clear.
          </p>
          <div className="flex flex-wrap gap-8 items-end">
            {[16, 32, 48, 64, 96, 128].map((size) => (
              <div key={size} className="flex flex-col items-center gap-3">
                <div className="bg-white dark:bg-night-2 rounded-xl p-4 shadow border border-neutral-200 dark:border-neutral-700">
                  <NMIcon size={size} />
                </div>
                <span className="text-xs text-neutral-500 font-mono">
                  {size}×{size}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
