import { LoopVideo } from "@/components/ui/LoopVideo";

/** Sticky at both ends, so the film fills the screen behind every section of the page. */
export function ShowreelSection() {
  return (
    <div className="sticky top-0 bottom-0 z-0 h-screen w-full overflow-hidden bg-ink">
      <LoopVideo
        name="forest"
        label="White car driving through a green forest, seen from above"
        className="size-full object-cover"
      />
    </div>
  );
}
