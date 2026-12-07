import { Breadcrumbs } from "./Breadcrumbs";
import { SmartImage } from "./SmartImage";

/**
 * Page banner. `title` is the keyword-led H1; `intro` is the opening paragraph
 * where pages wrap the primary keyword in <strong>. With `image`, shows a teal
 * banner with the photo (or gradient) behind.
 */
export function PageHeader({
  eyebrow,
  title,
  intro,
  trail,
  image,
  imageAlt = "",
}: {
  eyebrow?: string;
  title: string;
  intro?: React.ReactNode;
  trail: { name: string; path: string }[];
  image?: string;
  imageAlt?: string;
}) {
  if (image) {
    return (
      <header className="on-dark relative isolate overflow-hidden bg-teal text-white">
        <SmartImage src={image} alt={imageAlt} className="absolute inset-0 -z-10 h-full" sizes="100vw" priority />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-teal-deep/90 via-teal-deep/60 to-teal-deep/20" />
        <div className="wrap py-14 md:py-24">
          <Breadcrumbs trail={trail} dark />
          {eyebrow && <p className="eyebrow mt-8 text-greige">{eyebrow}</p>}
          <h1 className="mt-3 max-w-3xl text-4xl md:text-6xl">{title}</h1>
          {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{intro}</p>}
        </div>
      </header>
    );
  }
  return (
    <header className="border-b border-greige bg-white">
      <div className="wrap py-10 md:py-16">
        <Breadcrumbs trail={trail} />
        {eyebrow && <p className="eyebrow mt-7 text-berry">{eyebrow}</p>}
        <h1 className="mt-3 max-w-4xl text-4xl text-teal md:text-6xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{intro}</p>}
      </div>
    </header>
  );
}
