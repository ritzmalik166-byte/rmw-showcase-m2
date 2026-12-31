import { InView } from "./InView";

/** One pixel rule that draws itself from left to right. */
export function RevealLine({ className = "bg-ink" }: { className?: string }) {
  return (
    <InView amount={0.5} className="h-px w-full flex-none">
      <div
        className={`h-px origin-left scale-x-0 transition-transform delay-200 duration-[2000ms] ease-line group-data-visible/view:scale-x-100 ${className}`}
      />
    </InView>
  );
}
