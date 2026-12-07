import { Breadcrumbs } from "./Breadcrumbs";

export function PageHeader({
  title,
  intro,
  trail,
}: {
  title: string;
  intro?: string;
  trail: { name: string; path: string }[];
}) {
  return (
    <header className="border-b border-charcoal/15 bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-10 md:py-14">
        <Breadcrumbs trail={trail} />
        <h1 className="mt-5 text-4xl font-semibold text-teal md:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg">{intro}</p>}
      </div>
    </header>
  );
}
