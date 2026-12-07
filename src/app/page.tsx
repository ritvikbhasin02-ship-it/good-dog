import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { brand, welfareLine } from "@/site.config";
import { categories, featuredProducts } from "@/data/products";
import { posts } from "@/data/journal";
import { impactStats } from "@/data/impact";
import { SmartImage } from "@/components/SmartImage";
import { Icon, type IconName } from "@/components/Icons";
import { SubscribeForm } from "@/components/SubscribeForm";
import { ProductCard } from "@/components/ProductCard";

export const metadata = {
  ...pageMeta({
    title: `${brand.name}: ${brand.tagline}`,
    description: "Dog food, treats, care and gear with a mission on every pack. A share of every order funds dog rescue and welfare.",
    path: "/",
  }),
  title: { absolute: `${brand.name}: ${brand.tagline} | Dog food, treats and care` },
};

const values: { icon: IconName; t: string }[] = [
  { icon: "leaf", t: "Clear ingredients" },
  { icon: "bowl", t: "No mystery meat" },
  { icon: "paw", t: "Every life stage" },
  { icon: "heart", t: "A share funds rescue" },
];

const catImages: Record<string, string> = {
  food: "/images/category-food.jpg",
  treats: "/images/category-treats.jpg",
  care: "/images/category-care.jpg",
  gear: "/images/category-gear.jpg",
};

const steps = [
  { n: "1", t: "Tell us about your dog", d: "Size, age and how active they are." },
  { n: "2", t: "We suggest a plan", d: "A food, a pack size and a delivery rhythm." },
  { n: "3", t: "Reserve your place", d: "Subscriptions open soon. Nothing is ordered or charged." },
];

