import Image from "next/image";

export default function Wordmark({ onDark = false }: { onDark?: boolean }) {
  return (
    <a className="mast" href="/">
      <Image
        src={onDark ? "/logo/logo.png" : "/logo/logo2.png"}
        alt="Brampton Laser Clinic"
        width={350}
        height={112}
        unoptimized
        loading={onDark ? "lazy" : "eager"}
      />
    </a>
  );
}
