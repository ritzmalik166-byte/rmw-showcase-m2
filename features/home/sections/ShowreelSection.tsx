import { LoopVideo } from "@/components/ui/LoopVideo";

/** The video is fixed to the screen; the section is a window that scrolls over it. */
export function ShowreelSection() {
  return (
    <section
      id="showreel"
      aria-label="Showreel"
      className="relative aspect-4/5 w-full scroll-mt-0 bg-ink [clip-path:inset(0)] sm:aspect-16/10 lg:aspect-[1905/907]"
    >
      <LoopVideo
        name="forest"
        label="White car driving through a green forest, seen from above"
        className="pointer-events-none fixed inset-0 h-lvh w-full object-cover"
      />
    </section>
  );
}