export default function Home() {
  const featured = featuredProducts();
  return (
    <>
      {/* 1. Hero */}
      <section aria-label="Introduction" className="on-dark relative isolate overflow-hidden bg-teal-deep text-white">
        <SmartImage
          src="/images/hero.jpg"
          alt="A dog and its owner walking together in soft morning light"
          className="absolute inset-0 -z-10 h-full"
          sizes="100vw"
          priority
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-teal-deep/85 via-teal-deep/50 to-transparent" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-teal-deep/60 to-transparent" />
        <div className="wrap flex min-h-[78vh] flex-col justify-end pb-16 pt-28 md:min-h-[84vh] md:pb-24">
          <p className="eyebrow rise-1 text-greige">{brand.tagline}</p>
          <h1 className="rise-2 mt-5 max-w-3xl text-5xl leading-[1] md:text-7xl">Kind dog food for good dogs.</h1>
          <p className="rise-3 mt-6 max-w-xl text-lg leading-relaxed text-white/90">
            Good Dog makes <strong className="font-bold">dog food</strong>, treats and everyday care with a mission on every pack:{" "}
            {welfareLine().charAt(0).toLowerCase() + welfareLine().slice(1)}
          </p>
          <div className="rise-3 mt-9 flex flex-wrap gap-3">
            <Link href="/food" className="btn btn-light">Build your dog&apos;s plan</Link>
            <Link href="/shop" className="btn btn-outline-light">Shop the range</Link>
          </div>
        </div>
      </section>

      {/* 2. Values band */}
      <section aria-label="What we stand for" className="border-b border-greige bg-white">
        <ul className="wrap grid grid-cols-2 gap-x-6 gap-y-4 py-6 md:grid-cols-4">
          {values.map((v) => (
            <li key={v.t} className="flex items-center gap-3 text-sm font-bold text-teal md:justify-center">
              <Icon name={v.icon} className="h-6 w-6 shrink-0 text-moss-deep" />
              {v.t}
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Shop categories */}
      <section aria-labelledby="cats-h" className="wrap pt-20 md:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-berry">Shop by category</p>
            <h2 id="cats-h" className="mt-3 text-4xl text-teal md:text-5xl">Everything for a good dog</h2>
          </div>
          <Link href="/shop" className="link-u text-sm font-bold text-teal">View all products</Link>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {categories.map((c) => (
            <li key={c.id}>
              <Link href={`/shop#${c.id}`} className="group block">
                <SmartImage
                  src={catImages[c.id]}
                  alt={`${c.label} for dogs`}
                  ratio="aspect-[4/5]"
                  className="rounded-3xl"
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 100vw"
                  imgClassName="transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-[1.05]"
                >
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-teal-deep/80 via-teal-deep/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <h3 className="text-3xl">{c.label}</h3>
                    <p className="mt-1 text-sm text-white/90">{c.blurb}</p>
                    <span className="eyebrow link-u mt-4 inline-block">Shop {c.label.toLowerCase()}</span>
                  </div>
                </SmartImage>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Featured rail */}
      <section aria-labelledby="feat-h" className="pt-20 md:pt-28">
        <div className="wrap flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-berry">Featured</p>
            <h2 id="feat-h" className="mt-3 text-4xl text-teal md:text-5xl">Start with these</h2>
            <p className="mt-3 max-w-xl text-ink-soft">Our core range: a complete daily meal, a puppy recipe, a wet topper, training treats and everyday kit.</p>
          </div>
          <Link href="/shop" className="link-u text-sm font-bold text-teal">Shop everything</Link>
        </div>
        <ul className="scrollbar-thin mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 pl-[max(1.25rem,calc((100vw-78rem)/2))] pr-5 md:pl-[max(2rem,calc((100vw-78rem)/2))]">
          {featured.map((p) => (
            <li key={p.slug} className="w-[68vw] shrink-0 snap-start sm:w-[36vw] lg:w-[19rem]">
              <ProductCard p={p} sizes="(min-width: 1024px) 19rem, 70vw" />
            </li>
          ))}
        </ul>
      </section>

      {/* 5. Mission split */}
      <section aria-labelledby="mission-h" className="mt-20 bg-white md:mt-28">
        <div className="grid md:grid-cols-2">
          <SmartImage
            src="/images/mission.jpg"
            alt="A rescued dog resting on a blanket, looking calm"
            ratio="aspect-[4/5] md:aspect-auto"
            className="md:min-h-[36rem]"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
          <div className="flex flex-col justify-center px-6 py-14 md:px-14 lg:px-20">
            <p className="eyebrow text-berry">Our mission</p>
            <h2 id="mission-h" className="mt-4 text-4xl text-teal md:text-5xl">A bit of good, on every order</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">
              Good Dog means kindness. {welfareLine()} We will show exactly where it goes as partners and figures are confirmed.
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-3">
              {impactStats.map((s) => (
                <div key={s.id} className="flex flex-col-reverse rounded-2xl bg-mist p-4 text-center">
                  <dd className="font-display text-2xl font-semibold text-berry">{s.value === null ? "Soon" : s.value}</dd>
                  <dt className="mt-1 text-xs font-medium text-ink-soft">{s.label}</dt>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <Link href="/mission" className="btn btn-ghost">Read our mission</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Plan builder teaser */}
      <section aria-labelledby="plan-h" className="on-dark bg-teal text-white">
        <div className="wrap grid items-center gap-12 py-20 md:py-24 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow text-greige">Food &amp; plans</p>
            <h2 id="plan-h" className="mt-3 text-4xl md:text-5xl">Tell us about your dog and we&apos;ll suggest a plan.</h2>
            <p className="mt-5 max-w-md text-lg text-white/90">
              Pick a size, age and activity level. We suggest a food, a pack size and a delivery rhythm: every 2, 4 or 6 weeks.
            </p>
            <Link href="/food" className="btn btn-light mt-8">Start the plan builder</Link>
          </div>
          <ol className="grid gap-4 sm:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="rounded-2xl border border-white/30 p-5">
                <span className="font-display text-4xl text-greige">{s.n}</span>
                <h3 className="mt-3 text-xl">{s.t}</h3>
                <p className="mt-2 text-sm text-white/85">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Journal teaser */}
      <section aria-labelledby="journal-h" className="wrap pt-20 md:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-berry">Journal</p>
            <h2 id="journal-h" className="mt-3 text-4xl text-teal md:text-5xl">Plain-language dog care</h2>
          </div>
          <Link href="/journal" className="link-u text-sm font-bold text-teal">Read the journal</Link>
        </div>
        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/journal/${p.slug}`} className="group block">
                <SmartImage
                  src={p.cover}
                  alt={p.coverAlt}
                  ratio="aspect-[16/10]"
                  className="rounded-3xl"
                  sizes="(min-width: 768px) 45vw, 100vw"
                  imgClassName="transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-[1.04]"
                />
                <p className="mt-5 text-sm font-bold uppercase tracking-[0.12em] text-moss-deep">{p.tag} &middot; {p.readMins} min read</p>
                <h3 className="mt-2 text-3xl text-teal group-hover:underline">{p.title}</h3>
                <p className="mt-2 text-ink-soft">{p.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 8. Newsletter */}
      <section aria-labelledby="join-h" className="mt-20 bg-white md:mt-28">
        <div className="wrap grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="eyebrow text-berry">Join the pack</p>
            <h2 id="join-h" className="mt-3 text-4xl text-teal md:text-5xl">Be first through the gate.</h2>
            <p className="mt-4 max-w-md text-lg text-ink-soft">Hear first when plans open. No spam, and nothing is ordered or charged.</p>
          </div>
          <SubscribeForm source="home" />
        </div>
      </section>
    </>
  );
}
