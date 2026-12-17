import { permanentRedirect } from "next/navigation";
import { beforeAfterPath } from "@/data/clinic";

export default function GalleryRedirect() {
  permanentRedirect(beforeAfterPath);
}
