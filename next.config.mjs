/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "assets.pokemon.com", pathname: "/assets/cms2/img/pokedex/detail/**" },
    ],
  },
};

export default nextConfig;
