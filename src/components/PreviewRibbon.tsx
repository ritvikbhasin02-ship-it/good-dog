import { flags } from "@/site.config";

export function PreviewRibbon() {
  if (!flags.showPreviewRibbon) return null;
  return (
    <div role="note" className="fixed bottom-4 left-4 z-50 rounded-full bg-berry px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-white shadow-lg">
      Preview
      <span className="sr-only"> — this site is not live; products and prices are samples</span>
    </div>
  );
}

export function SampleBadge({ className = "" }: { className?: string }) {
  if (!flags.showSampleLabels) return null;
  return (
    <span className={`inline-block rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-teal ${className}`}>
      Sample
    </span>
  );
}
