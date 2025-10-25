import type { NextConfig } from "next";
import createMDX from '@next/mdx';

const withMDX = createMDX({ extension: /\.mdx$/ });

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode:true,
  reactCompiler: true,
  pageExtensions: ["ts", "tsx", "mdx"],
}


export default withMDX(nextConfig);