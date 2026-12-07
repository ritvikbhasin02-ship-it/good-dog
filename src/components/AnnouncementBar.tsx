import Link from "next/link";
import { welfareLine } from "@/site.config";

export function AnnouncementBar() {
  return (
    <div className="on-dark bg-teal-deep text-white">
      <p className="wrap flex items-center justify-center gap-3 py-2.5 text-center text-[0.8rem] font-medium">
        <span aria-hidden="true" className="text-white/70">&#9825;</span>
        <span>{welfareLine()}</span>
        <Link href="/mission" className="link-u hidden font-bold sm:inline">
          How it works
        </Link>
      </p>
    </div>
  );
}
