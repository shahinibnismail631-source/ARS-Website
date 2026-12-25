import { cn } from "@/lib/cn";

const steps = [14, 26, 41, 62, 100];

/** The RISE motif: ascending steps, the last one lime. Decorative only. */
export function RiseSteps({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none flex items-end gap-[3%]", className)}>
      {steps.map((height, index) => {
        const last = index === steps.length - 1;
        return (
          <span
            key={height}
            style={{ height: `${height}%`, animationDelay: `${index * 70}ms` }}
            className={cn(
              "flex-1 origin-bottom animate-rise border-t-2 bg-linear-to-b to-transparent",
              last ? "border-lime from-purple" : "border-purple from-purple/60",
            )}
          />
        );
      })}
    </div>
  );
}
