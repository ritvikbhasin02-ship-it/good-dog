import Image from "next/image";

/** On-brand gradient fallbacks: teal to greige, cool tones only. */
const tones = [
  "linear-gradient(160deg, #0e4753 0%, #2f6672 50%, #d9d6ce 100%)",
  "linear-gradient(200deg, #09323b 0%, #0e4753 42%, #7f9ea3 100%)",
  "linear-gradient(135deg, #0e4753 0%, #5c7a4e 58%, #d9d6ce 100%)",
  "linear-gradient(180deg, #2f6672 0%, #0e4753 38%, #c3cdcc 100%)",
  "linear-gradient(145deg, #09323b 0%, #3f6a73 52%, #d9d6ce 100%)",
  "linear-gradient(210deg, #0e4753 0%, #6f9094 60%, #e4e7e6 100%)",
];

function toneFor(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return h % tones.length;
}

/**
 * Fills its (relatively positioned) parent. Shows the real image when `exists`,
 * otherwise a gradient with a paw watermark. Safe in server and client components.
 */
export function ImageFill({
  src,
  alt,
  exists,
  sizes = "100vw",
  priority = false,
  showLabel = true,
  imgClassName = "",
}: {
  src: string;
  alt: string;
  exists: boolean;
  sizes?: string;
  priority?: boolean;
  showLabel?: boolean;
  imgClassName?: string;
}) {
  if (exists) {
    return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${imgClassName}`} />;
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={`absolute inset-0 overflow-hidden ${imgClassName}`}
      style={{ backgroundImage: tones[toneFor(src)] }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 15%, rgba(255,255,255,0.14), transparent 45%), radial-gradient(circle at 10% 90%, rgba(9,50,59,0.35), transparent 50%)",
        }}
      />
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 64 64"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[46%] max-h-72 -translate-x-1/2 -translate-y-1/2 text-white opacity-[0.12]"
        fill="currentColor"
      >
        <ellipse cx="20" cy="26" rx="5.5" ry="7.5" transform="rotate(-15 20 26)" />
        <ellipse cx="44" cy="26" rx="5.5" ry="7.5" transform="rotate(15 44 26)" />
        <ellipse cx="29" cy="17" rx="5" ry="7" />
        <ellipse cx="35" cy="17" rx="5" ry="7" />
        <path d="M32 29c-8 0-14 7-14 13 0 5 4 7 8 7 3 0 4-1.5 6-1.5s3 1.5 6 1.5c4 0 8-2 8-7 0-6-6-13-14-13z" />
      </svg>
      {showLabel && (
        <span className="absolute bottom-3 left-3 max-w-[85%] rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase leading-snug tracking-[0.12em] text-ink">
          {alt}
        </span>
      )}
    </div>
  );
}
