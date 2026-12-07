import { welfareLine } from "@/site.config";

export function WelfareStrip() {
  return (
    <div className="on-dark bg-teal text-sand">
      <p className="mx-auto max-w-6xl px-5 py-2 text-center text-sm font-medium">
        <span aria-hidden="true">♥ </span>
        {welfareLine()}
      </p>
    </div>
  );
}
