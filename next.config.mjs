/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export: the build emits a plain HTML/CSS/JS site into ./out,
  // which is what GitHub Pages serves. Vercel also supports this mode.
  output: "export",
};

export default nextConfig;
