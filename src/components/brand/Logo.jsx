import React from "react";
import { useTheme } from "@/components/ui/ThemeProvider";

/**
 * NeedMo Consult logo.
 * The artwork lives in /public/brand. "on-dark" has white lettering, "on-light" has black.
 *
 * - LogoHorizontal : N beside needmo / CONSULT (header, documents)
 * - LogoStacked    : N above needmo / CONSULT (hero, square spaces)
 * - LogoFooter     : side by side, always for dark backgrounds
 * - NMark          : the gold N alone
 * - NMIcon         : the gold N on a black tile (app icon, favicon)
 * - LogoBadge      : square profile picture
 */
const ART = {
  side: { dark: "/brand/logo-on-dark.svg", light: "/brand/logo-on-light.svg", ratio: 4.640 },
  stacked: { dark: "/brand/stacked-on-dark.svg", light: "/brand/stacked-on-light.svg", ratio: 1.313 },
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
  const height = { sm: 28, md: 36, lg: 48, xl: 60 }[size] || 36;
  return <Art kind="side" dark={dark} height={height} className={className} />;
}

export function LogoStacked({ forceLight = false, forceDark = false, size = "md", className = "" }) {
  const dark = useOnDark(forceLight, forceDark);
  const height = { sm: 80, md: 110, lg: 150, xl: 190 }[size] || 110;
  return <Art kind="stacked" dark={dark} height={height} className={className} />;
}

export function LogoFooter({ className = "" }) {
  return <Art kind="side" dark height={52} className={className} />;
}

export function NMark({ size = 40, className = "" }) {
  return (
    <img src="/brand/n-gold.svg" alt="NeedMo N" height={size} style={{ height: size, width: "auto", display: "block" }} className={className} />
  );
}

export function NMIcon({ size = 40, className = "" }) {
  return <img src="/brand/icon.svg" alt="NeedMo icon" width={size} height={size} style={{ width: size, height: size, display: "block" }} className={className} />;
}

export function LogoBadge({ size = 120, className = "" }) {
  return (
    <div
      className={`flex items-center justify-center rounded-full bg-[#161616] ${className}`}
      style={{ width: size, height: size }}
    >
      <NMark size={size * 0.46} />
    </div>
  );
}

export default LogoHorizontal;
