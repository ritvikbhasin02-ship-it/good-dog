"use client";

import { useState } from "react";
import {
  activityOptions,
  ageOptions,
  buildPlan,
  sizeOptions,
  type Activity,
  type Age,
  type Size,
} from "@/data/plan";
import { formatPrice } from "@/data/products";
import { postSubscribe } from "./SubscribeForm";
import { SampleBadge } from "./PreviewRibbon";
import { welfareShort } from "@/site.config";
import { ImageFill } from "./ImageFill";

type Result = { s: "idle" } | { s: "sending" } | { s: "done"; msg: string } | { s: "error"; msg: string };

function Choice<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: { id: T; label: string; hint: string }[];
  value: T | null;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset className="card p-5">
      <legend className="px-2 font-display text-xl font-semibold text-teal">{legend}</legend>
      <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {options.map((o) => (
          <label
            key={o.id}
            className={`block cursor-pointer rounded-xl border-2 p-3 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-teal ${
              value === o.id ? "border-teal bg-teal text-white" : "border-ink/30 bg-mist"
            }`}
          >
            <input
              type="radio"
              name={name}
              value={o.id}
              checked={value === o.id}
              onChange={() => onChange(o.id)}
              className="sr-only"
            />
            <span className="block font-bold">{o.label}</span>
            <span className="block text-sm">{o.hint}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function PlanBuilder({ imageMap }: { imageMap: Record<string, boolean> }) {
  const [size, setSize] = useState<Size | null>(null);
  const [age, setAge] = useState<Age | null>(null);
  const [activity, setActivity] = useState<Activity | null>(null);
  const [sensitive, setSensitive] = useState(false);
  const [email, setEmail] = useState("");
  const [honey, setHoney] = useState("");
  const [result, setResult] = useState<Result>({ s: "idle" });

  const ready = size && age && activity;
  const plan = ready ? buildPlan({ size, age, activity, sensitive }) : null;
  const step = !size ? 1 : !age ? 2 : !activity ? 3 : 4;

  async function reserve(e: React.FormEvent) {
    e.preventDefault();
    if (!plan || !size || !age || !activity) return;
    setResult({ s: "sending" });
    setResult(
      await postSubscribe({
        email,
        website: honey,
        source: "plan-builder",
        plan: { size, age, activity, sensitive, food: plan.food.slug, pack: plan.pack, everyWeeks: plan.rhythm },
      }),
    );
  }

  return (
    <div className="space-y-6">
      <p className="text-sm font-medium" aria-live="polite">
        Step {Math.min(step, 3)} of 3{ready ? " complete" : ""}
      </p>
      <Choice legend="1. How big is your dog?" name="size" options={sizeOptions} value={size} onChange={setSize} />
      <Choice legend="2. How old?" name="age" options={ageOptions} value={age} onChange={setAge} />
      <Choice legend="3. How active?" name="activity" options={activityOptions} value={activity} onChange={setActivity} />

      <label className="card flex cursor-pointer items-start gap-3 p-5">
        <input
          type="checkbox"
          checked={sensitive}
          onChange={(e) => setSensitive(e.target.checked)}
          className="mt-1.5 h-5 w-5 accent-teal"
        />
        <span>
          <span className="block font-bold">My dog has a sensitive tummy or allergies</span>
          <span className="block text-sm">We will suggest our single-protein, grain-free option. Please also check with your vet.</span>
        </span>
      </label>

      <section aria-live="polite" aria-label="Your suggested plan" className="card border-2 border-teal p-6 md:p-8">
        {!plan ? (
          <p>Choose a size, age and activity level and your suggested plan appears here.</p>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-greige">
                <ImageFill src={plan.food.image} alt={plan.food.name} exists={!!imageMap[plan.food.slug]} sizes="112px" showLabel={false} />
              </div>
              <h3 className="text-3xl font-semibold text-teal">Your suggested plan</h3>
            </div>
            <dl className="grid gap-4 sm:grid-cols-3">
              <div>
                <dt className="text-sm font-medium">Suggested food</dt>
                <dd className="font-display text-xl font-semibold">{plan.food.name}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium">Pack size</dt>
                <dd className="font-display text-xl font-semibold">{plan.pack}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium">Delivery rhythm</dt>
                <dd className="font-display text-xl font-semibold">Every {plan.rhythm} weeks</dd>
              </div>
            </dl>
            <p>
              Sample price {formatPrice(plan.food.price)} per {plan.food.unit}. <SampleBadge />
            </p>
            <ul className="list-disc space-y-1 pl-5 text-sm">
              {plan.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
              <li>{welfareShort()} funds dog rescue and welfare.</li>
            </ul>

            <form onSubmit={reserve} className="space-y-3 border-t border-ink/20 pt-4">
              <p className="text-sm">
                Subscriptions are not open yet. Leave your email to reserve this plan and we will contact you when they are. Nothing is ordered or charged.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="flex-1">
                  <label htmlFor="plan-email" className="mb-1 block text-sm font-medium">Email address</label>
                  <input
                    id="plan-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="field"
                    placeholder="you@example.com"
                  />
                </div>
                <button type="submit" className="btn btn-berry self-end" disabled={result.s === "sending"}>
                  {result.s === "sending" ? "Sending…" : "Reserve my plan"}
                </button>
              </div>
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label>
                  Leave blank
                  <input tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} />
                </label>
              </div>
              <p role="status" aria-live="polite" className={`min-h-6 text-sm font-medium ${result.s === "error" ? "text-berry" : ""}`}>
                {result.s === "done" || result.s === "error" ? result.msg : ""}
              </p>
            </form>
          </div>
        )}
      </section>
    </div>
  );
}
