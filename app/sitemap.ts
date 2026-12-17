import { links, navigationHref, site } from "@/data/clinic";

export default function sitemap() {
  return links.map((label) => ({ url: site + navigationHref(label) }));
}
