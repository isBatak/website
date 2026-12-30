const { withPandaCss } = require('@pandacss/webpack/next');

const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  // remark-prism reads Prism's language files from disk via require.resolve, which breaks when bundled
  serverExternalPackages: ['remark-prism'],
  webpack(config, { isServer }) {
    // shader support
    config.module.rules.push({
      test: /\.(glsl|vs|fs|vert|frag)$/,
      exclude: /node_modules/,
      use: ['raw-loader', 'glslify-loader'],
    });

    return config;
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

module.exports = withBundleAnalyzer(withPandaCss(nextConfig));
