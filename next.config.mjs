/**
 * Build static (`out/`) — se poate găzdui gratuit pe GitHub Pages / Netlify / orice server de fișiere.
 * NEXT_PUBLIC_BASE_PATH = subfolderul site-ului (ex. "/nutrimd" pe GitHub Pages), gol local.
 */
import { writeFileSync } from "node:fs";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Identificatorul versiunii: aplicația îl compară cu public/version.json ca să se actualizeze singură
// (pe iPhone, aplicația de pe ecranul principal rămâne altfel cu codul vechi în memorie).
const buildId = (process.env.GITHUB_SHA || String(Date.now())).slice(0, 12);
try { writeFileSync(new URL("./public/version.json", import.meta.url), JSON.stringify({ build: buildId })); } catch { /* ignorat */ }

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  reactStrictMode: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BUILD_ID: buildId },
};
export default nextConfig;
