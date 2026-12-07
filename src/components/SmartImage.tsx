import { imageExists } from "@/lib/images";
import { ImageFill } from "./ImageFill";

/**
 * Renders a real <img> from /images/... when the file exists in /public, and an
 * on-brand teal-to-greige gradient otherwise. Server component.
 * `ratio` is a Tailwind aspect class; omit it and size the container via className.
 */
export function SmartImage({
  src,
  alt,
  ratio = "",
  className = "",
  sizes,
  priority,
  showLabel = false,
  imgClassName,
  children,
}: {
  src: string;
  alt: string;
  ratio?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  showLabel?: boolean;
  imgClassName?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? "" : "relative"} overflow-hidden bg-greige ${ratio} ${className}`}>
      <ImageFill
        src={src}
        alt={alt}
        exists={imageExists(src)}
        sizes={sizes}
        priority={priority}
        showLabel={showLabel}
        imgClassName={imgClassName}
      />
      {children}
    </div>
  );
}
