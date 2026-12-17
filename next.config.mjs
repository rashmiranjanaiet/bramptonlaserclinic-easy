import { networkInterfaces } from "node:os";

const localAddresses = Object.values(networkInterfaces())
  .flat()
  .filter(
    (entry) =>
      entry?.family === "IPv4" &&
      !entry.internal &&
      /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(entry.address),
  )
  .map((entry) => entry.address);

export default {
  allowedDevOrigins: localAddresses,
  turbopack: { root: process.cwd() },
  devIndicators: false,
  images: { qualities: [75, 90] },
};
