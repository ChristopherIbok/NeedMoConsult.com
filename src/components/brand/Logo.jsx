import React from "react";
import { useTheme } from "@/components/ui/ThemeProvider";

/**
 * NeedMo Consult logo: two arches, an n for need and a taller step that makes an m for more.
 * The artwork lives in /public/brand. "on-dark" is white, "on-light" is brown.
 *
 * - LogoHorizontal : the m beside needmo / CONSULT (header, documents)
 * - LogoStacked    : the m above needmo / CONSULT (square spaces)
 * - LogoFooter     : side by side, always white
 * - NMark          : the m alone
 * - NMIcon         : the app icon (joined arches at small sizes)
 * - LogoBadge      : round profile picture
 * - Arches         : the m as a large shape for backgrounds
 */
const ART = {
  side: { dark: "/brand/logo-on-dark.svg", light: "/brand/logo-on-light.svg", ratio: 3.554 },
  stacked: { dark: "/brand/stacked-on-dark.svg", light: "/brand/stacked-on-light.svg", ratio: 1.105 },
};

function useOnDark(forceLight, forceDark) {
  const { theme } = useTheme() || { theme: "light" };
  return forceDark || (!forceLight && theme === "dark");
}

function Art({ kind, dark, height, className = "" }) {
  const art = ART[kind];
  return (
    <img
      src={dark ? art.dark : art.light}
      alt="NeedMo Consult"
      height={height}
      width={Math.round(height * art.ratio)}
      style={{ height, width: "auto", display: "block" }}
      className={className}
    />
  );
}

export function LogoHorizontal({ forceLight = false, forceDark = false, size = "md", className = "" }) {
  const dark = useOnDark(forceLight, forceDark);
  const height = { sm: 32, md: 42, lg: 58, xl: 72 }[size] || 36;
  return <Art kind="side" dark={dark} height={height} className={className} />;
}

export function LogoStacked({ forceLight = false, forceDark = false, size = "md", className = "" }) {
  const dark = useOnDark(forceLight, forceDark);
  const height = { sm: 80, md: 110, lg: 150, xl: 190 }[size] || 110;
  return <Art kind="stacked" dark={dark} height={height} className={className} />;
}

export function LogoFooter({ className = "" }) {
  return <Art kind="side" dark height={60} className={className} />;
}

export function NMark({ size = 40, className = "" }) {
  return (
    <img src="/brand/m-brown.svg" alt="NeedMo" height={size} style={{ height: size, width: "auto", display: "block" }} className={className} />
  );
}

export function NMIcon({ size = 40, className = "" }) {
  return <img src={size > 32 ? "/brand/app-icon.svg" : "/brand/icon.svg"} alt="NeedMo icon" width={size} height={size} style={{ width: size, height: size, display: "block" }} className={className} />;
}

export function LogoBadge({ size = 120, className = "" }) {
  return (
    <img src="/brand/profile.svg" alt="NeedMo Consult" width={size} height={size} style={{ width: size, height: size, display: "block", borderRadius: "50%" }} className={className} />
  );
}

export function Arches({ className = "", rise = false }) {
  return (
    <svg viewBox="0 0 222 230" fill="currentColor" aria-hidden="true" className={`${rise ? "arches-rise " : ""}pointer-events-none ${className}`}>
      <path d="M0 230L0 137A60 60 0 0 1 120 137L120 230L78 230L78 137A18 18 0 0 0 42 137L42 230Z" />
      <path d="M78.048 69.367A72 72 0 0 1 222 72L222 230L180 230L180 72A30 30 0 0 0 120 72L120 100.944A70 70 0 0 0 78.048 69.367Z" />
    </svg>
  );
}

export default LogoHorizontal;
