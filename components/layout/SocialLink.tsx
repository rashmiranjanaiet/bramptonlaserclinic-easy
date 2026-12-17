const platforms = {
  Facebook: "https://www.facebook.com/p/Brampton-Laser-Clinic-100063945697549/",
  Instagram: "https://www.instagram.com/bramptonlaser/",
};

export default function SocialLink({
  platform,
}: {
  platform: keyof typeof platforms;
}) {
  return (
    <a
      href={platforms[platform]}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit Brampton Laser Clinic on ${platform}`}
    >
      {platform === "Instagram" ? (
        <svg
          viewBox="0 0 24 24"
          width="17"
          height="17"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="18" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      ) : (
        <span className="social-facebook" aria-hidden="true">
          f
        </span>
      )}
    </a>
  );
}
