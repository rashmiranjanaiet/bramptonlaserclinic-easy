import { site } from "@/data/clinic";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: site + "/sitemap.xml",
  };
}
